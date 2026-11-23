import { Body, Controller, Post } from "@nestjs/common";
import { LeadsService } from "./leads.service";

@Controller("leads")
export class LeadsController {
  constructor(private readonly leadsService: LeadsService) {}

  @Post("inquiry")
  async createInquiry(@Body() body: any) {
    return this.leadsService.createInquiry(body);
  }

  @Post("distributor")
  async createDistributor(@Body() body: any) {
    return this.leadsService.createDistributorApplication(body);
  }

  @Post("quote")
  async createQuote(@Body() body: any) {
    return this.leadsService.createQuoteRequest(body);
  }

  @Post("newsletter")
  async subscribeNewsletter(@Body("email") email: string) {
    return this.leadsService.subscribeNewsletter(email);
  }

  @Post("cookie-consent")
  async saveCookieConsent(@Body() body: any) {
    return this.leadsService.saveCookieConsent(body);
  }
}
