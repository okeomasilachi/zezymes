"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Star, Heart, ShoppingBag, Check, ArrowRight, Sparkles, ShieldCheck } from "lucide-react";
import { useStore } from "@/context/store-context";
import { formatNaira } from "@/lib/utils";
import { Button } from "@/components/ui/button";

interface ProductItem {
  id: string;
  name: string;
  slug: string;
  sku: string;
  shortDescription: string;
  basePrice: number;
  rating: number;
  reviewCount: number;
  category?: { name: string; slug: string } | null;
  images: Array<{ url: string; alt?: string | null }>;
  variants: Array<{ id: string; name: string; price: number }>;
}

export function ProductGrid({ products }: { products: ProductItem[] }) {
  const { addToCart, toggleWishlist, isInWishlist, selectedCategory } = useStore();
  const [addedId, setAddedId] = useState<string | null>(null);

  const filteredProducts = products.filter((p) => {
    if (selectedCategory === "all") return true;
    return p.category?.slug === selectedCategory;
  });

  const handleAdd = (product: ProductItem) => {
    addToCart(product, product.variants?.[0]);
    setAddedId(product.id);
    setTimeout(() => setAddedId(null), 1800);
  };

  return (
    <section className="container mx-auto px-4 py-12">
      {/* Editorial Header with Delight-Style Micro-Badge */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10 pb-4 border-b border-slate-100">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 text-[#1E73BE] text-xs font-bold uppercase tracking-wider">
            <Sparkles className="size-3.5 text-[#00E575]" />
            <span>Formulated For Maximum Efficacy</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
            Bio-Catalytic Solutions & Formulations
          </h2>
          <p className="text-sm text-slate-500 font-normal max-w-xl">
            Certified organic enzyme formulas backed by 20+ years of biochemical field validation. Zero harmful residue, 100% biological absorption.
          </p>
        </div>

        <Link
          href="/shop"
          className="group inline-flex items-center gap-1.5 text-sm font-bold text-[#1E73BE] hover:text-[#00E575] transition-colors"
        >
          <span>Explore Complete Catalog ({products.length})</span>
          <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
        </Link>
      </div>

      {filteredProducts.length === 0 ? (
        <div className="text-center py-16 bg-slate-50 rounded-3xl border border-dashed border-slate-200 p-8">
          <p className="text-base font-bold text-slate-700">No products found in this category.</p>
          <p className="text-xs text-slate-400 mt-1">Try selecting &apos;All Products&apos; in the filter bar above.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredProducts.map((product) => {
            const primaryImage =
              product.images && product.images.length > 0
                ? product.images[0].url
                : "/images/products/agric-zyme-3x.jpeg";
            const inWishlist = isInWishlist(product.id);
            const isJustAdded = addedId === product.id;

            return (
              <div
                key={product.id}
                className="group relative flex flex-col justify-between bg-white rounded-3xl p-4 border border-slate-200/80 hover:border-emerald-300 hover:shadow-[0_15px_30px_-10px_rgba(0,61,41,0.12)] transition-all duration-300"
              >
                {/* Top Image Stage with soft background wash */}
                <div className="relative w-full aspect-square rounded-2xl bg-gradient-to-b from-slate-50 to-slate-100/70 overflow-hidden flex items-center justify-center p-4 border border-slate-100 group-hover:border-emerald-100 transition-colors">
                  {/* Category Pill Tag */}
                  {product.category && (
                    <span className="absolute top-3 left-3 z-10 px-2.5 py-1 rounded-full bg-white/90 backdrop-blur-md text-[10px] font-bold text-slate-700 shadow-xs border border-slate-100">
                      {product.category.name}
                    </span>
                  )}

                  {/* Wishlist Heart Button */}
                  <button
                    onClick={() => toggleWishlist(product.id)}
                    className="absolute top-3 right-3 z-10 size-8 rounded-full bg-white/90 hover:bg-white flex items-center justify-center text-slate-400 hover:text-rose-500 transition-colors shadow-xs"
                    title="Save to Wishlist"
                    aria-label="Save to Wishlist"
                  >
                    <Heart
                      className={`size-4 ${
                        inWishlist ? "fill-rose-500 text-rose-500" : ""
                      }`}
                    />
                  </button>

                  <Link href={`/products/${product.slug}`} className="relative w-full h-full block">
                    <Image
                      src={primaryImage}
                      alt={product.name}
                      fill
                      className="object-contain transition-transform duration-500 group-hover:scale-108 drop-shadow-sm"
                    />
                  </Link>
                </div>

                {/* Content */}
                <div className="pt-4 flex-1 flex flex-col justify-between space-y-3">
                  <div>
                    {/* Header Row: Title & Price */}
                    <div className="flex items-start justify-between gap-2">
                      <Link
                        href={`/products/${product.slug}`}
                        className="text-sm font-bold text-slate-900 group-hover:text-[#1E73BE] transition-colors line-clamp-1"
                      >
                        {product.name}
                      </Link>
                      <span className="text-sm font-black text-slate-950 shrink-0 tabular-nums">
                        {formatNaira(product.basePrice)}
                      </span>
                    </div>

                    {/* Short Description */}
                    <p className="text-xs text-slate-500 line-clamp-2 mt-1 leading-relaxed">
                      {product.shortDescription}
                    </p>

                    {/* Rating Stars & Trust Badge */}
                    <div className="flex items-center justify-between mt-3 pt-2 border-t border-slate-50">
                      <div className="flex items-center gap-1.5">
                        <div className="flex text-emerald-600">
                          {[...Array(5)].map((_, i) => (
                            <Star
                              key={i}
                              className="size-3 fill-emerald-600 text-emerald-600"
                            />
                          ))}
                        </div>
                        <span className="text-[11px] font-semibold text-slate-400 tabular-nums">
                          ({product.reviewCount || 120})
                        </span>
                      </div>
                      <span className="text-[10px] font-medium text-[#1E73BE] bg-emerald-50 px-2 py-0.5 rounded-md">
                        100% Bio
                      </span>
                    </div>
                  </div>

                  {/* Add To Cart Tactile Button */}
                  <div className="pt-1">
                    <Button
                      onClick={() => handleAdd(product)}
                      variant="outline"
                      className={`w-full h-11 rounded-full font-bold text-xs transition-all duration-200 active:scale-[0.98] ${
                        isJustAdded
                          ? "bg-[#1E73BE] border-emerald-600 text-white"
                          : "border-slate-200 hover:border-[#1E73BE] hover:bg-[#1E73BE] hover:text-white text-slate-800"
                      }`}
                    >
                      {isJustAdded ? (
                        <span className="flex items-center gap-1.5">
                          <Check className="size-4 stroke-[3]" />
                          <span>Added to Cart!</span>
                        </span>
                      ) : (
                        <span className="flex items-center gap-1.5">
                          <ShoppingBag className="size-3.5" />
                          <span>Add to Cart</span>
                        </span>
                      )}
                    </Button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}
