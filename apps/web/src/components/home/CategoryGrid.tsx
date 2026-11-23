"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function CategoryGrid() {
  const categories = [
    {
      title: "Organic Liquid Fertilizer",
      items: "Agric Zyme 3x & AG-Zyme",
      image: "/images/categories/agro.svg",
      href: "/shop?category=organic-liquid-fertilizer",
    },
    {
      title: "Poultry & Livestock Bio-Enzymes",
      items: "Poultry Zyme & Livestock Zyme",
      image: "/images/categories/poultry.svg",
      href: "/shop?category=organic-animal-supplements",
    },
    {
      title: "Aquaculture Catalysts",
      items: "Fish Zyme Growth Catalyst",
      image: "/images/categories/fish.svg",
      href: "/shop?category=organic-animal-supplements",
    },
    {
      title: "Oilfield & Waste Remediation",
      items: "EnviroTech Industrial Hydrocarbon Catalysts",
      image: "/images/categories/oilfield.svg",
      href: "/shop?category=industrial-remediation",
    },
    {
      title: "Natural Pet Coat Hygiene",
      items: "Fur Zyme Natural Shampoo",
      image: "/images/categories/pet.svg",
      href: "/shop?category=pet-care",
    },
    {
      title: "Cellular Nutrition & Longevity",
      items: "Life Zyme CoQ10 Antioxidant",
      image: "/images/categories/wellness.svg",
      href: "/shop?category=wellness-supplements",
    },
  ];

  return (
    <section className="container mx-auto px-4 py-8">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
            Popular Categories
          </h2>
          <p className="text-xs text-slate-500 font-medium">
            Explore dedicated sectors of organic biological innovation.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {categories.map((c) => (
          <Link
            key={c.title}
            href={c.href}
            className="group flex items-center justify-between p-4 rounded-2xl bg-white border border-slate-100 hover:border-emerald-200 hover:shadow-md transition-all duration-300"
          >
            <div className="flex items-center gap-3.5">
              <div className="relative size-14 rounded-xl overflow-hidden bg-slate-50 border border-slate-100 shrink-0">
                <Image
                  src={c.image}
                  alt={c.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div>
                <h3 className="text-sm font-bold text-slate-900 group-hover:text-[#003d29] transition-colors">
                  {c.title}
                </h3>
                <p className="text-xs text-slate-400 mt-0.5">{c.items}</p>
              </div>
            </div>

            <div className="size-8 rounded-full bg-slate-50 group-hover:bg-[#003d29] text-slate-400 group-hover:text-white flex items-center justify-center transition-colors shrink-0">
              <ArrowRight className="size-4" />
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
