"use client";

import React from "react";
import Link from "next/link";
import { useSession, signOut } from "@/lib/auth-client";
import { useStore } from "@/context/store-context";
import { User, Package, Heart, LogOut, ShieldCheck, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function AccountPage() {
  const { data: session } = useSession();
  const { setIsAuthModalOpen, wishlist } = useStore();

  if (!session) {
    return (
      <div className="container mx-auto px-4 py-16 text-center max-w-md space-y-4">
        <div className="size-16 rounded-full bg-slate-100 flex items-center justify-center mx-auto text-slate-400">
          <User className="size-8" />
        </div>
        <h1 className="text-2xl font-black text-slate-900">Sign in to your Account</h1>
        <p className="text-xs text-slate-500">
          Access your purchase history, saved wishlist products, and delivery addresses.
        </p>
        <Button
          onClick={() => setIsAuthModalOpen(true)}
          className="w-full h-11 rounded-full bg-[#003d29] hover:bg-[#024d35] text-white font-bold"
        >
          Sign In / Register with Better Auth
        </Button>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-12 max-w-4xl space-y-8">
      <div className="flex items-center justify-between pb-6 border-b border-slate-200">
        <div>
          <h1 className="text-3xl font-black text-slate-900 tracking-tight">
            Customer Dashboard
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Welcome back, <strong>{session.user.name}</strong> ({session.user.email})
          </p>
        </div>
        <Button
          variant="outline"
          size="sm"
          onClick={() => signOut()}
          className="rounded-full text-xs text-rose-600 hover:text-rose-700 hover:bg-rose-50"
        >
          <LogOut className="size-3.5 mr-1" />
          Sign Out
        </Button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <Link
          href="/account/orders"
          className="p-6 rounded-2xl bg-white border border-slate-200 hover:border-[#003d29] hover:shadow-md transition-all space-y-2 block"
        >
          <Package className="size-6 text-[#003d29]" />
          <h3 className="text-base font-bold text-slate-900">My Orders</h3>
          <p className="text-xs text-slate-500">View recent transactions and active courier tracking</p>
        </Link>

        <Link
          href="/account/wishlist"
          className="p-6 rounded-2xl bg-white border border-slate-200 hover:border-[#003d29] hover:shadow-md transition-all space-y-2 block"
        >
          <Heart className="size-6 text-rose-500" />
          <h3 className="text-base font-bold text-slate-900">Saved Wishlist ({wishlist.length})</h3>
          <p className="text-xs text-slate-500">Products you have saved for upcoming planting or treatment cycles</p>
        </Link>

        <Link
          href="/admin"
          className="p-6 rounded-2xl bg-emerald-50/50 border border-emerald-200 hover:border-emerald-600 hover:shadow-md transition-all space-y-2 block"
        >
          <ShieldCheck className="size-6 text-emerald-800" />
          <h3 className="text-base font-bold text-emerald-900">Admin Operations</h3>
          <p className="text-xs text-emerald-700">Access store fulfillment and product catalog management</p>
        </Link>
      </div>
    </div>
  );
}
