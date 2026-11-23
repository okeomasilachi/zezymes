import React from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "@zenith/database";
import { ProductGrid } from "@/components/home/ProductGrid";
import { Button } from "@/components/ui/button";
import { ArrowLeft, CheckCircle2 } from "lucide-react";

interface Props {
  params: Promise<{ division: string }>;
}

export default async function DivisionDetailPage({ params }: Props) {
  const { division: slug } = await params;

  const division = await prisma.productDivision.findUnique({
    where: { slug },
    include: {
      categories: true,
      products: {
        where: { isAvailable: true },
        include: {
          category: true,
          images: true,
          variants: true,
        },
      },
    },
  });

  if (!division) {
    notFound();
  }

  return (
    <div className="py-8 space-y-12">
      {/* Division Hero */}
      <div className="container mx-auto px-4">
        <Link
          href="/divisions"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-slate-900 mb-6"
        >
          <ArrowLeft className="size-3.5" />
          <span>All Divisions</span>
        </Link>

        <div className="relative rounded-3xl overflow-hidden bg-[#003d29] text-white p-8 sm:p-12 shadow-lg flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="max-w-xl space-y-4">
            <span className="text-xs font-bold uppercase tracking-wider text-emerald-300 bg-white/10 px-3 py-1 rounded-full">
              Division Portfolio
            </span>
            <h1 className="text-3xl sm:text-5xl font-black tracking-tight">
              {division.name}
            </h1>
            <p className="text-sm sm:text-base text-emerald-100/90 leading-relaxed">
              {division.description}
            </p>
            <div className="pt-2">
              <Button asChild className="rounded-full bg-white text-[#003d29] hover:bg-emerald-50 font-bold h-11 px-6 text-xs">
                <Link href="/contact">Inquire with Division Specialists</Link>
              </Button>
            </div>
          </div>

          {division.image && (
            <div className="relative size-64 sm:size-80 rounded-2xl overflow-hidden shrink-0 border-4 border-white/20">
              <Image src={division.image} alt={division.name} fill className="object-cover" />
            </div>
          )}
        </div>
      </div>

      {/* Division Products */}
      <div className="container mx-auto px-4">
        <div className="mb-6">
          <h2 className="text-2xl font-bold text-slate-900">
            Formulations & Products in {division.name}
          </h2>
          <p className="text-xs text-slate-500">
            Certified biological enzyme formulations designed specifically for this sector.
          </p>
        </div>

        <ProductGrid products={division.products as any} />
      </div>
    </div>
  );
}
