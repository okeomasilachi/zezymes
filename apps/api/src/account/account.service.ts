import { Injectable, NotFoundException, BadRequestException } from "@nestjs/common";
import { PrismaClient } from "@prisma/client";
import { AuditService } from "../security/audit.service";
import type { AppRole } from "../auth/auth.config";

const prisma = new PrismaClient();

@Injectable()
export class AccountService {
  constructor(private readonly audit: AuditService) {}

  async getMe(userId: string) {
    const user = await prisma.user.findUnique({
      where: { id: userId },
      include: {
        profile: { include: { addresses: { orderBy: { isDefault: "desc" } } } },
        _count: {
          select: {
            orders: true,
            reviews: true,
          },
        },
      },
    });
    if (!user) throw new NotFoundException("User not found");
    return user;
  }

  async updateProfile(
    userId: string,
    data: { name?: string; phone?: string; company?: string; image?: string },
  ) {
    if (data.name !== undefined || data.image !== undefined) {
      await prisma.user.update({
        where: { id: userId },
        data: {
          ...(data.name !== undefined ? { name: data.name } : {}),
          ...(data.image !== undefined ? { image: data.image } : {}),
        },
      });
    }

    await prisma.customerProfile.upsert({
      where: { userId },
      create: {
        userId,
        phone: data.phone || null,
        company: data.company || null,
      },
      update: {
        ...(data.phone !== undefined ? { phone: data.phone } : {}),
        ...(data.company !== undefined ? { company: data.company } : {}),
      },
    });

    await this.audit.log({
      userId,
      action: "PROFILE_UPDATED",
      entity: "User",
      entityId: userId,
    });

    return this.getMe(userId);
  }

  async listAddresses(userId: string) {
    const profile = await prisma.customerProfile.upsert({
      where: { userId },
      create: { userId },
      update: {},
      include: { addresses: { orderBy: { isDefault: "desc" } } },
    });
    return profile.addresses;
  }

