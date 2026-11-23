import { prisma } from "@zenith/database";
import { PromoHero } from "@/components/home/PromoHero";
import { FilterBar } from "@/components/home/FilterBar";
import { ProductGrid } from "@/components/home/ProductGrid";
import { CategoryGrid } from "@/components/home/CategoryGrid";
import { DivisionsSection } from "@/components/home/DivisionsSection";
import { LeadCaptureSection } from "@/components/home/LeadCaptureSection";

export const revalidate = 60; // ISR cache revalidation

export default async function HomePage() {
  const products = await prisma.product.findMany({
    where: { isAvailable: true },
    orderBy: { createdAt: "desc" },
    include: {
      category: true,
      division: true,
      images: { orderBy: { order: "asc" } },
      variants: true,
    },
  });

  return (
    <div className="flex flex-col gap-6">
      {/* 1. Large Warm Promo Banner matching Reference B */}
      <PromoHero />

      {/* 2. Interactive Filter Bar matching Reference B */}
      <FilterBar />

      {/* 3. Products Grid matching Reference B 4-col layout */}
      <ProductGrid products={products} />

      {/* 4. Popular Categories Grid matching Reference B right column */}
      <CategoryGrid />

      {/* 5. Four Core Operating Divisions */}
      <DivisionsSection />

      {/* 6. Lead Capture & Consultation Inquiry */}
      <LeadCaptureSection />
    </div>
  );
}
