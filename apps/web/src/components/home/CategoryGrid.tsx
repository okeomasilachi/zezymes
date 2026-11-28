"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function CategoryGrid() {
  const categories = [
    {
      title: "Turnkey Planting Kits",
      items: "AG Zyme Home Garden Kit & Coconut Wealth Kit",
      image: "/images/products/prod-detail-price-2.jpeg",
      href: "/shop?category=planting-kits",
    },
    {
      title: "Organic Liquid Fertilizers",
      items: "Agric Zyme 3x, AG Zyme, Urea Zyme & NPK Zyme",
      image: "/images/products/agric-zyme-3x.jpeg",
      href: "/shop?category=organic-liquid-fertilizer",
    },
    {
      title: "Tree Crops & Horticulture",
      items: "Evergreen Zyme Tree & Turf Booster",
      image: "/images/products/evergreen-zyme.jpeg",
      href: "/shop?category=organic-liquid-fertilizer",
    },
    {
      title: "Poultry Bio-Boosters",
      items: "Poultry Zyme Liquid Growth & Feed Fortifier",
      image: "/images/products/poultry-zyme.jpeg",
      href: "/shop?category=organic-animal-supplements",
    },
    {
      title: "Fish Farming & Aquaculture",
      items: "Fish Zyme Liquid Feed & Pond Water Conditioner",
      image: "/images/products/fish-zyme.jpeg",
      href: "/shop?category=organic-animal-supplements",
    },
    {
      title: "Livestock & Ruminant Digestion",
      items: "Livestock Zyme Feed Absorption Booster",
      image: "/images/products/livestock-zyme.jpeg",
      href: "/shop?category=organic-animal-supplements",
    },
  ];

  return (
    <section className="container mx-auto px-4 py-8">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
            Popular Solutions by Sector
          </h2>
          <p className="text-xs text-slate-500 font-medium">
            Explore authentic bio-catalytic formulations engineered for high commercial yields.
          </p>
        </div>
        <Link
          href="/shop"
          className="text-xs sm:text-sm font-bold text-[#003d29] hover:underline flex items-center gap-1"
        >
          View Catalog →
        </Link>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {categories.map((c) => (
          <Link
            key={c.title}
            href={c.href}
            className="group flex items-center justify-between p-4 rounded-2xl bg-white border border-slate-100 hover:border-emerald-200 hover:shadow-md transition-all duration-300"
          >
            <div className="flex items-center gap-3.5">
              <div className="relative size-16 rounded-xl overflow-hidden bg-slate-50 border border-slate-100 shrink-0">
                <Image
                  src={c.image}
                  alt={c.title}
                  fill
                  className="object-contain p-1 group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div>
                <h3 className="text-sm font-bold text-slate-900 group-hover:text-[#003d29] transition-colors">
                  {c.title}
                </h3>
                <p className="text-xs text-slate-500 mt-0.5 line-clamp-1">{c.items}</p>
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
