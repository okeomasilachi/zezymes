import { Body, Controller, Get, Patch } from "@nestjs/common";
import { SettingsService } from "./settings.service";

@Controller("settings")
export class SettingsController {
  constructor(private readonly settingsService: SettingsService) {}

  @Get()
  async getSettings() {
    return this.settingsService.getAllSettings();
  }

  @Patch()
  async updateSetting(@Body("key") key: string, @Body("value") value: string) {
    return this.settingsService.updateSetting(key, value);
  }
}
