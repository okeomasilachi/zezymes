"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Heart, ShoppingCart, Trash2, ArrowRight } from "lucide-react";
import { useStore } from "@/context/store-context";
import { formatNaira } from "@/lib/utils";
import { Button } from "@/components/ui/button";

export default function WishlistPage() {
  const { wishlist, toggleWishlist, addToCart } = useStore();
  const [products, setProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    fetch("/api/products")
      .then((res) => (res.ok ? res.json() : []))
      .then((data) => {
        if (active && Array.isArray(data)) {
          setProducts(data);
        }
      })
      .catch(() => {})
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const savedProducts = products.filter((p) => wishlist.includes(p.id));

  return (
    <div className="container mx-auto px-4 py-12 max-w-5xl">
      <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
        <div className="flex items-center gap-2.5">
          <Heart className="size-6 text-rose-500 fill-rose-500" />
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
            My Saved Wishlist ({wishlist.length})
          </h1>
        </div>
        <Button asChild variant="outline" className="rounded-full text-xs font-bold">
          <Link href="/shop" className="flex items-center gap-1.5">
            <span>Continue Shopping</span>
            <ArrowRight className="size-3.5" />
          </Link>
        </Button>
      </div>

      {wishlist.length === 0 ? (
        <div className="text-center py-16 bg-slate-50 rounded-3xl border border-slate-100 p-8 space-y-4">
          <Heart className="size-16 text-slate-300 mx-auto" />
          <h2 className="text-lg font-bold text-slate-800">Your wishlist is currently empty</h2>
          <p className="text-xs sm:text-sm text-slate-500 max-w-sm mx-auto">
            Browse our catalog of bio-enzyme solutions and click the heart icon on any product to save it for later.
          </p>
          <Button asChild className="rounded-full bg-[#1E73BE] hover:bg-[#185ea0] text-white font-bold h-11 px-8">
            <Link href="/shop">Explore Products</Link>
          </Button>
        </div>
      ) : loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {wishlist.map((id) => (
            <div key={id} className="h-72 rounded-2xl bg-slate-100 animate-pulse" />
          ))}
        </div>
      ) : savedProducts.length === 0 ? (
        <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-4 text-center">
          <p className="text-sm text-slate-600">
            You have {wishlist.length} saved item(s), but they are currently unavailable in the catalog.
          </p>
          <Button asChild className="rounded-full bg-[#1E73BE] text-white">
            <Link href="/shop">Browse Catalog</Link>
          </Button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {savedProducts.map((product) => {
            const primaryImage =
              product.images?.[0]?.url || "/images/products/agric-zyme-3x.jpeg";
            const defaultVariant =
              product.variants && product.variants.length > 0 ? product.variants[0] : undefined;
            const displayPrice = defaultVariant ? defaultVariant.price : product.basePrice;

            return (
              <div
                key={product.id}
                className="group bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-2xs hover:shadow-md transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="relative h-48 w-full bg-slate-50 overflow-hidden">
                    <Link href={`/products/${product.slug}`} className="block w-full h-full">
                      <Image
                        src={primaryImage}
                        alt={product.name}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    </Link>
                    <button
                      type="button"
                      onClick={() => toggleWishlist(product.id)}
                      aria-label={`Remove ${product.name} from wishlist`}
                      className="absolute top-3 right-3 size-9 rounded-full bg-white/95 hover:bg-rose-50 text-rose-500 shadow-sm flex items-center justify-center transition-colors cursor-pointer"
                      title="Remove from Wishlist"
                    >
                      <Trash2 className="size-4" />
                    </button>
                  </div>

                  <div className="p-5 space-y-2">
                    {product.category?.name && (
                      <span className="text-[10px] font-bold uppercase tracking-wider text-[#1E73BE]">
                        {product.category.name}
                      </span>
                    )}
                    <h3 className="text-base font-bold text-slate-900 leading-snug">
                      <Link href={`/products/${product.slug}`} className="hover:text-[#1E73BE]">
                        {product.name}
                      </Link>
                    </h3>
                    <p className="text-xs text-slate-500 line-clamp-2">
                      {product.shortDescription}
                    </p>
                    <p className="text-lg font-extrabold text-[#1E73BE] pt-1">
                      {formatNaira(displayPrice)}
                    </p>
                  </div>
                </div>

                <div className="px-5 pb-5 pt-2 flex items-center gap-2">
                  <Button
                    type="button"
                    onClick={() => addToCart(product, defaultVariant, 1)}
                    className="flex-1 h-10 rounded-full bg-[#1E73BE] hover:bg-[#185ea0] text-white font-bold text-xs flex items-center justify-center gap-1.5"
                  >
                    <ShoppingCart className="size-3.5" />
                    <span>Add to Cart</span>
                  </Button>
                  <Button
                    asChild
                    variant="outline"
                    className="h-10 rounded-full text-xs font-semibold px-4"
                  >
                    <Link href={`/products/${product.slug}`}>Details</Link>
                  </Button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
