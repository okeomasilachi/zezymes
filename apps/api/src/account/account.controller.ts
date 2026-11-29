import {
  Controller,
  Get,
  Patch,
  Post,
  Delete,
  Body,
  Param,
  UseGuards,
} from "@nestjs/common";
import { AccountService } from "./account.service";
import { AuthGuard } from "../auth/auth.guard";
import { CurrentUser, Roles, RequestUser } from "../auth/decorators";
import type { AppRole } from "../auth/auth.config";

@Controller("account")
@UseGuards(AuthGuard)
export class AccountController {
  constructor(private readonly accountService: AccountService) {}

  @Get("me")
  getMe(@CurrentUser() user: RequestUser) {
    return this.accountService.getMe(user.id);
  }

  @Patch("profile")
  updateProfile(
    @CurrentUser() user: RequestUser,
    @Body() body: { name?: string; phone?: string; company?: string; image?: string },
  ) {
    return this.accountService.updateProfile(user.id, body);
  }

  @Get("addresses")
  listAddresses(@CurrentUser() user: RequestUser) {
    return this.accountService.listAddresses(user.id);
  }

  @Post("addresses")
  addAddress(
    @CurrentUser() user: RequestUser,
    @Body()
    body: {
      type?: string;
      fullName: string;
      phone: string;
      street: string;
      city: string;
      state: string;
      lga?: string;
      postalCode?: string;
      isDefault?: boolean;
    },
  ) {
    return this.accountService.addAddress(user.id, body);
  }

  @Delete("addresses/:id")
  deleteAddress(@CurrentUser() user: RequestUser, @Param("id") id: string) {
    return this.accountService.deleteAddress(user.id, id);
  }

  @Get("cart")
  getCart(@CurrentUser() user: RequestUser) {
    return this.accountService.getCart(user.id);
  }

  @Post("cart")
  addToCart(
    @CurrentUser() user: RequestUser,
    @Body() body: { productId: string; variantId?: string; quantity?: number },
  ) {
    return this.accountService.addToCart(user.id, body);
  }

  @Patch("cart/:itemId")
  updateCartItem(
    @CurrentUser() user: RequestUser,
    @Param("itemId") itemId: string,
    @Body("quantity") quantity: number,
  ) {
    return this.accountService.updateCartItem(user.id, itemId, quantity);
  }

  @Delete("cart")
  clearCart(@CurrentUser() user: RequestUser) {
    return this.accountService.clearCart(user.id);
  }

  @Get("wishlist")
  getWishlist(@CurrentUser() user: RequestUser) {
    return this.accountService.getWishlist(user.id);
  }

  @Post("wishlist/toggle")
  toggleWishlist(
    @CurrentUser() user: RequestUser,
    @Body("productId") productId: string,
  ) {
    return this.accountService.toggleWishlist(user.id, productId);
  }

  @Get("orders")
  getMyOrders(@CurrentUser() user: RequestUser) {
    return this.accountService.getMyOrders(user.id);
  }

  @Post("reviews")
  createReview(
    @CurrentUser() user: RequestUser,
    @Body()
    body: { productId: string; rating: number; title?: string; comment: string },
  ) {
    return this.accountService.createReview(user.id, user.name, body);
  }

  // Admin-only user management
  @Get("users")
  @Roles("ADMIN")
  listUsers() {
    return this.accountService.listUsers();
  }

  @Patch("users/:id/role")
  @Roles("ADMIN")
  updateUserRole(
    @CurrentUser() actor: RequestUser,
    @Param("id") targetUserId: string,
    @Body("role") role: AppRole,
  ) {
    return this.accountService.updateUserRole(actor.id, targetUserId, role);
  }
}
