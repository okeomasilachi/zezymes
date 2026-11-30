import { prisma } from "@zenith/database";
import { FALLBACK_PRODUCTS, FALLBACK_DIVISIONS, ProductItem } from "./catalog-data";

export async function getProducts(options?: {
  category?: string;
  division?: string;
  search?: string;
  sort?: string;
}): Promise<ProductItem[]> {
  try {
    const where: any = { isAvailable: true };
    if (options?.category && options.category !== "all") {
      where.category = { slug: options.category };
    }
    if (options?.division) {
      where.division = { slug: options.division };
    }
    if (options?.search) {
      where.OR = [
        { name: { contains: options.search, mode: "insensitive" } },
        { shortDescription: { contains: options.search, mode: "insensitive" } },
        { sku: { contains: options.search, mode: "insensitive" } },
      ];
    }

    let orderBy: any = { createdAt: "desc" };
    if (options?.sort === "price-low") orderBy = { basePrice: "asc" };
    if (options?.sort === "price-high") orderBy = { basePrice: "desc" };
    if (options?.sort === "rating") orderBy = { rating: "desc" };

    const dbProducts = await prisma.product.findMany({
      where,
      orderBy,
      include: {
        category: true,
        division: true,
        images: { orderBy: { order: "asc" } },
        variants: true,
      },
    });

    if (dbProducts && dbProducts.length > 0) {
      return dbProducts as any;
    }
  } catch {
    // Database connection or table missing -> fallback gracefully
  }

  // Filter in-memory fallback
  let list = [...FALLBACK_PRODUCTS];
  if (options?.category && options.category !== "all") {
    list = list.filter((p) => p.category?.slug === options.category);
  }
  if (options?.division) {
    list = list.filter((p) => p.division?.slug === options.division);
  }
  if (options?.search) {
    const s = options.search.toLowerCase();
    list = list.filter(
      (p) =>
        p.name.toLowerCase().includes(s) ||
        p.shortDescription.toLowerCase().includes(s) ||
        p.sku.toLowerCase().includes(s)
    );
  }
  if (options?.sort === "price-low") list.sort((a, b) => a.basePrice - b.basePrice);
  if (options?.sort === "price-high") list.sort((a, b) => b.basePrice - a.basePrice);
  if (options?.sort === "rating") list.sort((a, b) => b.rating - a.rating);

  return list;
}

export async function getProductBySlug(slug: string): Promise<ProductItem | null> {
  try {
    const dbProduct = await prisma.product.findUnique({
      where: { slug },
      include: {
        category: true,
        division: true,
        images: { orderBy: { order: "asc" } },
        variants: true,
        reviews: {
          where: { isApproved: true },
          orderBy: { createdAt: "desc" },
          take: 20,
        },
      },
    });
    if (dbProduct) return dbProduct as any;
  } catch {
    // fallback
  }

  return FALLBACK_PRODUCTS.find((p) => p.slug === slug) || null;
}

export async function getDivisionBySlug(slug: string) {
  try {
    const div = await prisma.productDivision.findUnique({
      where: { slug },
    });
    if (div) return div;
  } catch {
    // fallback
  }

  return FALLBACK_DIVISIONS.find((d) => d.slug === slug) || null;
}

export const getProgramBySlug = getDivisionBySlug;

export * from "./catalog-data";
