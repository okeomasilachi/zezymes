import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Leaf, Fuel, HeartPulse, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function DivisionsPage() {
  const divisions = [
    {
      slug: "agro",
      name: "Zenith Energy Enzymes Agro",
      icon: Leaf,
      badge: "Flagship Division",
      headline: "Revolutionizing Sustainable Agriculture with Bio-Catalytic Technology",
      description:
        "Providing organic liquid fertilizers (Agric Zyme 3x, AG-Zyme), biological pest deterrents (Pesti Zyme), and veterinary digestive enzymes (Poultry Zyme, Livestock Zyme, Fish Zyme). Developed to enhance crop maturation, prevent zoonotic ailments, and condition soil without synthetic degradation.",
      image: "/images/products/agric-zyme-3x.svg",
    },
    {
      slug: "envirotech",
      name: "Zenith Energy Enzymes EnviroTech",
      icon: Fuel,
      badge: "Environmental & Industrial",
      headline: "Bio-Remediation for Crude Oilfield Spills & Petroleum Sludge",
      description:
        "High-performance bio-catalytic enzymes engineered to accelerate the natural decomposition of complex hydrocarbons, petroleum sludge, and industrial effluents into environmentally safe byproducts.",
      image: "/images/products/envirotech.svg",
    },
    {
      slug: "nutrition",
      name: "Zenith Energy Enzymes Nutrition",
      icon: HeartPulse,
      badge: "Human Vitality",
      headline: "Cellular Nutrition & Co-Enzyme Antioxidant Formulations",
      description:
        "Specialized dietary supplements, notably Life Zyme CoQ10, designed to enhance mitochondrial energy synthesis, protect cardiovascular health, and support healthy cellular longevity.",
      image: "/images/products/life-zyme.svg",
    },
    {
      slug: "personal-care",
      name: "Zenith Energy Enzymes Personal Care",
      icon: Sparkles,
      badge: "Gentle Pet & Dermal Hygiene",
      headline: "Non-Toxic, Eco-Conscious Bio-Enzyme Care Products",
      description:
        "Organic pet grooming formulas, including Fur Zyme conditioning shampoo, which naturally eliminates pet odors, deters fleas and ticks, and supports coat luster without stinging or harsh chemical residues.",
      image: "/images/products/fur-zyme.svg",
    },
  ];

  return (
    <div className="container mx-auto px-4 py-12 space-y-12">
      <div className="text-center max-w-2xl mx-auto space-y-3">
        <span className="text-xs font-bold uppercase tracking-widest text-emerald-800 bg-emerald-50 px-3 py-1 rounded-full">
          Operational Groups
        </span>
        <h1 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
          Zenith Energy Enzymes Operating Divisions
        </h1>
        <p className="text-sm text-slate-500">
          Discover our four verified operational divisions addressing food security, environmental decontamination, and human wellness.
        </p>
      </div>

      <div className="space-y-12">
        {divisions.map((div, i) => {
          const Icon = div.icon;
          const isEven = i % 2 === 1;

          return (
            <div
              key={div.slug}
              className={`grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-white rounded-3xl p-6 sm:p-8 border border-slate-100 shadow-sm ${
                isEven ? "lg:flex-row-reverse" : ""
              }`}
            >
              <div className={`lg:col-span-6 relative h-72 sm:h-88 rounded-2xl overflow-hidden ${isEven ? "lg:order-2" : ""}`}>
                <Image src={div.image} alt={div.name} fill className="object-cover" />
              </div>

              <div className={`lg:col-span-6 space-y-4 ${isEven ? "lg:order-1" : ""}`}>
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-[#003d29]/10 text-[#003d29]">
                  <Icon className="size-3.5" />
                  <span>{div.badge}</span>
                </div>
                <h2 className="text-2xl font-black text-slate-900 tracking-tight">
                  {div.name}
                </h2>
                <h3 className="text-sm font-semibold text-emerald-800">
                  {div.headline}
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {div.description}
                </p>

                <div className="pt-2">
                  <Button asChild className="rounded-full bg-[#003d29] hover:bg-[#024d35] text-white font-bold text-xs h-10 px-6">
                    <Link href={`/shop?division=${div.slug}`} className="flex items-center gap-2">
                      <span>View Division Products</span>
                      <ArrowRight className="size-3.5" />
                    </Link>
                  </Button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
