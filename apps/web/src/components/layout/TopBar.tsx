"use client";

import React from "react";
import Link from "next/link";
import { Phone, ChevronDown, MapPin } from "lucide-react";

export function TopBar() {
  return (
    <div className="bg-[#1E73BE] text-white text-xs py-2 px-4 border-b border-emerald-950/40">
      <div className="container mx-auto flex items-center justify-between">
        {/* Left: Contact Phone */}
        <div className="flex items-center gap-2">
          <Phone className="size-3.5 text-emerald-300" />
          <a
            href="tel:+2348033492090"
            className="hover:text-emerald-200 transition-colors tracking-wide font-medium"
          >
            +234 803 349 2090
          </a>
        </div>

        {/* Center: Promo Offer */}
        <div className="hidden md:flex items-center gap-2 font-medium">
          <span>Get Special Bulk & Seasonal Offers on Selected Bio-Enzymes</span>
          <span className="text-emerald-400 font-bold">|</span>
          <Link
            href="/shop"
            className="underline underline-offset-2 hover:text-emerald-200 transition-colors font-semibold"
          >
            Shop Now
          </Link>
        </div>

        {/* Right: Language & Location */}
        <div className="flex items-center gap-4 text-[11px] text-emerald-100">
          <div className="flex items-center gap-1 cursor-pointer hover:text-white">
            <span>Eng</span>
            <ChevronDown className="size-3 opacity-75" />
          </div>
          <div className="flex items-center gap-1 cursor-pointer hover:text-white">
            <MapPin className="size-3 text-emerald-300" />
            <span className="hidden sm:inline">Abuja, Nigeria</span>
            <ChevronDown className="size-3 opacity-75" />
          </div>
        </div>
      </div>
    </div>
  );
}
