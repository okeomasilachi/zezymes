"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Leaf, Fuel, HeartPulse, Sparkles, Check, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const DIVISIONS = [
  {
    id: "agro",
    name: "Zenith Enzymes Agro",
    badge: "Agro-Biotechnology",
    tagline: "Double harvest yields with organic bio-catalytic acceleration.",
    description:
      "Organic liquid fertilizers, soil rejuvenators, and digestive animal enzymes designed to double farm yields, neutralize toxic salts, and safeguard poultry & aquaculture vitality.",
    image: "/images/products/agric-zyme-3x.jpeg",
    accent: "#00E575",
    wash: "from-emerald-50/80 to-teal-50/40",
    border: "border-emerald-200/60",
    metrics: [
      { label: "Yield Increase", value: "+45% Avg." },
      { label: "Chemical Reduction", value: "80 - 100%" },
      { label: "Absorption Speed", value: "Within 48h" },
    ],
    href: "/programs/agro",
  },
  {
    id: "envirotech",
    name: "Zenith Enzymes EnviroTech",
    badge: "Hydrocarbon & Ecology",
    tagline: "Rapid biological remediation for oilfields and industrial effluents.",
    description:
      "High-performance bio-catalytic enzymes for hydrocarbon sludge degradation, crude oil spill remediation, oil tank degreasing, and industrial wastewater treatment.",
    image: "/images/products/evergreen-zyme.jpeg",
    accent: "#0284c7",
    wash: "from-sky-50/80 to-blue-50/40",
    border: "border-sky-200/60",
    metrics: [
      { label: "Hydrocarbon Cleared", value: "99.4%" },
      { label: "Toxicity Rating", value: "Zero Residue" },
      { label: "Compliance", value: "DPR / NOSDRA" },
    ],
    href: "/programs/envirotech",
  },
  {
    id: "nutrition",
    name: "Zenith Enzymes Nutrition",
    badge: "Human Vitality",
    tagline: "Cellular nutrition and cardiovascular bio-availability.",
    description:
      "Cellular antioxidants, Co-enzyme Q10 formulations, and vital metabolic nutrients supporting cardiovascular elasticity, cellular longevity, and digestive equilibrium.",
    image: "/images/products/fish-zyme.jpeg",
    accent: "#e11d48",
    wash: "from-rose-50/80 to-orange-50/40",
    border: "border-rose-200/60",
    metrics: [
      { label: "Bio-Availability", value: "3.8x Higher" },
      { label: "Purity Grade", value: "Pharmaceutical" },
      { label: "Antioxidant Index", value: "High ORAC" },
    ],
    href: "/programs/nutrition",
  },
  {
    id: "personal-care",
    name: "Zenith Enzymes Personal Care",
    badge: "Organic Hygiene & Pets",
    tagline: "Hypoallergenic dermal enzymes and natural odor elimination.",
    description:
      "All-natural, non-toxic pet shampoos, organic odor-eliminating coat enhancers, and gentle dermal hygiene solutions engineered without synthetic parabens.",
    image: "/images/products/poultry-zyme.jpeg",
    accent: "#8b5cf6",
    wash: "from-purple-50/80 to-indigo-50/40",
    border: "border-purple-200/60",
    metrics: [
      { label: "Hypoallergenic", value: "100% Gentle" },
      { label: "Odor Neutralization", value: "Instant Enzymatic" },
      { label: "Chemical Preservatives", value: "0% Paraben" },
    ],
    href: "/programs/personal-care",
  },
];

