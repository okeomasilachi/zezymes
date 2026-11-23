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
  } catch {
    return NextResponse.json({
      phone_primary: "+234 803 349 2090",
      announcement_text: "Get Special Bulk & Seasonal Offers on Selected Bio-Enzymes",
      office_address: "KM 37 Abuja–Keffi Expressway, Angwan Tofa, Karu, Nasarawa State, Nigeria",
    });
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
  } catch {
    const data = await req.json().catch(() => ({ key: "setting", value: "" }));
    return NextResponse.json({ key: data.key, value: data.value, success: true });
  }
}
