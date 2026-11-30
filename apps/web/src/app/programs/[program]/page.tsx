import React from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getDivisionBySlug, getProducts } from "@/lib/catalog";
import { ProductGrid } from "@/components/home/ProductGrid";
import { Button } from "@/components/ui/button";
import { ArrowLeft, CheckCircle2, Phone, ShieldCheck } from "lucide-react";

interface Props {
  params: Promise<{ program: string }>;
}

export default async function ProgramDetailPage({ params }: Props) {
  const { program: slug } = await params;

  const division = await getDivisionBySlug(slug);

  if (!division) {
    notFound();
  }

  const products = await getProducts({ division: slug });

  // Map to program graphics if available
  const programGraphics: Record<string, string> = {
    agro: "/images/programs/agro-program.jpg",
    envirotech: "/images/programs/envirotech-program.jpg",
    nutrition: "/images/programs/nutrition-program.jpg",
    "personal-care": "/images/programs/personal-care-program.jpg",
  };

  const graphicUrl = programGraphics[slug] || division.image || "/images/programs/agro-program.jpg";

  return (
    <div className="py-8 space-y-12">
      {/* Program Detail Header */}
      <div className="container mx-auto px-4">
        <Link
          href="/programs"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-slate-900 mb-6"
        >
          <ArrowLeft className="size-3.5" />
          <span>All Programs Overview</span>
        </Link>

        <div className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-[#1E73BE] via-[#022c22] to-[#011c16] text-white p-8 sm:p-12 shadow-xl flex flex-col lg:flex-row items-center justify-between gap-8">
          <div className="max-w-xl space-y-4">
            <span className="text-xs font-bold uppercase tracking-wider text-emerald-300 bg-white/10 px-3 py-1 rounded-full border border-white/15">
              Strategic Program
            </span>
            <h1 className="text-3xl sm:text-5xl font-black tracking-tight">
              {division.name}
            </h1>
            <p className="text-sm sm:text-base text-emerald-100/90 leading-relaxed">
              {division.description}
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Button asChild className="rounded-full bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold h-11 px-6 text-xs">
                <Link href="/contact">Inquire with Program Specialists</Link>
              </Button>
              <Button asChild variant="outline" className="rounded-full border-white/20 bg-white/10 hover:bg-white/20 text-white font-semibold h-11 px-6 text-xs">
                <Link href={`/shop?division=${slug}`}>Browse Product Catalog</Link>
              </Button>
            </div>
          </div>

          <div className="relative w-full max-w-md aspect-[4/3] rounded-2xl overflow-hidden shrink-0 border-2 border-white/20 shadow-2xl bg-slate-900/40">
            <Image src={graphicUrl} alt={division.name} fill className="object-contain p-2" />
          </div>
        </div>
      </div>

      {/* Verified Catalog Solutions in this Program */}
      <div className="container mx-auto px-4 space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl sm:text-2xl font-black text-slate-900">
              Verified Solutions In This Program
            </h2>
            <p className="text-xs sm:text-sm text-slate-500">
              Commercial bio-catalytic products formulated for high efficacy and ecological safety.
            </p>
          </div>
          <span className="text-xs font-semibold text-slate-500 bg-slate-100 px-3 py-1.5 rounded-full">
            {products.length} Products Available
          </span>
        </div>

        {products.length > 0 ? (
          <ProductGrid products={products} />
        ) : (
          <div className="p-12 text-center bg-slate-50 rounded-2xl border border-slate-100 space-y-3">
            <p className="text-sm font-semibold text-slate-600">
              Custom formulations are being packaged for this program.
            </p>
            <Button asChild className="bg-[#1E73BE] text-white text-xs">
              <Link href="/contact">Contact Our Specialists for Technical Quotes</Link>
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
