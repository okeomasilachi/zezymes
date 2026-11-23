import { prisma } from "@zenith/database";
import { FilterBar } from "@/components/home/FilterBar";
import { ProductGrid } from "@/components/home/ProductGrid";

interface ShopPageProps {
  searchParams: Promise<{
    category?: string;
    division?: string;
    search?: string;
    sort?: string;
  }>;
}

export default async function ShopPage({ searchParams }: ShopPageProps) {
  const { category, division, search, sort } = await searchParams;

  const where: any = { isAvailable: true };

  if (category && category !== "all") {
    where.category = { slug: category };
  }
  if (division) {
    where.division = { slug: division };
  }
  if (search) {
    where.OR = [
      { name: { contains: search } },
      { shortDescription: { contains: search } },
      { sku: { contains: search } },
    ];
  }

  let orderBy: any = { createdAt: "desc" };
  if (sort === "price-low") orderBy = { basePrice: "asc" };
  if (sort === "price-high") orderBy = { basePrice: "desc" };
  if (sort === "rating") orderBy = { rating: "desc" };

  const products = await prisma.product.findMany({
    where,
    orderBy,
    include: {
      category: true,
      division: true,
      images: { orderBy: { order: "asc" } },
      variants: true,
    },
  });

  return (
    <div className="py-6 space-y-6">
      <div className="container mx-auto px-4">
        <h1 className="text-3xl font-black text-slate-900 tracking-tight">
          Zenith Bio-Enzyme Store
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 mt-1">
          Explore genuine bio-catalytic formulations manufactured directly by Zenith Energy Enzymes Inc.
        </p>
      </div>

      <FilterBar />
      <ProductGrid products={products} />
    </div>
  );
}
