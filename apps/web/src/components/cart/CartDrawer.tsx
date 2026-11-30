"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Plus, Minus, Trash2, ShoppingBag, ArrowRight, ShieldCheck, X } from "lucide-react";
import { useStore } from "@/context/store-context";
import { formatNaira } from "@/lib/utils";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";

export function CartDrawer() {
  const router = useRouter();
  const {
    cart,
    isCartOpen,
    setIsCartOpen,
    updateQuantity,
    removeFromCart,
    cartSubtotal,
    appliedCoupon,
    discountAmount,
    applyCoupon,
    removeCoupon,
  } = useStore();
  const [couponInput, setCouponInput] = useState("");

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    if (!couponInput.trim()) return;
    if (applyCoupon(couponInput)) {
      setCouponInput("");
    }
  };

  const finalTotal = Math.max(0, cartSubtotal - discountAmount);

  const handleCheckout = () => {
    setIsCartOpen(false);
    router.push("/checkout");
  };

  return (
    <Sheet open={isCartOpen} onOpenChange={setIsCartOpen}>
      <SheetContent side="right" className="w-full sm:max-w-md flex flex-col justify-between p-6 overflow-hidden">
        {/* Header */}
        <SheetHeader className="pb-4 border-b border-slate-100 shrink-0">
          <SheetTitle className="text-xl font-bold text-slate-900 flex items-center gap-2">
            <ShoppingBag className="size-5 text-[#1E73BE]" />
            Your Shopping Cart ({cart.length})
          </SheetTitle>
        </SheetHeader>

        {/* Items List */}
        <div className="flex-1 overflow-y-auto py-4 space-y-4 min-h-0">
          {cart.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center p-6 text-slate-400">
              <ShoppingBag className="size-16 mb-4 text-slate-200" />
              <p className="text-base font-bold text-slate-700">Your cart is empty</p>
              <p className="text-sm mt-1 text-slate-400">
                Explore our certified bio-enzyme formulations for agriculture, nutrition, and environmental solutions.
              </p>
              <Button
                onClick={() => setIsCartOpen(false)}
                asChild
                className="mt-6 bg-[#1E73BE] hover:bg-[#185ea0] rounded-full text-white"
              >
                <Link href="/shop">Start Shopping</Link>
              </Button>
            </div>
          ) : (
            cart.map((item) => (
              <div
                key={item.id}
                className="flex items-center gap-4 p-3 rounded-xl border border-slate-100 hover:border-slate-200 bg-white transition-all shadow-xs"
              >
                {/* Product Image */}
                <div className="relative size-16 rounded-lg overflow-hidden bg-slate-50 shrink-0 border border-slate-100">
                  <Image
                    src={item.image}
                    alt={item.name}
                    fill
                    className="object-cover"
                  />
                </div>

                {/* Details */}
                <div className="flex-1 min-w-0">
                  <h4 className="text-sm font-bold text-slate-900 truncate">
                    {item.name}
                  </h4>
                  {item.variantName && (
                    <span className="inline-block text-[11px] font-semibold text-[#1E73BE] bg-emerald-50 px-2 py-0.5 rounded-md mt-0.5">
                      {item.variantName}
                    </span>
                  )}
                  <p className="text-sm font-extrabold text-[#1E73BE] mt-1">
                    {formatNaira(item.price)}
                  </p>
                </div>

                {/* Quantity Controls & Delete */}
                <div className="flex flex-col items-end gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => removeFromCart(item.id)}
                    className="text-slate-300 hover:text-rose-500 transition-colors p-1"
                    title="Remove item"
                  >
                    <Trash2 className="size-4" />
                  </button>

                  <div className="flex items-center gap-2 bg-slate-100 rounded-full px-2 py-1">
                    <button
                      type="button"
                      onClick={() => updateQuantity(item.id, item.quantity - 1)}
                      className="size-5 rounded-full flex items-center justify-center text-slate-600 hover:bg-white transition-colors"
                    >
                      <Minus className="size-3" />
                    </button>
                    <span className="text-xs font-bold text-slate-800 w-4 text-center">
                      {item.quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      className="size-5 rounded-full flex items-center justify-center text-slate-600 hover:bg-white transition-colors"
                    >
                      <Plus className="size-3" />
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer & Checkout Action — strictly stacked vertically with zero overflow */}
        {cart.length > 0 && (
          <div className="pt-4 border-t border-slate-100 flex flex-col gap-3 w-full shrink-0">
            {/* Coupon Code Input */}
            <form onSubmit={handleApplyCoupon} className="flex gap-2 w-full">
              <input
                type="text"
                value={couponInput}
                onChange={(e) => setCouponInput(e.target.value)}
                placeholder="Discount code (e.g. ZENITH10)"
                className="flex-1 min-w-0 h-9 px-3 text-xs text-slate-900 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-[#1E73BE] placeholder:text-slate-400"
              />
              <Button
                type="submit"
                variant="outline"
                size="sm"
                className="h-9 px-3 text-xs font-semibold shrink-0"
              >
                Apply
              </Button>
            </form>

            {/* Calculations */}
            <div className="space-y-1.5 text-sm w-full">
              <div className="flex justify-between text-slate-500 text-xs">
                <span>Subtotal</span>
                <span className="font-semibold text-slate-700">{formatNaira(cartSubtotal)}</span>
              </div>
              {appliedCoupon && discountAmount > 0 && (
                <div className="flex justify-between items-center text-emerald-600 text-xs font-semibold">
                  <span className="flex items-center gap-1.5">
                    Discount ({appliedCoupon})
                    <button
                      type="button"
                      onClick={removeCoupon}
                      className="text-slate-400 hover:text-rose-500"
                      title="Remove coupon"
                    >
                      <X className="size-3" />
                    </button>
                  </span>
                  <span>-{formatNaira(discountAmount)}</span>
                </div>
              )}
              <div className="flex justify-between text-slate-500 text-xs">
                <span>Estimated Delivery</span>
                <span className="font-semibold text-slate-700">Calculated at checkout</span>
              </div>
              <Separator className="my-2" />
              <div className="flex justify-between text-base font-extrabold text-slate-900">
                <span>Total</span>
                <span className="text-[#1E73BE]">{formatNaira(finalTotal)}</span>
              </div>
            </div>

            {/* Checkout Button */}
            <Button
              type="button"
              onClick={handleCheckout}
              className="w-full h-12 rounded-full bg-[#1E73BE] hover:bg-[#185ea0] text-white font-bold text-sm shadow-md transition-all flex items-center justify-center gap-2"
            >
              <span>Proceed to Checkout</span>
              <ArrowRight className="size-4" />
            </Button>

            <div className="flex items-center justify-center gap-1.5 text-[11px] text-slate-400 text-center">
              <ShieldCheck className="size-3.5 text-emerald-600 shrink-0" />
              <span>100% Secure Checkout with Paystack &amp; Card Encryption</span>
            </div>
          </div>
        )}
      </SheetContent>
    </Sheet>
  );
}
