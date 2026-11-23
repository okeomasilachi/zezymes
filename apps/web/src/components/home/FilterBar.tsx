"use client";

import React from "react";
import { ChevronDown, SlidersHorizontal, RotateCcw } from "lucide-react";
import { useStore } from "@/context/store-context";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";

export function FilterBar() {
  const { selectedCategory, setSelectedCategory, selectedSort, setSelectedSort } = useStore();

  const categories = [
    { label: "All Products", value: "all" },
    { label: "Organic Liquid Fertilizer", value: "organic-liquid-fertilizer" },
    { label: "Animal Supplements", value: "organic-animal-supplements" },
    { label: "Crop Protection", value: "crop-protection" },
    { label: "Oilfield Remediation", value: "industrial-remediation" },
    { label: "Wellness Nutrition", value: "wellness-supplements" },
    { label: "Pet Care", value: "pet-care" },
  ];

  const sortOptions = [
    { label: "Newest First", value: "newest" },
    { label: "Price: Low to High", value: "price-low" },
    { label: "Price: High to Low", value: "price-high" },
    { label: "Top Rated", value: "rating" },
  ];

  const currentCategoryLabel =
    categories.find((c) => c.value === selectedCategory)?.label || "Product Category";
  const currentSortLabel =
    sortOptions.find((s) => s.value === selectedSort)?.label || "Sort by";

  return (
    <div className="container mx-auto px-4 py-4 flex flex-wrap items-center justify-between gap-3 border-b border-slate-100">
      {/* Left Pill Filter Buttons */}
      <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm font-semibold text-slate-700">
        {/* Category Pill Dropdown */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button className="flex items-center gap-1.5 px-4 py-2 rounded-full border border-slate-200 bg-white hover:border-[#003d29] hover:bg-slate-50 transition-colors shadow-2xs">
              <span>{currentCategoryLabel}</span>
              <ChevronDown className="size-3.5 opacity-60" />
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="start" className="w-56 p-1.5 rounded-xl">
            {categories.map((c) => (
              <DropdownMenuItem
                key={c.value}
                onClick={() => setSelectedCategory(c.value)}
                className={`cursor-pointer text-xs py-2 px-3 rounded-lg ${
                  selectedCategory === c.value
                    ? "bg-[#003d29] text-white font-bold"
                    : "text-slate-700"
                }`}
              >
                {c.label}
              </DropdownMenuItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>

        {/* Division Filter */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button className="flex items-center gap-1.5 px-4 py-2 rounded-full border border-slate-200 bg-white hover:border-[#003d29] hover:bg-slate-50 transition-colors shadow-2xs">
              <span>Division</span>
              <ChevronDown className="size-3.5 opacity-60" />
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="start" className="w-48 p-1.5 rounded-xl">
            <DropdownMenuItem onClick={() => setSelectedCategory("all")} className="cursor-pointer text-xs">
              All Divisions
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => setSelectedCategory("organic-liquid-fertilizer")} className="cursor-pointer text-xs">
              Enzymes Agro
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => setSelectedCategory("industrial-remediation")} className="cursor-pointer text-xs">
              Enzymes EnviroTech
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => setSelectedCategory("wellness-supplements")} className="cursor-pointer text-xs">
              Enzymes Nutrition
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => setSelectedCategory("pet-care")} className="cursor-pointer text-xs">
              Enzymes Personal Care
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>

        {/* Reviews Filter */}
        <button
          onClick={() => setSelectedSort("rating")}
          className="flex items-center gap-1.5 px-4 py-2 rounded-full border border-slate-200 bg-white hover:border-[#003d29] hover:bg-slate-50 transition-colors shadow-2xs"
        >
          <span>5-Star Rated</span>
        </button>

        {/* Reset */}
        {(selectedCategory !== "all" || selectedSort !== "newest") && (
          <Button
            variant="ghost"
            size="sm"
            onClick={() => {
              setSelectedCategory("all");
              setSelectedSort("newest");
            }}
            className="text-xs text-rose-600 hover:text-rose-700 hover:bg-rose-50 h-8 rounded-full px-3 gap-1"
          >
            <RotateCcw className="size-3" />
            <span>Reset</span>
          </Button>
        )}
      </div>

      {/* Right Sort Dropdown */}
      <div className="flex items-center gap-2">
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button className="flex items-center gap-1.5 px-4 py-2 rounded-full border border-slate-200 bg-white hover:border-[#003d29] hover:bg-slate-50 text-xs sm:text-sm font-semibold text-slate-800 transition-colors shadow-2xs">
              <SlidersHorizontal className="size-3.5 text-slate-400" />
              <span>{currentSortLabel}</span>
              <ChevronDown className="size-3.5 opacity-60" />
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-48 p-1.5 rounded-xl">
            {sortOptions.map((s) => (
              <DropdownMenuItem
                key={s.value}
                onClick={() => setSelectedSort(s.value)}
                className={`cursor-pointer text-xs py-2 px-3 rounded-lg ${
                  selectedSort === s.value
                    ? "bg-[#003d29] text-white font-bold"
                    : "text-slate-700"
                }`}
              >
                {s.label}
              </DropdownMenuItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </div>
  );
}
