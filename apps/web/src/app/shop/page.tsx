import { getProducts } from "@/lib/catalog";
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

  const products = await getProducts({ category, division, search, sort });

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
