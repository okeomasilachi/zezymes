import { Body, Controller, Get, Headers, Param, Post, Req } from "@nestjs/common";
import { PaymentsService } from "./payments.service";

@Controller("payments")
export class PaymentsController {
  constructor(private readonly paymentsService: PaymentsService) {}

  @Post("initialize")
  async initialize(
    @Body() body: { orderId: string; email: string; callbackUrl?: string },
  ) {
    return this.paymentsService.initializePayment(body);
  }

  @Post("verify")
  async verifyPost(@Body("reference") reference: string) {
    return this.paymentsService.verifyPayment(reference);
  }

  @Get("verify/:reference")
  async verifyGet(@Param("reference") reference: string) {
    return this.paymentsService.verifyPayment(reference);
  }

  @Post("webhook")
  async webhook(
    @Req() req: any,
    @Body() body: any,
    @Headers("x-paystack-signature") signature: string,
  ) {
    const raw = req.rawBody || JSON.stringify(body);
    return this.paymentsService.handleWebhook(raw, signature);
  }
}
