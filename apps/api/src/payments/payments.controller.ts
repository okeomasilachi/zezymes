import { Body, Controller, Headers, Post } from "@nestjs/common";
import { PaymentsService } from "./payments.service";

@Controller("payments")
export class PaymentsController {
  constructor(private readonly paymentsService: PaymentsService) {}

  @Post("initialize")
  async initialize(@Body() body: { orderId: string; email: string; callbackUrl?: string }) {
    return this.paymentsService.initializePayment(body);
  }

  @Post("verify")
  async verify(@Body("reference") reference: string) {
    return this.paymentsService.verifyPayment(reference);
  }

  @Post("webhook")
  async webhook(
    @Body() body: any,
    @Headers("x-paystack-signature") signature: string
  ) {
    return this.paymentsService.handleWebhook(JSON.stringify(body), signature);
  }
}
