import { NextResponse } from "next/server";
import { prisma } from "@zenith/database";

export async function GET() {
  try {
    const settings = await prisma.siteSetting.findMany();
    const map = settings.reduce((acc: any, s) => {
      acc[s.key] = s.value;
      return acc;
    }, {});
    return NextResponse.json(map);
  } catch (error: any) {
    return NextResponse.json({ error: error.message || "Failed to fetch settings" }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const data = await req.json();
    const { key, value } = data;

    const setting = await prisma.siteSetting.upsert({
      where: { key },
      update: { value },
      create: { key, value },
    });

    return NextResponse.json(setting);
  } catch (error: any) {
    return NextResponse.json({ error: error.message || "Failed to update setting" }, { status: 500 });
  }
}
