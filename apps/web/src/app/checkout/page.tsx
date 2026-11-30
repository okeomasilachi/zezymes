"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ShieldCheck,
  CreditCard,
  Truck,
  Wallet,
  Lock,
  ArrowLeft,
  X,
} from "lucide-react";
import { useStore } from "@/context/store-context";
import { useSession } from "@/lib/auth-client";
import { formatNaira } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Separator } from "@/components/ui/separator";
import { toast } from "sonner";

export default function CheckoutPage() {
  const router = useRouter();
  const {
    cart,
    cartSubtotal,
    clearCart,
    appliedCoupon,
    discountAmount,
    applyCoupon,
    removeCoupon,
  } = useStore();
  const { data: session } = useSession();

  // Delivery Fields
  const [fullName, setFullName] = useState(session?.user?.name || "");
  const [email, setEmail] = useState(session?.user?.email || "");
  const [phone, setPhone] = useState("");
  const [street, setStreet] = useState("");
  const [city, setCity] = useState("Abuja");
  const [state, setState] = useState("FCT Abuja");
  const [postalCode, setPostalCode] = useState("");

  useEffect(() => {
    if (session?.user) {
      setFullName((prev) => prev || session.user.name || "");
      setEmail((prev) => prev || session.user.email || "");
    }
  }, [session?.user]);

  // Payment Options
  const [paymentMethod, setPaymentMethod] = useState("card");
  const [deliveryMethod] = useState("STANDARD");
  const [couponInput, setCouponInput] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);

  // Delivery fee calculation
  const isAbuja = state.toLowerCase().includes("abuja") || state.toLowerCase().includes("fct");
  let deliveryFee = 3500;
  if (isAbuja) {
    deliveryFee = cartSubtotal >= 30000 ? 0 : 2000;
  } else if (deliveryMethod === "EXPRESS") {
    deliveryFee = 6500;
  } else if (cartSubtotal >= 50000) {
    deliveryFee = 0;
  }

  const finalTotal = Math.max(0, cartSubtotal - discountAmount + deliveryFee);

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    if (!couponInput.trim()) return;
    if (applyCoupon(couponInput)) {
      setCouponInput("");
    }
  };

  const handlePlaceOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    if (cart.length === 0) {
      toast.error("Your cart is empty.");
      return;
    }

    if (!fullName || !email || !phone || !street || !state) {
      toast.error("Please fill in all required delivery details.");
      return;
    }

    setIsProcessing(true);

    try {
      // 1. Create order on backend
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          userId: session?.user?.id,
          customerName: fullName,
          customerEmail: email,
          customerPhone: phone,
          deliveryMethod,
          shippingAddress: {
            fullName,
            phone,
            street,
            city,
            state,
            postalCode,
          },
          items: cart.map((item) => ({
            productId: item.productId,
            variantId: item.variantId,
            quantity: item.quantity,
          })),
          couponCode: appliedCoupon || undefined,
        }),
      });

      const orderData = await res.json();
      if (!res.ok || !orderData?.id) {
        toast.error(orderData?.error || "Could not create order. Please try again.");
        return;
      }

      const orderId = orderData.id;
      const orderNumber = orderData.orderNumber;

      if (paymentMethod === "card") {
        // Initialize Paystack payment
        const payRes = await fetch("/api/payments/initialize", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            orderId,
            email,
          }),
        });
        const payData = await payRes.json();

        // Clear cart
        clearCart();

        if (payData.authorizationUrl) {
          router.push(payData.authorizationUrl);
        } else {
          router.push(
            `/checkout/success?ref=${encodeURIComponent(payData.reference || "TEST")}&order=${encodeURIComponent(orderNumber)}`
          );
        }
      } else {
        // Cash on Delivery / Transfer
        clearCart();
        router.push(`/checkout/success?order=${encodeURIComponent(orderNumber)}&method=${paymentMethod}`);
      }
    } catch {
      toast.error("Network error while placing order. Please try again.");
    } finally {
      setIsProcessing(false);
    }
  };

  if (cart.length === 0) {
    return (
      <div className="container mx-auto px-4 py-20 text-center">
        <h2 className="text-2xl font-bold text-slate-800">Your cart is empty</h2>
        <p className="text-sm text-slate-500 mt-2">
          Add items to your cart before proceeding to checkout.
        </p>
        <Button asChild className="mt-6 rounded-full bg-[#1E73BE] hover:bg-[#185ea0] text-white">
          <Link href="/shop">Return to Shop</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Back button */}
      <Link
        href="/shop"
        className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-slate-900 mb-6"
      >
        <ArrowLeft className="size-3.5" />
        <span>Continue Shopping</span>
      </Link>

      <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight mb-8">
        Review Item And Shipping
      </h1>

      <form onSubmit={handlePlaceOrder} className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        {/* Left Column: Delivery & Payment Details matching Reference B */}
        <div className="lg:col-span-7 space-y-8">
          {/* 1. Delivery Information */}
          <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs space-y-5">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
                <Truck className="size-4 text-[#1E73BE]" />
                1. Delivery Information
              </h2>
              <span className="text-xs text-slate-400">Step 1 of 2</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <Label htmlFor="checkout-name" className="text-xs font-bold text-slate-700">
                  Full Name *
                </Label>
                <Input
                  id="checkout-name"
                  required
                  placeholder="Wilson Eromosele"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="rounded-lg text-sm"
                />
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="checkout-phone" className="text-xs font-bold text-slate-700">
                  Mobile Number *
                </Label>
                <Input
                  id="checkout-phone"
                  required
                  type="tel"
                  placeholder="+234 803 000 0000"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="rounded-lg text-sm"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="checkout-email" className="text-xs font-bold text-slate-700">
                Email Address for Order Confirmation *
              </Label>
              <Input
                id="checkout-email"
                required
                type="email"
                placeholder="name@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="rounded-lg text-sm"
              />
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="checkout-street" className="text-xs font-bold text-slate-700">
                Street Address *
              </Label>
              <Input
                id="checkout-street"
                required
                placeholder="Plot 45, Agro Way / Farm Gate"
                value={street}
                onChange={(e) => setStreet(e.target.value)}
                className="rounded-lg text-sm"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="space-y-1.5">
                <Label htmlFor="checkout-city" className="text-xs font-bold text-slate-700">
                  City / Town *
                </Label>
                <Input
                  id="checkout-city"
                  required
                  placeholder="Karu / Garki"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="rounded-lg text-sm"
                />
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="checkout-state" className="text-xs font-bold text-slate-700">
                  Nigerian State *
                </Label>
                <Input
                  id="checkout-state"
                  required
                  placeholder="FCT Abuja / Lagos"
                  value={state}
                  onChange={(e) => setState(e.target.value)}
                  className="rounded-lg text-sm"
                />
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="checkout-postal" className="text-xs font-bold text-slate-700">
                  Postal Code
                </Label>
                <Input
                  id="checkout-postal"
                  placeholder="900001"
                  value={postalCode}
                  onChange={(e) => setPostalCode(e.target.value)}
                  className="rounded-lg text-sm"
                />
              </div>
            </div>
          </div>

          {/* 2. Payment Details matching Reference B */}
          <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs space-y-5">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
                <CreditCard className="size-4 text-[#1E73BE]" />
                2. Payment Details
              </h2>
              <span className="text-xs text-slate-400">Step 2 of 2</span>
            </div>

            <RadioGroup
              value={paymentMethod}
              onValueChange={setPaymentMethod}
              className="space-y-3"
            >
              <div className="flex items-center justify-between p-4 rounded-xl border border-slate-200 hover:border-[#1E73BE] cursor-pointer transition-colors">
                <div className="flex items-center gap-3">
                  <RadioGroupItem value="card" id="pay-card" />
                  <Label htmlFor="pay-card" className="cursor-pointer font-bold text-sm text-slate-800">
                    Credit / Debit Card (Paystack Instant Verification)
                  </Label>
                </div>
                <div className="flex items-center gap-1.5 text-xs text-slate-400 font-semibold">
                  <span>Visa</span> · <span>Mastercard</span> · <span>Verve</span>
                </div>
              </div>

              <div className="flex items-center justify-between p-4 rounded-xl border border-slate-200 hover:border-[#1E73BE] cursor-pointer transition-colors">
                <div className="flex items-center gap-3">
                  <RadioGroupItem value="cod" id="pay-cod" />
                  <Label htmlFor="pay-cod" className="cursor-pointer font-bold text-sm text-slate-800">
                    Cash on Delivery (Available in Abuja & Selected Hubs)
                  </Label>
                </div>
                <Truck className="size-4 text-slate-400" />
              </div>

              <div className="flex items-center justify-between p-4 rounded-xl border border-slate-200 hover:border-[#1E73BE] cursor-pointer transition-colors">
                <div className="flex items-center gap-3">
                  <RadioGroupItem value="wallet" id="pay-wallet" />
                  <Label htmlFor="pay-wallet" className="cursor-pointer font-bold text-sm text-slate-800">
                    Zenith Distributor Account / Bank Transfer
                  </Label>
                </div>
                <Wallet className="size-4 text-slate-400" />
              </div>
            </RadioGroup>

            {paymentMethod === "card" && (
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-600 space-y-1">
                <div className="flex items-center gap-1.5 font-bold text-slate-800">
                  <Lock className="size-3.5 text-emerald-600" />
                  <span>256-Bit SSL Encrypted Payment</span>
                </div>
                <p>
                  Clicking &apos;Confirm & Pay Now&apos; securely connects you to the Paystack payment portal to complete card verification.
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Right Column: Order Summary matching Reference B */}
        <div className="lg:col-span-5 bg-white rounded-2xl p-6 border border-slate-200 shadow-sm space-y-6">
          <h2 className="text-lg font-bold text-slate-900 pb-3 border-b border-slate-100">
            Order Summary
          </h2>

          {/* Purchased Items List */}
          <div className="space-y-3 max-h-72 overflow-y-auto pr-1">
            {cart.map((item) => (
              <div key={item.id} className="flex items-center gap-3 text-xs">
                <div className="relative size-12 rounded-lg bg-slate-50 border border-slate-100 overflow-hidden shrink-0">
                  <Image src={item.image} alt={item.name} fill className="object-cover" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-bold text-slate-900 truncate">{item.name}</p>
                  <p className="text-slate-400">Qty: {item.quantity}</p>
                </div>
                <span className="font-bold text-slate-800">
                  {formatNaira(item.price * item.quantity)}
                </span>
              </div>
            ))}
          </div>

          <Separator className="bg-slate-100" />

          {/* Coupon Code Input */}
          <div className="flex gap-2">
            <Input
              placeholder="Promo code (ZENITH10)"
              value={couponInput}
              onChange={(e) => setCouponInput(e.target.value)}
              className="h-10 text-xs rounded-lg"
            />
            <Button
              type="button"
              onClick={handleApplyCoupon}
              variant="outline"
              className="h-10 text-xs px-4 font-bold"
            >
              Apply
            </Button>
          </div>

          {/* Totals Breakdown */}
          <div className="space-y-2 text-xs text-slate-600">
            <div className="flex justify-between">
              <span>Item Subtotal</span>
              <span className="font-semibold text-slate-900">{formatNaira(cartSubtotal)}</span>
            </div>
            {appliedCoupon && discountAmount > 0 && (
              <div className="flex justify-between items-center text-emerald-600 font-bold">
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
            <div className="flex justify-between">
              <span>Delivery Fee ({isAbuja ? "Abuja Zone" : "Standard"})</span>
              <span className="font-semibold text-slate-900">
                {deliveryFee === 0 ? "FREE" : formatNaira(deliveryFee)}
              </span>
            </div>
            <Separator className="my-2" />
            <div className="flex justify-between text-base font-extrabold text-slate-900">
              <span>Total Payment</span>
              <span className="text-[#1E73BE]">{formatNaira(finalTotal)}</span>
            </div>
          </div>

          {/* Pay Button */}
          <Button
            type="submit"
            disabled={isProcessing}
            className="w-full h-12 rounded-full bg-[#1E73BE] hover:bg-[#185ea0] text-white font-bold text-sm shadow-md transition-all"
          >
            {isProcessing ? "Processing Order..." : `Confirm & Pay ${formatNaira(finalTotal)}`}
          </Button>

          <div className="flex items-center justify-center gap-1.5 text-[11px] text-slate-400 text-center">
            <ShieldCheck className="size-4 text-emerald-600" />
            <span>Guaranteed Authentic Zenith Energy Enzymes Formulations</span>
          </div>
        </div>
      </form>
    </div>
  );
}
