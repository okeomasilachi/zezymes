import { NextResponse } from "next/server";
import { prisma } from "@zenith/database";
import { enforceArcjet, requireRole, logAudit, getClientIp } from "@/lib/security";
import { APP_ROLES, type AppRole } from "@/lib/auth";

export async function PATCH(
  req: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const blocked = await enforceArcjet(req, "general");
  if (blocked) return blocked;

  const { user: actor, error } = await requireRole(req, ["ADMIN"]);
  if (error) return error;

  const { id } = await params;
  const body = await req.json();
  const role = String(body.role || "").toUpperCase() as AppRole;

  if (!APP_ROLES.includes(role)) {
    return NextResponse.json(
      { error: `Invalid role. Must be one of: ${APP_ROLES.join(", ")}.` },
      { status: 400 },
    );
  }

  const updated = await prisma.user.update({
    where: { id },
    data: { role },
    select: { id: true, name: true, email: true, role: true },
  });

  await logAudit({
    userId: actor.id,
    action: "USER_ROLE_UPDATED",
    entity: "User",
    entityId: id,
    details: { newRole: role },
    ipAddress: getClientIp(req),
  });

  return NextResponse.json(updated);
}
