import { Injectable } from "@nestjs/common";
import { prisma } from "@zenith/database";

@Injectable()
export class SettingsService {
  async getAllSettings() {
    const settings = await prisma.siteSetting.findMany();
    const map: Record<string, string> = {};
    for (const s of settings) {
      map[s.key] = s.value;
    }
    return map;
  }

  async updateSetting(key: string, value: string) {
    return prisma.siteSetting.upsert({
      where: { key },
      update: { value },
      create: { key, value },
    });
  }
}
