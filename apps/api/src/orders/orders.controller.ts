import { Body, Controller, Get, Param, Patch, Post, Query } from "@nestjs/common";
import { OrdersService } from "./orders.service";

@Controller("orders")
export class OrdersController {
  constructor(private readonly ordersService: OrdersService) {}

  @Post()
  async createOrder(@Body() body: any) {
    return this.ordersService.createOrder(body);
  }

  @Get("track/:orderNumber")
  async trackOrder(
    @Param("orderNumber") orderNumber: string,
    @Query("identifier") identifier?: string
  ) {
    return this.ordersService.trackOrder(orderNumber, identifier);
  }

  @Get()
  async getAllOrders(@Query("status") status?: string) {
    return this.ordersService.getAllOrders(status);
  }

  @Patch(":id/status")
  async updateStatus(
    @Param("id") id: string,
    @Body("status") status: string,
    @Body("trackingNumber") trackingNumber?: string
  ) {
    return this.ordersService.updateOrderStatus(id, status, trackingNumber);
  }
}