export function DivisionsSection() {
  const [activeTab, setActiveTab] = useState(0);
  const currentDiv = DIVISIONS[activeTab];

  return (
    <section className="container mx-auto px-4 py-16">
      {/* Editorial Section Header */}
      <div className="text-center max-w-2xl mx-auto mb-10 space-y-3">
        <span className="text-xs font-bold uppercase tracking-widest text-[#1E73BE] bg-emerald-50 border border-emerald-200/50 px-3.5 py-1.5 rounded-full inline-block">
          Core Operating Divisions
        </span>
        <h2 className="text-3xl sm:text-5xl font-black text-slate-900 tracking-tight leading-tight">
          Specialized Bio-Enzyme Formulations Across Industries
        </h2>
        <p className="text-sm text-slate-600 leading-relaxed font-normal">
          From soil bioremediation and poultry vitality to crude oilfield decontamination, our targeted enzymes deliver scientifically verified biological reactions.
        </p>
      </div>

      {/* Tab Selectors (Delight-Style Underline & Pill Navigation) */}
      <div className="flex items-center justify-center overflow-x-auto pb-4 gap-2 mb-8">
        <div className="inline-flex p-1.5 rounded-full bg-slate-100 border border-slate-200/70">
          {DIVISIONS.map((div, idx) => {
            const isSelected = activeTab === idx;
            return (
              <button
                key={div.id}
                onClick={() => setActiveTab(idx)}
                className={`px-4 py-2 rounded-full text-xs font-bold transition-all whitespace-nowrap ${
                  isSelected
                    ? "bg-[#051A14] text-[#00E575] shadow-md"
                    : "text-slate-600 hover:text-slate-900"
                }`}
                role="tab"
                aria-selected={isSelected}
              >
                {div.name}
              </button>
            );
          })}
        </div>
      </div>

      {/* Sticky/Split Spotlight Card for Current Division */}
      <div
        className={`relative overflow-hidden rounded-[2.5rem] bg-gradient-to-br ${currentDiv.wash} border ${currentDiv.border} p-6 sm:p-10 lg:p-12 shadow-sm transition-all duration-500`}
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left Editorial Copy */}
          <div className="lg:col-span-7 space-y-5 text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/80 border border-slate-200 text-xs font-bold text-slate-800 shadow-xs">
              <span className="size-2 rounded-full bg-emerald-500" />
              <span>{currentDiv.badge}</span>
            </div>

            <h3 className="text-2xl sm:text-4xl font-black text-slate-950 tracking-tight leading-tight">
              {currentDiv.tagline}
            </h3>

            <p className="text-sm sm:text-base text-slate-700 leading-relaxed font-medium">
              {currentDiv.description}
            </p>

            {/* Division Metrics Strip */}
            <div className="grid grid-cols-3 gap-3 pt-2">
              {currentDiv.metrics.map((m) => (
                <div
                  key={m.label}
                  className="bg-white/80 backdrop-blur-md rounded-2xl p-3 border border-slate-200/70 text-left shadow-xs"
                >
                  <div className="text-base sm:text-xl font-black text-slate-900 tabular-nums">
                    {m.value}
                  </div>
                  <div className="text-[11px] font-semibold text-slate-500 mt-0.5">
                    {m.label}
                  </div>
                </div>
              ))}
            </div>

            <div className="pt-2 flex items-center gap-3">
              <Button
                asChild
                className="h-12 px-7 rounded-full bg-[#051A14] hover:bg-[#124b80] text-white font-black text-xs sm:text-sm shadow-md"
              >
                <Link href={currentDiv.href} className="flex items-center gap-2">
                  <span>Explore {currentDiv.name}</span>
                  <ArrowRight className="size-4" />
                </Link>
              </Button>
            </div>
          </div>

          {/* Right Product Preview Card */}
          <div className="lg:col-span-5 relative flex items-center justify-center">
            <div className="relative w-full max-w-sm rounded-3xl bg-white border border-slate-200/80 p-6 shadow-xl space-y-4">
              <div className="relative h-60 w-full rounded-2xl overflow-hidden bg-slate-50 flex items-center justify-center">
                <Image
                  src={currentDiv.image}
                  alt={currentDiv.name}
                  fill
                  className="object-contain p-4 transition-transform duration-500 hover:scale-105"
                />
              </div>

              <div className="space-y-1">
                <div className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                  Industrial Specification
                </div>
                <div className="text-sm font-black text-slate-900">
                  {currentDiv.name} Certified Formulation
                </div>
                <p className="text-xs text-slate-500">
                  Available in bulk 1L, 4L, 20L commercial drums and custom oilfield quantities.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
