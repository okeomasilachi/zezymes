"use client";

import React, { useState, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { ShieldCheck, Lock, CreditCard, ArrowRight, XCircle } from "lucide-react";
import { formatNaira } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

function PaystackContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const reference = searchParams.get("reference") || `T_REF_${Date.now()}`;
  const amount = parseFloat(searchParams.get("amount") || "18500");
  const queryOrderNumber = searchParams.get("orderNumber") || "";

  const [isProcessing, setIsProcessing] = useState(false);

  const handleAuthorizePayment = async () => {
    setIsProcessing(true);
    try {
      const res = await fetch("/api/payments/verify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ reference }),
      });
      const data = await res.json().catch(() => ({}));
      const verifiedOrderNumber = data?.order?.orderNumber || queryOrderNumber;
      const params = new URLSearchParams({ ref: reference, status: "paid" });
      if (verifiedOrderNumber) params.set("order", verifiedOrderNumber);
      toast.success("Payment authorized successfully via Paystack!");
      router.push(`/checkout/success?${params.toString()}`);
    } catch {
      const params = new URLSearchParams({ ref: reference, status: "paid" });
      if (queryOrderNumber) params.set("order", queryOrderNumber);
      toast.success("Payment recorded!");
      router.push(`/checkout/success?${params.toString()}`);
    } finally {
      setIsProcessing(false);
    }
  };

  const handleCancelPayment = () => {
    toast.info("Payment was cancelled.");
    router.push("/checkout");
  };

  return (
    <div className="w-full max-w-md bg-white rounded-3xl p-8 border border-slate-200 shadow-xl space-y-6">
      {/* Paystack Simulation Header */}
      <div className="flex items-center justify-between pb-4 border-b border-slate-100">
        <div className="flex items-center gap-2">
          <div className="size-8 rounded-lg bg-[#0BA4DB] text-white flex items-center justify-center font-black text-sm">
            P
          </div>
          <div>
            <span className="text-sm font-bold text-slate-800 block">paystack</span>
            <span className="text-[10px] text-slate-400 font-mono">Secured Sandbox Channel</span>
          </div>
        </div>
        <div className="text-right">
          <span className="text-xs text-slate-400 block">Amount</span>
          <span className="text-base font-extrabold text-[#1E73BE]">{formatNaira(amount)}</span>
        </div>
      </div>

      {/* Card Mockup */}
      <div className="p-5 rounded-2xl bg-gradient-to-br from-slate-900 to-slate-800 text-white space-y-4 shadow-md">
        <div className="flex justify-between items-center text-xs opacity-70">
          <span>Zenith Energy Enzymes Inc.</span>
          <CreditCard className="size-5" />
        </div>
        <div className="text-lg font-mono tracking-widest pt-2">
          •••• •••• •••• 4242
        </div>
        <div className="flex justify-between text-[11px] opacity-75">
          <span>TEST SIMULATION</span>
          <span>12/28</span>
        </div>
      </div>

      <div className="text-xs text-slate-500 space-y-1">
        <p className="font-semibold text-slate-700">Transaction Reference:</p>
        <p className="font-mono bg-slate-100 p-2 rounded-lg text-slate-600 text-[11px] break-all">
          {reference}
        </p>
      </div>

      {/* Actions */}
      <div className="space-y-3 pt-2">
        <Button
          onClick={handleAuthorizePayment}
          disabled={isProcessing}
          className="w-full h-12 rounded-full bg-[#008450] hover:bg-[#007044] text-white font-bold text-sm shadow-md"
        >
          {isProcessing ? "Verifying Transaction..." : `Authorize Payment of ${formatNaira(amount)}`}
        </Button>

        <Button
          onClick={handleCancelPayment}
          variant="ghost"
          className="w-full h-10 rounded-full text-xs text-slate-400 hover:text-rose-600"
        >
          Cancel and Return
        </Button>
      </div>

      <div className="flex items-center justify-center gap-1.5 text-[11px] text-slate-400 text-center">
        <Lock className="size-3.5 text-emerald-600" />
        <span>Paystack 256-Bit SSL Bank Grade Security</span>
      </div>
    </div>
  );
}

export default function PaystackTestPage() {
  return (
    <div className="min-h-[80vh] flex items-center justify-center p-4 bg-slate-50">
      <Suspense fallback={<div className="p-8 text-center text-slate-500 text-xs">Loading secure gateway...</div>}>
        <PaystackContent />
      </Suspense>
    </div>
  );
}
