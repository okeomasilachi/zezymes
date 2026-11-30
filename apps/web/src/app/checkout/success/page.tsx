import React from "react";
import Link from "next/link";
import { prisma } from "@zenith/database";
import { CheckCircle2, Package, ArrowRight, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";

export const dynamic = "force-dynamic";

interface Props {
  searchParams: Promise<{
    order?: string;
    ref?: string;
    method?: string;
  }>;
}

export default async function OrderSuccessPage({ searchParams }: Props) {
  const { order, ref } = await searchParams;

  let resolvedOrderNumber = order || "";
  let resolvedStatus = "Processing";

  if (!resolvedOrderNumber && ref) {
    try {
      const payment = await prisma.payment.findUnique({
        where: { reference: ref },
        include: { order: true },
      });
      if (payment?.order) {
        resolvedOrderNumber = payment.order.orderNumber;
        resolvedStatus = payment.order.status;
      }
    } catch {
      // Fallback to extracting ZE-XXXXXXXX from reference format T_ZE-XXXXXXXX_timestamp
      const match = ref.match(/ZE-[A-Za-z0-9]+/);
      if (match) resolvedOrderNumber = match[0];
    }
  } else if (resolvedOrderNumber) {
    try {
      const dbOrder = await prisma.order.findUnique({
        where: { orderNumber: resolvedOrderNumber },
      });
      if (dbOrder) {
        resolvedStatus = dbOrder.status;
      }
    } catch {
      // keep defaults
    }
  }

  const orderNumber = resolvedOrderNumber || "Pending Confirmation";

  return (
    <div className="container mx-auto px-4 py-16 max-w-xl text-center">
      <div className="size-20 rounded-full bg-emerald-50 text-[#1E73BE] flex items-center justify-center mx-auto mb-6 shadow-sm border border-emerald-100">
        <CheckCircle2 className="size-12 text-[#008450]" />
      </div>

      <h1 className="text-3xl font-black text-slate-900 tracking-tight">
        Order Received Successfully!
      </h1>
      <p className="text-sm text-slate-500 mt-2">
        Thank you for choosing Zenith Energy Enzymes. Your order has been registered in our fulfillment system.
      </p>

      {/* Order Reference Box */}
      <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6 my-8 text-left space-y-3">
        <div className="flex items-center justify-between pb-3 border-b border-slate-200 text-xs">
          <span className="text-slate-500">Order Number</span>
          <span className="font-mono font-bold text-slate-900">{orderNumber}</span>
        </div>
        {ref && (
          <div className="flex items-center justify-between pb-3 border-b border-slate-200 text-xs">
            <span className="text-slate-500">Payment Reference</span>
            <span className="font-mono text-slate-700">{ref}</span>
          </div>
        )}
        <div className="flex items-center justify-between text-xs">
          <span className="text-slate-500">Status</span>
          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-100 text-[#1E73BE] font-bold">
            {resolvedStatus}
          </span>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
        <Button
          asChild
          className="w-full sm:w-auto h-11 rounded-full bg-[#1E73BE] hover:bg-[#185ea0] text-white font-bold text-xs"
        >
          <Link href={`/track-order?orderNumber=${orderNumber}`} className="flex items-center gap-2">
            <Package className="size-4" />
            <span>Track Order</span>
          </Link>
        </Button>

        <Button
          asChild
          variant="outline"
          className="w-full sm:w-auto h-11 rounded-full border-slate-300 font-bold text-xs"
        >
          <Link href="/shop" className="flex items-center gap-2">
            <span>Continue Shopping</span>
            <ArrowRight className="size-3.5" />
          </Link>
        </Button>
      </div>

      <div className="pt-10 text-xs text-slate-400">
        <p>Questions regarding your shipment?</p>
        <p className="flex items-center justify-center gap-1.5 mt-1 font-semibold text-slate-600">
          <Phone className="size-3 text-emerald-600" />
          <span>Call Support: +234 803 349 2090</span>
        </p>
      </div>
    </div>
  );
}
