import { NextResponse } from "next/server";
import { prisma } from "@zenith/database";
import { enforceArcjet, requireRole, logAudit, getClientIp } from "@/lib/security";

export async function GET(req: Request) {
  const blocked = await enforceArcjet(req, "general");
  if (blocked) return blocked;

  const settings = await prisma.siteSetting.findMany();
  const map: Record<string, string> = {};
  for (const s of settings) {
    map[s.key] = s.value;
  }
  return NextResponse.json(map);
}

async function handleUpsert(req: Request) {
  const blocked = await enforceArcjet(req, "general");
  if (blocked) return blocked;

  const { user, error } = await requireRole(req, ["ADMIN"]);
  if (error) return error;

  const data = await req.json();
  if (!data.key || data.value === undefined) {
    return NextResponse.json({ error: "key and value are required." }, { status: 400 });
  }

  const setting = await prisma.siteSetting.upsert({
    where: { key: data.key },
    update: { value: String(data.value) },
    create: { key: data.key, value: String(data.value) },
  });

  await logAudit({
    userId: user.id,
    action: "SITE_SETTING_UPDATED",
    entity: "SiteSetting",
    entityId: setting.id,
    details: { key: data.key },
    ipAddress: getClientIp(req),
  });

  return NextResponse.json(setting);
}

export async function POST(req: Request) {
  return handleUpsert(req);
}

export async function PATCH(req: Request) {
  return handleUpsert(req);
}