  async addAddress(
    userId: string,
    data: {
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
    const profile = await prisma.customerProfile.upsert({
      where: { userId },
      create: { userId },
      update: {},
    });

    if (data.isDefault) {
      await prisma.address.updateMany({
        where: { profileId: profile.id },
        data: { isDefault: false },
      });
    }

    return prisma.address.create({
      data: {
        profileId: profile.id,
        type: data.type || "SHIPPING",
        fullName: data.fullName,
        phone: data.phone,
        street: data.street,
        city: data.city,
        state: data.state,
        lga: data.lga || null,
        postalCode: data.postalCode || null,
        isDefault: Boolean(data.isDefault),
      },
    });
  }

  async deleteAddress(userId: string, addressId: string) {
    const profile = await prisma.customerProfile.findUnique({ where: { userId } });
    if (!profile) throw new NotFoundException("Profile not found");

    const existing = await prisma.address.findFirst({
      where: { id: addressId, profileId: profile.id },
    });
    if (!existing) throw new NotFoundException("Address not found");

    await prisma.address.delete({ where: { id: addressId } });
    return { deleted: true };
  }

  // ---------------- Cart ----------------
  async getCart(userId: string) {
    const cart = await prisma.cart.upsert({
      where: { userId },
      create: { userId },
      update: {},
      include: {
        items: {
          include: {
            product: { include: { images: true } },
            variant: true,
          },
          orderBy: { createdAt: "desc" },
        },
      },
    });
    return cart;
  }

  async addToCart(
    userId: string,
    data: { productId: string; variantId?: string; quantity?: number },
  ) {
    const qty = Math.max(1, Number(data.quantity || 1));
    const product = await prisma.product.findUnique({ where: { id: data.productId } });
    if (!product) throw new NotFoundException("Product not found");

    const cart = await prisma.cart.upsert({
      where: { userId },
      create: { userId },
      update: {},
    });

    const existing = await prisma.cartItem.findFirst({
      where: {
        cartId: cart.id,
        productId: data.productId,
        variantId: data.variantId || null,
      },
    });

    if (existing) {
      await prisma.cartItem.update({
        where: { id: existing.id },
        data: { quantity: existing.quantity + qty },
      });
    } else {
      await prisma.cartItem.create({
        data: {
          cartId: cart.id,
          productId: data.productId,
          variantId: data.variantId || null,
          quantity: qty,
        },
      });
    }

    return this.getCart(userId);
  }

  async updateCartItem(userId: string, itemId: string, quantity: number) {
    const cart = await prisma.cart.findUnique({ where: { userId } });
    if (!cart) throw new NotFoundException("Cart not found");

    const item = await prisma.cartItem.findFirst({
      where: { id: itemId, cartId: cart.id },
    });
    if (!item) throw new NotFoundException("Cart item not found");

    if (quantity <= 0) {
      await prisma.cartItem.delete({ where: { id: itemId } });
    } else {
      await prisma.cartItem.update({
        where: { id: itemId },
        data: { quantity },
      });
    }

    return this.getCart(userId);
  }

  async clearCart(userId: string) {
    const cart = await prisma.cart.findUnique({ where: { userId } });
    if (cart) {
      await prisma.cartItem.deleteMany({ where: { cartId: cart.id } });
    }
    return { cleared: true };
  }

  // ---------------- Wishlist ----------------
  async getWishlist(userId: string) {
    return prisma.wishlist.upsert({
      where: { userId },
      create: { userId },
      update: {},
      include: {
        items: {
          include: {
            product: { include: { images: true, variants: true } },
          },
          orderBy: { createdAt: "desc" },
        },
      },
    });
  }

  async toggleWishlist(userId: string, productId: string) {
    const wishlist = await prisma.wishlist.upsert({
      where: { userId },
      create: { userId },
      update: {},
    });

    const existing = await prisma.wishlistItem.findUnique({
      where: {
        wishlistId_productId: {
          wishlistId: wishlist.id,
          productId,
        },
      },
    });

    if (existing) {
      await prisma.wishlistItem.delete({ where: { id: existing.id } });
      return { added: false, wishlist: await this.getWishlist(userId) };
    }

    await prisma.wishlistItem.create({
      data: { wishlistId: wishlist.id, productId },
    });
    return { added: true, wishlist: await this.getWishlist(userId) };
  }

  // ---------------- Orders & Reviews ----------------
  async getMyOrders(userId: string) {
    return prisma.order.findMany({
      where: { userId },
      orderBy: { createdAt: "desc" },
      include: {
        items: true,
        payments: true,
        events: { orderBy: { createdAt: "asc" } },
      },
    });
  }

  async createReview(
    userId: string,
    authorName: string,
    data: { productId: string; rating: number; title?: string; comment: string },
  ) {
    const rating = Math.min(5, Math.max(1, Math.round(data.rating)));
    if (!data.comment?.trim()) {
      throw new BadRequestException("Review comment is required.");
    }

    const review = await prisma.productReview.create({
      data: {
        productId: data.productId,
        userId,
        authorName,
        rating,
        title: data.title || null,
        comment: data.comment.trim(),
      },
    });

    // Recompute product rating & reviewCount
    const agg = await prisma.productReview.aggregate({
      where: { productId: data.productId, isApproved: true },
      _avg: { rating: true },
      _count: { rating: true },
    });

    await prisma.product.update({
      where: { id: data.productId },
      data: {
        rating: Number((agg._avg.rating || 5).toFixed(1)),
        reviewCount: agg._count.rating,
      },
    });

    return review;
  }

  // ---------------- Admin: Users & Role Management ----------------
  async listUsers() {
    return prisma.user.findMany({
      orderBy: { createdAt: "desc" },
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
        emailVerified: true,
        banned: true,
        createdAt: true,
        _count: { select: { orders: true } },
      },
    });
  }

  async updateUserRole(actorId: string, targetUserId: string, role: AppRole) {
    const allowed: AppRole[] = ["CUSTOMER", "DISTRIBUTOR", "STAFF", "ADMIN"];
    if (!allowed.includes(role)) {
      throw new BadRequestException(`Invalid role: ${role}`);
    }

    const updated = await prisma.user.update({
      where: { id: targetUserId },
      data: { role },
      select: { id: true, name: true, email: true, role: true },
    });

    await this.audit.log({
      userId: actorId,
      action: "USER_ROLE_UPDATED",
      entity: "User",
      entityId: targetUserId,
      details: { newRole: role },
    });

    return updated;
  }
}
