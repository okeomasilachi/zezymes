import { Injectable, NotFoundException } from "@nestjs/common";
import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

@Injectable()
export class ProductsService {
  async getAllProducts(query?: {
    category?: string;
    division?: string;
    search?: string;
    featured?: boolean;
    sort?: string;
  }) {
    const where: any = { isAvailable: true };

    if (query?.category) {
      where.category = { slug: query.category };
    }
    if (query?.division) {
      where.division = { slug: query.division };
    }
    if (query?.featured !== undefined) {
      where.isFeatured = query.featured;
    }
    if (query?.search) {
      where.OR = [
        { name: { contains: query.search } },
        { shortDescription: { contains: query.search } },
        { sku: { contains: query.search } },
      ];
    }

    let orderBy: any = { createdAt: "desc" };
    if (query?.sort === "price-low") orderBy = { basePrice: "asc" };
    if (query?.sort === "price-high") orderBy = { basePrice: "desc" };
    if (query?.sort === "rating") orderBy = { rating: "desc" };

    return prisma.product.findMany({
      where,
      orderBy,
      include: {
        category: true,
        division: true,
        variants: true,
        images: { orderBy: { order: "asc" } },
      },
    });
  }

  async getProductBySlug(slug: string) {
    const product = await prisma.product.findUnique({
      where: { slug },
      include: {
        category: true,
        division: true,
        variants: true,
        images: { orderBy: { order: "asc" } },
        reviews: { where: { isApproved: true }, orderBy: { createdAt: "desc" } },
      },
    });

    if (!product) {
      throw new NotFoundException(`Product with slug ${slug} not found`);
    }

    // Related products in the same category
    const related = await prisma.product.findMany({
      where: {
        categoryId: product.categoryId,
        id: { not: product.id },
        isAvailable: true,
      },
      take: 4,
      include: {
        images: true,
        category: true,
      },
    });

    return { product, related };
  }

  async getCategories() {
    return prisma.productCategory.findMany({
      orderBy: { order: "asc" },
      include: {
        division: true,
        _count: { select: { products: true } },
      },
    });
  }

  async getDivisions() {
    return prisma.productDivision.findMany({
      orderBy: { order: "asc" },
      include: {
        categories: {
          include: {
            _count: { select: { products: true } },
          },
        },
      },
    });
  }
}
