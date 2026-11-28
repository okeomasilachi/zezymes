import React from "react";
import Image from "next/image";
import Link from "next/link";
import { CheckCircle2, ShieldCheck, Sprout, Award, Users } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function AboutPage() {
  return (
    <div className="py-12 space-y-16">
      {/* Hero */}
      <section className="container mx-auto px-4 max-w-4xl text-center space-y-4">
        <span className="text-xs font-bold uppercase tracking-widest text-emerald-800 bg-emerald-50 px-3 py-1 rounded-full">
          About Zenith Energy Enzymes Inc.
        </span>
        <h1 className="text-4xl sm:text-5xl font-black text-slate-900 tracking-tight">
          Pioneering Bio-Enzymatic Solutions Since 2003
        </h1>
        <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl mx-auto">
          For over two decades, Zenith Energy Enzymes has engineered environmentally conscious, organic biological enzyme products to enhance human health, multiply crop and livestock yields, and restore industrial ecosystems.
        </p>
      </section>

      {/* Narrative & Visual */}
      <section className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 relative aspect-square max-h-[460px] rounded-3xl overflow-hidden shadow-xl border border-slate-100 bg-white p-4">
            <Image
              src="/images/products/prod-detail-price-2.jpeg"
              alt="ZèE Enzymes Agricultural Innovation"
              fill
              className="object-contain p-2"
            />
          </div>

          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-100 text-[#003d29] text-xs font-bold uppercase tracking-wider">
              <span>ZèE ENZYMES · When Results Matter</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
              Agriculture Powered by Nature
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              Founded in 2003, Zenith Energy Enzymes began with a clear mission: harnessing the organic potency of specialized enzymes to solve complex agricultural, food security, and environmental challenges without the ecological degradation associated with synthetic chemicals.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              Headquartered at KM 37 Abuja–Keffi Expressway in Nasarawa State, Nigeria, our operations span proven agricultural solutions: <strong>Agric Zyme 3x</strong>, <strong>AG Zyme</strong>, <strong>Evergreen Zyme</strong>, <strong>Urea Zyme</strong>, <strong>NPK Zyme</strong>, <strong>Pesti Zyme</strong>, <strong>Poultry Zyme</strong>, <strong>Fish Zyme</strong>, <strong>Livestock Zyme</strong>, and turnkey wealth creation initiatives like the <strong>Coconut Wealth Kit</strong> and <strong>AG Zyme Home Gardening Kit</strong>.
            </p>

            <div className="grid grid-cols-2 gap-4 pt-2">
              <div className="p-4 rounded-2xl bg-[#F8F9FA] border border-slate-100">
                <span className="text-2xl font-black text-[#003d29]">20+</span>
                <p className="text-xs text-slate-500 font-semibold mt-0.5">Years of Biological Field Experience</p>
              </div>
              <div className="p-4 rounded-2xl bg-[#F8F9FA] border border-slate-100">
                <span className="text-2xl font-black text-[#003d29]">100%</span>
                <p className="text-xs text-slate-500 font-semibold mt-0.5">Organic &amp; Eco-Conscious Formulations</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Principles */}
      <section className="container mx-auto px-4 py-8">
        <div className="bg-[#003d29] text-white rounded-3xl p-8 sm:p-12 lg:p-16">
          <div className="max-w-2xl mx-auto text-center mb-12">
            <h2 className="text-3xl font-black tracking-tight">Our Core Commitments</h2>
            <p className="text-xs sm:text-sm text-emerald-100 mt-2">
              Every enzyme formulation we manufacture adheres to three non-negotiable principles.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-6 rounded-2xl bg-white/5 border border-white/10 space-y-3">
              <div className="size-10 rounded-full bg-emerald-500/20 text-emerald-300 flex items-center justify-center">
                <Sprout className="size-5" />
              </div>
              <h3 className="text-lg font-bold">1. Ecological Integrity</h3>
              <p className="text-xs text-emerald-100/80 leading-relaxed">
                Zero harmful synthetic pesticides or heavy metal residues. Our enzymes naturally biodegrade into benign elements that feed soil microorganisms.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-white/5 border border-white/10 space-y-3">
              <div className="size-10 rounded-full bg-emerald-500/20 text-emerald-300 flex items-center justify-center">
                <Award className="size-5" />
              </div>
              <h3 className="text-lg font-bold">2. Proven Bio-Catalytic Efficacy</h3>
              <p className="text-xs text-emerald-100/80 leading-relaxed">
                Formulations undergo multi-season field testing across commercial grain farms, aquaculture hatcheries, and ruminant herds before wide release.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-white/5 border border-white/10 space-y-3">
              <div className="size-10 rounded-full bg-emerald-500/20 text-emerald-300 flex items-center justify-center">
                <Users className="size-5" />
              </div>
              <h3 className="text-lg font-bold">3. Nationwide Accessibility</h3>
              <p className="text-xs text-emerald-100/80 leading-relaxed">
                Supplying both smallholder farmers and industrial enterprises with seamless logistics, free local delivery options, and direct technical advisory.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="container mx-auto px-4 text-center max-w-xl space-y-4">
        <h3 className="text-2xl font-black text-slate-900">Partner With Us</h3>
        <p className="text-sm text-slate-500">
          Interested in distributing Zenith Energy Enzymes or integrating our bio-catalysts into your operations?
        </p>
        <div className="flex justify-center gap-4 pt-2">
          <Button asChild className="rounded-full bg-[#003d29] hover:bg-[#024d35] text-white font-bold h-11 px-6">
            <Link href="/distributors">Become a Distributor</Link>
          </Button>
          <Button asChild variant="outline" className="rounded-full font-bold h-11 px-6">
            <Link href="/contact">Contact Our Team</Link>
          </Button>
        </div>
      </section>
    </div>
  );
}
