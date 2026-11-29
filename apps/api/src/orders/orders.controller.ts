import {
  Controller,
  Post,
  Get,
  Patch,
  Body,
  Param,
  Query,
  UseGuards,
} from "@nestjs/common";
import { OrdersService } from "./orders.service";
import { AuthGuard } from "../auth/auth.guard";
import { Public, Roles, CurrentUser, RequestUser } from "../auth/decorators";

@Controller("orders")
@UseGuards(AuthGuard)
export class OrdersController {
  constructor(private readonly ordersService: OrdersService) {}

  @Post()
  @Public()
  createOrder(@CurrentUser() user: RequestUser | undefined, @Body() body: any) {
    return this.ordersService.createOrder({
      ...body,
      userId: user?.id || body.userId,
    });
  }

  @Get("track/:orderNumber")
  @Public()
  trackOrder(
    @Param("orderNumber") orderNumber: string,
    @Query("identifier") identifier?: string,
  ) {
    return this.ordersService.trackOrder(orderNumber, identifier);
  }

  @Get()
  @Roles("STAFF", "ADMIN")
  getAllOrders(@Query("status") status?: string) {
    return this.ordersService.getAllOrders(status);
  }

  @Patch(":id/status")
  @Roles("STAFF", "ADMIN")
  updateOrderStatus(
    @CurrentUser() actor: RequestUser,
    @Param("id") id: string,
    @Body("status") status: string,
    @Body("trackingNumber") trackingNumber?: string,
    @Body("note") note?: string,
  ) {
    return this.ordersService.updateOrderStatus(
      id,
      status,
      trackingNumber,
      note,
      actor?.id,
    );
  }
}
