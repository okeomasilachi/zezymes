"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Sparkles,
  CheckCircle2,
  Phone,
  ShieldCheck,
  TrendingUp,
  Sprout,
  Palmtree,
} from "lucide-react";
import { Button } from "@/components/ui/button";

export function PromoHero() {
  return (
    <section className="container mx-auto px-4 pt-6 pb-6 space-y-6">
      {/* 1. Main Flagship Hero: AG ZYME Home Gardening Kit & Agriculture Powered by Nature */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#FBF0E4] via-[#F6E7D5] to-[#EFE0CB] border border-amber-200/60 p-8 sm:p-12 lg:p-14 flex flex-col lg:flex-row items-center justify-between gap-8 min-h-[440px] shadow-sm">
        {/* Left Copy */}
        <div className="max-w-xl z-10 space-y-4 text-center lg:text-left">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-800/10 text-[#003d29] text-xs font-bold uppercase tracking-wider">
            <Sparkles className="size-3.5 text-emerald-700" />
            <span>ZèE ENZYMES · Agriculture Powered by Nature</span>
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black text-slate-900 tracking-tight leading-[1.1]">
            Grow Your Own Food. <span className="text-[#003d29]">Eat Fresh.</span> Live Healthy.
          </h1>

          <p className="text-sm sm:text-base text-slate-700 font-medium leading-relaxed max-w-lg">
            Introducing the <strong>AG ZYME HOME GARDENING KIT</strong> — your perfect companion for establishing a productive home garden. You don't need large farmland to grow fresh food. Transform your backyard, balcony or compound into a flourishing vegetable garden!
          </p>

          {/* Quick Features List */}
          <div className="grid grid-cols-2 gap-2 text-xs font-semibold text-slate-800 text-left pt-1">
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="size-4 text-emerald-700 shrink-0" />
              <span>100ml AG Zyme Organic Liquid</span>
            </span>
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="size-4 text-emerald-700 shrink-0" />
              <span>5 Vegetable Seed Varieties</span>
            </span>
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="size-4 text-emerald-700 shrink-0" />
              <span>Reduces Food Spending</span>
            </span>
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="size-4 text-emerald-700 shrink-0" />
              <span>Complete Kit: Only ₦12,000</span>
            </span>
          </div>

          <div className="pt-3 flex flex-wrap items-center justify-center lg:justify-start gap-3">
            <Button
              asChild
              className="h-12 px-8 rounded-full bg-[#003d29] hover:bg-[#024d35] text-white font-bold text-sm sm:text-base shadow-md hover:shadow-lg transition-all"
            >
              <Link href="/products/ag-zyme-home-gardening-kit" className="flex items-center gap-2">
                <span>Order Kit (₦12,000)</span>
                <ArrowRight className="size-4" />
              </Link>
            </Button>

            <Button
              asChild
              variant="outline"
              className="h-12 px-6 rounded-full border-slate-300 bg-white/80 hover:bg-white font-bold text-slate-800 text-sm"
            >
              <a href="https://wa.me/2348033492090?text=Hello%20ZE%20Enzymes,%20I%20want%20to%20order%20the%20AG%20Zyme%20Home%20Gardening%20Kit" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2">
                <Phone className="size-4 text-emerald-700" />
                <span>Call / WhatsApp 0803 349 2090</span>
              </a>
            </Button>
          </div>
        </div>

        {/* Right Product Visual */}
        <div className="relative w-full lg:w-1/2 flex items-center justify-center lg:justify-end">
          <div className="relative w-80 h-96 sm:w-96 sm:h-[420px] rounded-2xl overflow-hidden shadow-2xl border-4 border-white/80 bg-white group">
            <Image
              src="/images/products/prod-detail-price-2.jpeg"
              alt="AG Zyme Organic Home Gardening Kit"
              fill
              priority
              className="object-contain p-2 transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute top-4 right-4 bg-[#003d29] text-white text-xs font-black px-3 py-1.5 rounded-full shadow-md">
              ONLY ₦12,000
            </div>
            <div className="absolute bottom-3 left-3 right-3 bg-white/95 backdrop-blur-md rounded-xl p-2.5 text-center text-xs font-bold text-slate-800 border border-slate-100">
              Complete Kit: AG Zyme + Tomato, Pepper, Cucumber, Okra & Corn Seeds
            </div>
          </div>
        </div>
      </div>

      {/* 2. Secondary Showcase Banner: Coconut Wealth Kit Revolution & Video Showcase */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Left Column: Coconut Wealth Kit Spotlight */}
        <div className="lg:col-span-7 rounded-3xl bg-gradient-to-r from-[#003d29] to-[#044e36] text-white p-8 sm:p-10 flex flex-col justify-between shadow-md">
          <div className="space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 text-xs font-bold uppercase tracking-wider">
              <TrendingUp className="size-3.5" />
              <span>Build Generational Wealth · Est. 2003</span>
            </div>

            <h2 className="text-2xl sm:text-4xl font-black tracking-tight leading-tight">
              Create a Lifetime of Wealth with the <span className="text-amber-300">Coconut Wealth Kit!</span>
            </h2>

            <p className="text-xs sm:text-sm text-emerald-100/90 leading-relaxed">
              <strong>Plant Today. Harvest Wealth Tomorrow. Build a Legacy for Generations.</strong> Imagine transforming your compound, backyard, or unused land into a sustainable source of income for decades to come.
            </p>

            <div className="bg-white/10 rounded-2xl p-4 border border-white/15 space-y-2 text-xs">
              <div className="font-bold text-emerald-200 uppercase tracking-wider text-[11px]">
                What is inside the Coconut Wealth Kit?
              </div>
              <p className="text-white/95">
                🌴 <strong>4 enzyme-treated hybrid dwarf coconut seedlings</strong> selected for early fruiting & high productivity.
              </p>
              <p className="text-white/95">
                🌱 <strong>1 pack of EVERGREEN ZYME Organic Liquid Fertilizer</strong> — only 1 pack is all you need from planting until harvest!
              </p>
            </div>
          </div>

          <div className="pt-6 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 mt-4">
            <div>
              <div className="text-[11px] uppercase tracking-wider text-emerald-300 font-bold">Complete Package Price</div>
              <div className="text-2xl font-black text-white">₦60,000 <span className="text-xs font-normal text-emerald-200">(4 Seedlings + Evergreen Zyme)</span></div>
            </div>

            <div className="flex items-center gap-2">
              <Button
                asChild
                className="h-10 px-5 rounded-full bg-amber-400 hover:bg-amber-300 text-slate-950 font-black text-xs shadow-md"
              >
                <Link href="/products/coconut-wealth-kit">
                  <span>Explore Kit Details</span>
                  <ArrowRight className="size-3.5 ml-1" />
                </Link>
              </Button>
              <Button
                asChild
                variant="outline"
                className="h-10 px-4 rounded-full border-white/30 bg-white/10 hover:bg-white/20 text-white font-bold text-xs"
              >
                <Link href="/contact?subject=commercial-coconut">
                  <span>Large-Scale Commercial</span>
                </Link>
              </Button>
            </div>
          </div>
        </div>

        {/* Right Column: Authentic Field Video Demonstration */}
        <div className="lg:col-span-5 rounded-3xl overflow-hidden bg-slate-900 border border-slate-200 shadow-md flex flex-col justify-between">
          <div className="relative w-full aspect-video bg-black flex items-center justify-center">
            <video
              controls
              playsInline
              preload="metadata"
              poster="/images/products/prod-detail-price-1.jpeg"
              className="w-full h-full object-cover"
            >
              <source src="/videos/zezymes-agro.mp4" type="video/mp4" />
              Your browser does not support the video tag.
            </video>
          </div>
          <div className="p-4 bg-slate-900 text-white space-y-1">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-emerald-400 uppercase tracking-wider">
                Field Demonstration & Farmer Testimonial
              </span>
              <span className="text-[11px] font-mono text-slate-400">ZE Enzymes</span>
            </div>
            <p className="text-xs text-slate-300 line-clamp-2">
              Watch real results of ZèE agricultural bio-enzymes on crop productivity, root vigor, and bumper harvests across Nigerian farmlands.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
