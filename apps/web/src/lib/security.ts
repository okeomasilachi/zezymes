import arcjet, { shield, detectBot, tokenBucket } from "@arcjet/next";
import { NextResponse } from "next/server";
import { headers as nextHeaders } from "next/headers";
import { prisma } from "@zenith/database";
import { auth, type AppRole } from "./auth";

const hasRealKey =
  typeof process.env.ARCJET_KEY === "string" &&
  process.env.ARCJET_KEY.startsWith("ajkey_");

const mode: "LIVE" | "DRY_RUN" = hasRealKey ? "LIVE" : "DRY_RUN";

// General API protection: Shield WAF + Bot Detection + Token Bucket rate limiting
const ajGeneral = arcjet({
  key: process.env.ARCJET_KEY || "ajkey_dry_run_placeholder",
  characteristics: ["ip.src"],
  rules: [
    shield({ mode }),
    detectBot({
      mode,
      allow: ["CATEGORY:SEARCH_ENGINE", "CATEGORY:PREVIEW", "POSTMAN", "CURL"],
    }),
    tokenBucket({
      mode,
      refillRate: 60,
      interval: 60,
      capacity: 120,
    }),
  ],
});

// Strict protection for Auth, Payments & Order Creation
const ajStrict = arcjet({
  key: process.env.ARCJET_KEY || "ajkey_dry_run_placeholder",
  characteristics: ["ip.src"],
  rules: [
    shield({ mode }),
    tokenBucket({
      mode,
      refillRate: 10,
      interval: 60,
      capacity: 20,
    }),
  ],
});

export async function enforceArcjet(
  req: Request,
  tier: "general" | "strict" = "general",
): Promise<NextResponse | null> {
  if (!hasRealKey) {
    return null;
  }

  try {
    const client = tier === "strict" ? ajStrict : ajGeneral;
    const decision = await client.protect(req, { requested: 1 });

    if (decision.isDenied()) {
      if (decision.reason.isRateLimit()) {
        return NextResponse.json(
          { error: "Too many requests. Please slow down." },
          { status: 429 },
        );
      }
      if (decision.reason.isBot()) {
        return NextResponse.json(
          { error: "Automated bot traffic is not permitted." },
          { status: 403 },
        );
      }
      return NextResponse.json(
        { error: "Request blocked by security policy." },
        { status: 403 },
      );
    }
    return null;
  } catch {
    return null;
  }
}

export interface SessionUser {
  id: string;
  email: string;
  name: string;
  role: AppRole;
  emailVerified: boolean;
  image?: string | null;
}

export async function getSessionUser(req?: Request): Promise<SessionUser | null> {
  try {
    const hdrs = req ? req.headers : await nextHeaders();
    const session = await auth.api.getSession({ headers: hdrs });
    if (!session?.user) return null;

    return {
      id: session.user.id,
      email: session.user.email,
      name: session.user.name,
      emailVerified: Boolean(session.user.emailVerified),
      image: session.user.image ?? null,
      role: (((session.user as any).role || "CUSTOMER") as string).toUpperCase() as AppRole,
    };
  } catch {
    return null;
  }
}

export async function requireAuth(
  req: Request,
): Promise<{ user: SessionUser; error?: never } | { user?: never; error: NextResponse }> {
  const user = await getSessionUser(req);
  if (!user) {
    return {
      error: NextResponse.json({ error: "Authentication required." }, { status: 401 }),
    };
  }
  return { user };
}

export async function requireRole(
  req: Request,
  roles: AppRole[],
): Promise<{ user: SessionUser; error?: never } | { user?: never; error: NextResponse }> {
  const result = await requireAuth(req);
  if (result.error) return result;

  if (!roles.includes(result.user.role)) {
    return {
      error: NextResponse.json(
        { error: `Access denied. Required role: ${roles.join(" or ")}.` },
        { status: 403 },
      ),
    };
  }
  return { user: result.user };
}

export function getClientIp(req: Request): string | null {
  return (
    req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    req.headers.get("x-real-ip") ||
    null
  );
}

export async function logAudit(params: {
  userId?: string | null;
  action: string;
  entity: string;
  entityId?: string | null;
  details?: Record<string, unknown>;
  ipAddress?: string | null;
}) {
  try {
    await prisma.auditLog.create({
      data: {
        userId: params.userId || null,
        action: params.action,
        entity: params.entity,
        entityId: params.entityId || null,
        details: params.details ? JSON.stringify(params.details) : null,
        ipAddress: params.ipAddress || null,
      },
    });
  } catch {
    // Non-blocking audit log
  }
}

export const ORDER_STATUS_TRANSITIONS: Record<string, string[]> = {
  PENDING_PAYMENT: ["PAID", "CANCELLED"],
  PAID: ["PROCESSING", "CANCELLED"],
  PROCESSING: ["SHIPPED", "READY_FOR_DISPATCH", "CANCELLED"],
  READY_FOR_DISPATCH: ["SHIPPED", "OUT_FOR_DELIVERY", "CANCELLED"],
  SHIPPED: ["OUT_FOR_DELIVERY", "DELIVERED"],
  OUT_FOR_DELIVERY: ["DELIVERED"],
  DELIVERED: [],
  CANCELLED: [],
};
