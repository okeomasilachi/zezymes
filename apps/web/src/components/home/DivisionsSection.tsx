"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Leaf, Fuel, HeartPulse, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";

export function DivisionsSection() {
  const divisions = [
    {
      id: "agro",
      name: "Zenith Enzymes Agro",
      icon: Leaf,
      badge: "Agriculture & Livestock",
      description:
        "Organic liquid fertilizers, soil rejuvenators, and digestive enzymes designed to double farm yields and safeguard livestock vitality.",
      image: "/images/products/agric-zyme-3x.jpeg",
      href: "/programs/agro",
    },
    {
      id: "envirotech",
      name: "Zenith Enzymes EnviroTech",
      icon: Fuel,
      badge: "Oilfield & Ecology",
      description:
        "High-performance bio-catalytic enzymes for hydrocarbon sludge degradation, crude oil spill remediation, and industrial effluent cleanup.",
      image: "/images/products/evergreen-zyme.jpeg",
      href: "/programs/envirotech",
    },
    {
      id: "nutrition",
      name: "Zenith Enzymes Nutrition",
      icon: HeartPulse,
      badge: "Human Wellness",
      description:
        "Cellular antioxidants, Co-enzyme Q10 formulations, and vital metabolic nutrients supporting cardiovascular vitality and longevity.",
      image: "/images/products/fish-zyme.jpeg",
      href: "/programs/nutrition",
    },
    {
      id: "personal-care",
      name: "Zenith Enzymes Personal Care",
      icon: Sparkles,
      badge: "Pet Care & Hygiene",
      description:
        "All-natural, non-toxic pet shampoos, odor-eliminating enzyme coats, and gentle dermal hygiene solutions for families.",
      image: "/images/products/poultry-zyme.jpeg",
      href: "/programs/personal-care",
    },
  ];

  return (
    <section className="container mx-auto px-4 py-16">
      <div className="text-center max-w-2xl mx-auto mb-12">
        <span className="text-xs font-bold uppercase tracking-widest text-emerald-800 bg-emerald-50 px-3 py-1 rounded-full">
          Core Operating Programs
        </span>
        <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight mt-3">
          Specialized Bio-Enzyme Solutions Across Industries
        </h2>
        <p className="text-sm text-slate-600 mt-2">
          From soil enrichment and animal aquaculture to crude oilfield decontamination, Zenith Energy Enzymes delivers targeted biological efficacy.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {divisions.map((div) => {
          const IconComp = div.icon;
          return (
            <div
              key={div.id}
              className="group relative rounded-3xl overflow-hidden border border-slate-100 bg-white shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
            >
              {/* Image banner */}
              <div className="relative h-56 w-full overflow-hidden bg-slate-100">
                <Image
                  src={div.image}
                  alt={div.name}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-slate-900/30 to-transparent" />
                <div className="absolute top-4 left-4">
                  <span className="text-xs font-bold text-white bg-[#003d29]/90 backdrop-blur-xs px-3 py-1 rounded-full flex items-center gap-1.5 shadow-sm">
                    <IconComp className="size-3.5 text-emerald-300" />
                    {div.badge}
                  </span>
                </div>
                <div className="absolute bottom-4 left-4 right-4">
                  <h3 className="text-xl font-bold text-white tracking-tight">
                    {div.name}
                  </h3>
                </div>
              </div>

              {/* Body */}
              <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                <p className="text-sm text-slate-600 leading-relaxed">
                  {div.description}
                </p>

                <div className="pt-2">
                  <Button
                    asChild
                    variant="outline"
                    className="w-full h-11 rounded-full border-slate-200 hover:border-[#003d29] hover:bg-[#003d29] hover:text-white font-bold text-xs transition-all flex items-center justify-center gap-2"
                  >
                    <Link href={div.href}>
                      <span>Explore Program Solutions</span>
                      <ArrowRight className="size-3.5" />
                    </Link>
                  </Button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
