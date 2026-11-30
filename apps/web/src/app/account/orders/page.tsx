import React from "react";
import Link from "next/link";
import { prisma } from "@zenith/database";
import { getSessionUser } from "@/lib/security";
import { Package } from "lucide-react";
import { formatNaira } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export const dynamic = "force-dynamic";

export default async function CustomerOrdersPage() {
  const user = await getSessionUser();

  if (!user) {
    return (
      <div className="container mx-auto px-4 py-16 text-center max-w-md space-y-4">
        <Package className="size-12 text-slate-300 mx-auto" />
        <h1 className="text-2xl font-black text-slate-900">Sign in to view orders</h1>
        <p className="text-xs text-slate-500">
          Sign in to see your personal order history and live delivery tracking.
        </p>
        <Button asChild className="rounded-full bg-[#1E73BE] hover:bg-[#185ea0]">
          <Link href="/account">Go to Sign In</Link>
        </Button>
      </div>
    );
  }

  const orders = await prisma.order.findMany({
    where: {
      OR: [{ userId: user.id }, { guestEmail: user.email }],
    },
    take: 25,
    orderBy: { createdAt: "desc" },
    include: { items: true },
  });

  return (
    <div className="container mx-auto px-4 py-12 max-w-4xl space-y-8">
      <div className="flex items-center justify-between pb-6 border-b border-slate-200">
        <div>
          <h1 className="text-3xl font-black text-slate-900 tracking-tight">
            Order History
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Review past orders, download invoices, and check shipment tracking.
          </p>
        </div>
        <Button asChild variant="outline" className="rounded-full text-xs">
          <Link href="/shop">Shop More</Link>
        </Button>
      </div>

      {orders.length === 0 ? (
        <div className="text-center py-16 bg-slate-50 rounded-2xl p-8 space-y-3">
          <Package className="size-12 text-slate-300 mx-auto" />
          <h2 className="text-lg font-bold text-slate-800">No orders found</h2>
          <p className="text-xs text-slate-400">You haven&apos;t placed any orders with this account yet.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {orders.map((o) => (
            <div
              key={o.id}
              className="p-6 rounded-2xl bg-white border border-slate-200 shadow-2xs space-y-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-100 text-xs">
                <div>
                  <span className="text-slate-400">Order Reference: </span>
                  <span className="font-mono font-bold text-slate-900">{o.orderNumber}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Badge variant="outline" className="text-[10px] font-bold text-slate-700">
                    Order: {o.status.replace(/_/g, " ")}
                  </Badge>
                  {o.paymentStatus !== o.status && (
                    <Badge className="text-[10px] bg-emerald-100 text-[#1E73BE] font-bold">
                      Payment: {o.paymentStatus}
                    </Badge>
                  )}
                </div>
              </div>

              <div className="space-y-2 text-xs">
                {o.items.map((item, i) => (
                  <div key={i} className="flex justify-between text-slate-700">
                    <span>
                      {item.productName} × {item.quantity}
                    </span>
                    <span className="font-bold text-slate-900">
                      {formatNaira(item.unitPrice * item.quantity)}
                    </span>
                  </div>
                ))}
              </div>

              <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
                <span className="text-slate-400">
                  Date: {new Date(o.createdAt).toLocaleDateString()}
                </span>
                <div className="flex items-center gap-4">
                  <span className="text-sm font-extrabold text-[#1E73BE]">
                    Total: {formatNaira(o.totalAmount)}
                  </span>
                  <Button asChild size="sm" variant="outline" className="rounded-full text-xs h-8">
                    <Link href={`/track-order?orderNumber=${o.orderNumber}`}>Track Shipment</Link>
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
