"use client";

import React from "react";
import Link from "next/link";
import { Heart, ShoppingBag, ArrowRight } from "lucide-react";
import { useStore } from "@/context/store-context";
import { Button } from "@/components/ui/button";

export default function WishlistPage() {
  const { wishlist } = useStore();

  return (
    <div className="container mx-auto px-4 py-12 max-w-4xl">
      <div className="flex items-center gap-2 mb-8">
        <Heart className="size-6 text-rose-500 fill-rose-500" />
        <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
          My Saved Wishlist ({wishlist.length})
        </h1>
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
      ) : (
        <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-4">
          <p className="text-xs text-slate-500">
            You have {wishlist.length} saved product(s).
          </p>
          <Button asChild className="rounded-full bg-[#1E73BE] text-white">
            <Link href="/shop">Continue Shopping</Link>
          </Button>
        </div>
      )}
    </div>
  );
}
