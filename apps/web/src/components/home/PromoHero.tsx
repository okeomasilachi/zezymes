"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";

export function PromoHero() {
  return (
    <section className="container mx-auto px-4 pt-6 pb-8">
      <div className="relative overflow-hidden rounded-3xl bg-[#FBF0E4] border border-amber-100/60 p-8 sm:p-12 lg:p-16 flex flex-col lg:flex-row items-center justify-between gap-8 min-h-[420px] shadow-sm">
        {/* Left Copy matching Reference B styling */}
        <div className="max-w-xl z-10 space-y-5 text-center lg:text-left">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-200/50 text-[#003d29] text-xs font-bold uppercase tracking-wider">
            <Sparkles className="size-3.5 text-amber-700" />
            <span>20+ Years Pioneer Biotechnology · Est. 2003</span>
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black text-slate-900 tracking-tight leading-[1.1]">
            Grab Upto <span className="text-[#003d29]">30% Off</span> On Selected Bio-Enzymes
          </h1>

          <p className="text-base sm:text-lg text-slate-600 font-medium leading-relaxed max-w-lg">
            Organic, eco-conscious liquid fertilizers, animal digestive tonics, and industrial remediation solutions engineered for results.
          </p>

          <div className="pt-2 flex flex-wrap items-center justify-center lg:justify-start gap-4">
            <Button
              asChild
              className="h-12 px-8 rounded-full bg-[#003d29] hover:bg-[#024d35] text-white font-bold text-base shadow-md hover:shadow-lg transition-all"
            >
              <Link href="/shop" className="flex items-center gap-2">
                <span>Buy Now</span>
                <ArrowRight className="size-4" />
              </Link>
            </Button>

            <Button
              asChild
              variant="outline"
              className="h-12 px-8 rounded-full border-slate-300 hover:bg-white/80 font-bold text-slate-800"
            >
              <Link href="/about">Discover Solutions</Link>
            </Button>
          </div>
        </div>

        {/* Right Product Mockup Visual */}
        <div className="relative w-full lg:w-1/2 flex items-center justify-center lg:justify-end">
          <div className="relative w-72 h-72 sm:w-96 sm:h-96 rounded-2xl overflow-hidden shadow-2xl border-4 border-white/60 bg-white">
            <Image
              src="/images/hero/hero-enzymes.svg"
              alt="Zenith Bio Enzymes in Action"
              fill
              priority
              className="object-contain p-2 transition-transform duration-700 hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent flex items-end p-6 pointer-events-none">
              <span className="text-white text-xs font-bold uppercase tracking-wider bg-[#003d29]/90 px-3 py-1 rounded-full backdrop-blur-xs">
                Agric Zyme 3x Formula
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
