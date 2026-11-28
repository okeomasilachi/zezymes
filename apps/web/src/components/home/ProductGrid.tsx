"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Star, Heart, Check } from "lucide-react";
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

  const filteredProducts = products.filter((p) => {
    if (selectedCategory === "all") return true;
    return p.category?.slug === selectedCategory;
  });

  return (
    <section className="container mx-auto px-4 py-10">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
            Bio-Enzymes For You!
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 font-medium mt-1">
            Certified organic formulas backed by 20+ years of biochemical field research.
          </p>
        </div>
        <Link
          href="/shop"
          className="text-xs sm:text-sm font-bold text-[#003d29] hover:underline flex items-center gap-1"
        >
          View All ({products.length}) →
        </Link>
      </div>

      {filteredProducts.length === 0 ? (
        <div className="text-center py-16 bg-slate-50 rounded-2xl border border-slate-100 p-8">
          <p className="text-base font-bold text-slate-700">No products match this filter.</p>
          <p className="text-xs text-slate-400 mt-1">Try selecting &apos;All Products&apos; in the filter bar above.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {filteredProducts.map((product) => {
            const primaryImage =
              product.images && product.images.length > 0
                ? product.images[0].url
                : "/images/products/agric-zyme-3x.jpeg";
            const inWishlist = isInWishlist(product.id);

            return (
              <div
                key={product.id}
                className="group flex flex-col justify-between bg-white rounded-2xl p-4 border border-slate-100 hover:border-slate-200 hover:shadow-lg transition-all duration-300"
              >
                {/* Top Image Box matching Reference UI */}
                <div className="relative w-full aspect-square rounded-xl bg-[#F8F9FA] overflow-hidden flex items-center justify-center p-4">
                  {/* Wishlist Heart Button */}
                  <button
                    onClick={() => toggleWishlist(product.id)}
                    className="absolute top-3 right-3 z-10 size-8 rounded-full bg-white/90 hover:bg-white flex items-center justify-center text-slate-400 hover:text-rose-500 transition-colors shadow-xs"
                    title="Save to Wishlist"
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
                      className="object-contain transition-transform duration-500 group-hover:scale-105"
                    />
                  </Link>
                </div>

                {/* Content */}
                <div className="pt-4 flex-1 flex flex-col justify-between">
                  <div>
                    {/* Header Row: Title & Price */}
                    <div className="flex items-start justify-between gap-2">
                      <Link
                        href={`/products/${product.slug}`}
                        className="text-sm font-bold text-slate-900 group-hover:text-[#003d29] transition-colors line-clamp-1"
                      >
                        {product.name}
                      </Link>
                      <span className="text-sm font-extrabold text-[#003d29] shrink-0">
                        {formatNaira(product.basePrice)}
                      </span>
                    </div>

                    {/* Short Description */}
                    <p className="text-xs text-slate-500 line-clamp-1 mt-1">
                      {product.shortDescription}
                    </p>

                    {/* Rating Stars matching Reference UI */}
                    <div className="flex items-center gap-1.5 mt-2">
                      <div className="flex text-[#008450]">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            className="size-3.5 fill-[#008450] text-[#008450]"
                          />
                        ))}
                      </div>
                      <span className="text-[11px] font-semibold text-slate-400">
                        ({product.reviewCount || 120})
                      </span>
                    </div>
                  </div>

                  {/* Add To Cart Pill Button matching Reference UI */}
                  <div className="pt-4">
                    <Button
                      onClick={() => addToCart(product, product.variants?.[0])}
                      variant="outline"
                      className="w-full h-10 rounded-full border border-slate-300 hover:border-[#003d29] hover:bg-[#003d29] hover:text-white font-bold text-xs text-slate-800 transition-colors active:scale-[0.98]"
                    >
                      Add to Cart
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
