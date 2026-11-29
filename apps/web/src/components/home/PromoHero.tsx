"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import {
  ArrowRight,
  CheckCircle2,
  Phone,
  ShieldCheck,
  TrendingUp,
  Zap,
  Activity,
  Play,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const HERO_STEPS = [
  {
    step: "1",
    label: "Formulate & Activate",
    tagline: "100% Organic bio-catalysis",
    metric: "10x microbial density",
  },
  {
    step: "2",
    label: "Field Application",
    tagline: "Rapid biological absorption",
    metric: "48h root assimilation",
  },
  {
    step: "3",
    label: "Crop Expansion",
    tagline: "Vigorous branching & blooms",
    metric: "+45% average yield",
  },
  {
    step: "4",
    label: "Soil Regeneration",
    tagline: "Restores degraded farmlands",
    metric: "Zero chemical toxicity",
  },
];

const TYPEWRITER_PHRASES = [
  "Grow Your Own Food.",
  "Regenerate Depleted Soils.",
  "Double Your Farm Harvests.",
  "Accelerate Organic Yields.",
];

export function PromoHero() {
  const [activeStep, setActiveStep] = useState(0);
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [currentText, setCurrentText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  // Stepper auto-advance loop (inspired by Delight Finance synchronized hero progress)
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveStep((prev) => (prev + 1) % HERO_STEPS.length);
    }, 4500);
    return () => clearInterval(timer);
  }, []);

  // Typewriter effect
  useEffect(() => {
    const fullText = TYPEWRITER_PHRASES[phraseIndex];
    let speed = isDeleting ? 35 : 70;

    if (!isDeleting && currentText === fullText) {
      speed = 2200; // Pause at full word
    } else if (isDeleting && currentText === "") {
      setIsDeleting(false);
      setPhraseIndex((prev) => (prev + 1) % TYPEWRITER_PHRASES.length);
      speed = 400;
    }

    const timeout = setTimeout(() => {
      if (!isDeleting) {
        if (currentText !== fullText) {
          setCurrentText(fullText.slice(0, currentText.length + 1));
        } else {
          setIsDeleting(true);
        }
      } else {
        setCurrentText(fullText.slice(0, currentText.length - 1));
      }
    }, speed);

    return () => clearTimeout(timeout);
  }, [currentText, isDeleting, phraseIndex]);

  return (
    <section className="relative overflow-hidden w-full pt-4 pb-8">
      {/* Background Ambience & Radial Glows */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-96 bg-gradient-to-b from-[#00E575]/10 via-emerald-900/5 to-transparent blur-3xl pointer-events-none -z-10" />

      <div className="container mx-auto px-4 space-y-8">
        {/* 1. Main Flagship Dark Hero: Editorial + Cinematic + Floating Live Cards */}
        <div className="relative overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-[#051A14] via-[#041F18] to-[#01140E] border border-emerald-500/20 p-6 sm:p-10 lg:p-14 shadow-2xl">
          {/* Subtle Grid texture overlay */}
          <div
            className="absolute inset-0 opacity-[0.03] pointer-events-none"
            style={{
              backgroundImage: `radial-gradient(circle at 1px 1px, #ffffff 1px, transparent 0)`,
              backgroundSize: "28px 28px",
            }}
          />

          {/* Glowing bio-ring accent */}
          <div className="absolute -top-24 -right-24 size-96 bg-[#00E575]/15 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* Left Content Column */}
            <div className="lg:col-span-7 space-y-6 text-left">
              {/* Live Badge */}
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-400/30 text-[#00E575] text-xs font-semibold backdrop-blur-md">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#00E575] opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-[#00E575]"></span>
                </span>
                <span>Bio-Catalytic Agriculture & High-Tech Enzymes</span>
              </div>

              {/* Dynamic Typewriter Title */}
              <div className="space-y-2 min-h-[140px] sm:min-h-[160px] flex flex-col justify-center">
                <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black text-white tracking-tight leading-[1.08]">
                  <span className="text-[#00E575] block drop-shadow-[0_0_20px_rgba(0,229,117,0.3)]">
                    {currentText}
                    <span className="animate-pulse text-white">|</span>
                  </span>
                  <span className="text-white/95">Eat Fresh. Live Healthy.</span>
                </h1>
              </div>

              <p className="text-sm sm:text-base text-emerald-100/80 font-normal leading-relaxed max-w-xl">
                Break free from high food costs and chemical fertilizers. With{" "}
                <strong className="text-white font-semibold">AG ZYME</strong>, convert your backyard, balcony, or commercial acreage into a thriving, high-yield organic harvest with biological precision.
              </p>

              {/* Delight-Inspired Synchronized Stepper */}
              <div className="space-y-3 pt-2">
                <div
                  className="grid grid-cols-2 sm:grid-cols-4 gap-2"
                  role="tablist"
                  aria-label="Enzyme Application Cycle"
                >
                  {HERO_STEPS.map((step, idx) => {
                    const isSelected = activeStep === idx;
                    return (
                      <button
                        key={step.step}
                        onClick={() => setActiveStep(idx)}
                        className={`text-left p-3 rounded-2xl transition-all duration-300 relative border ${
                          isSelected
                            ? "bg-white/10 border-[#00E575] shadow-[0_0_15px_-3px_rgba(0,229,117,0.3)]"
                            : "bg-white/[0.03] border-white/10 hover:border-white/20 text-white/60"
                        }`}
                        role="tab"
                        aria-selected={isSelected}
                        tabIndex={0}
                      >
                        <div className="flex items-center justify-between mb-1">
                          <span
                            className={`size-5 rounded-full flex items-center justify-center text-[10px] font-black ${
                              isSelected
                                ? "bg-[#00E575] text-[#051A14]"
                                : "bg-white/10 text-white/70"
                            }`}
                          >
                            {step.step}
                          </span>
                          {isSelected && (
                            <span className="text-[10px] text-[#00E575] font-bold uppercase tracking-wider animate-pulse">
                              Active
                            </span>
                          )}
                        </div>
                        <div className="text-xs font-bold text-white leading-tight">
                          {step.label}
                        </div>
                        <div className="text-[11px] text-emerald-300/80 mt-0.5 font-medium">
                          {step.metric}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="pt-2 flex flex-wrap items-center gap-3.5">
                <Button
                  asChild
                  className="h-12 px-8 rounded-full bg-[#00E575] hover:bg-[#05DF72] text-[#051A14] font-black text-sm sm:text-base shadow-glow-electric transition-all hover:scale-[1.02] active:scale-[0.98]"
                >
                  <Link href="/products/ag-zyme-home-gardening-kit" className="flex items-center gap-2">
                    <span>Order Home Kit (₦12,000)</span>
                    <ArrowRight className="size-4 stroke-[3]" />
                  </Link>
                </Button>

                <Button
                  asChild
                  variant="outline"
                  className="h-12 px-6 rounded-full border-white/20 bg-white/5 hover:bg-white/10 text-white font-bold text-sm backdrop-blur-md transition-all"
                >
                  <a
                    href="https://wa.me/2348033492090?text=Hello%20ZE%20Enzymes,%20I%20want%20to%20order%20the%20AG%20Zyme%20Home%20Gardening%20Kit"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2"
                  >
                    <Phone className="size-4 text-[#00E575]" />
                    <span>WhatsApp / Call Desk</span>
                  </a>
                </Button>
              </div>

              {/* Trust Micro-Row */}
              <div className="pt-3 flex flex-wrap items-center gap-6 text-xs text-emerald-200/70 border-t border-white/10">
                <span className="flex items-center gap-1.5">
                  <ShieldCheck className="size-4 text-[#00E575]" />
                  <span>100% Organic & Non-Toxic</span>
                </span>
                <span className="flex items-center gap-1.5">
                  <TrendingUp className="size-4 text-[#00E575]" />
                  <span>Proven +45% Crop Expansion</span>
                </span>
                <span className="flex items-center gap-1.5">
                  <Zap className="size-4 text-[#00E575]" />
                  <span>Nationwide Dispatch Across Nigeria</span>
                </span>
              </div>
            </div>

            {/* Right Product & Floating UI Visual (Cross-Seam 3D Perspective) */}
            <div className="lg:col-span-5 relative flex items-center justify-center">
              {/* Central Glowing Backing */}
              <div className="absolute inset-0 bg-[#00E575]/10 rounded-full blur-2xl transform scale-90" />

              {/* Main Product Showcase Card */}
              <div className="relative z-10 w-full max-w-sm rounded-3xl bg-white/[0.04] border border-white/15 backdrop-blur-xl p-5 shadow-3d-float space-y-4">
                {/* Header of the Live Card */}
                <div className="flex items-center justify-between border-b border-white/10 pb-3">
                  <div className="flex items-center gap-2">
                    <span className="size-2 rounded-full bg-[#00E575] animate-ping" />
                    <span className="text-xs font-bold text-white tracking-wide uppercase">
                      Flagship Formulation
                    </span>
                  </div>
                  <span className="px-2.5 py-0.5 rounded-full bg-[#00E575]/20 text-[#00E575] text-xs font-black">
                    ₦12,000
                  </span>
                </div>

                {/* Product Image Stage */}
                <div className="relative h-64 w-full rounded-2xl overflow-hidden bg-gradient-to-b from-white/[0.08] to-transparent p-4 flex items-center justify-center group">
                  <Image
                    src="/images/products/ag-zyme.jpeg"
                    alt="AG Zyme Organic Home Gardening Kit"
                    fill
                    priority
                    className="object-contain p-2 transition-transform duration-500 group-hover:scale-105 drop-shadow-[0_15px_25px_rgba(0,0,0,0.6)]"
                  />
                  <div className="absolute top-2 left-2 bg-[#051A14]/90 backdrop-blur-md border border-emerald-500/30 text-[#00E575] text-[10px] font-bold px-2 py-0.5 rounded-md">
                    Home Gardening Edition
                  </div>
                </div>

                {/* Live Metric Progress Bars (Delight Inspired) */}
                <div className="space-y-2.5 pt-1">
                  <div>
                    <div className="flex justify-between text-xs font-medium text-emerald-100/90 mb-1">
                      <span>Soil Biology Activation</span>
                      <span className="font-bold text-[#00E575]">98% Efficiency</span>
                    </div>
                    <div className="h-1.5 w-full bg-white/10 rounded-full overflow-hidden">
                      <div className="h-full bg-gradient-to-r from-emerald-500 to-[#00E575] rounded-full w-[98%]" />
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between text-xs font-medium text-emerald-100/90 mb-1">
                      <span>Chemical Reduction Index</span>
                      <span className="font-bold text-[#00E575]">100% Organic</span>
                    </div>
                    <div className="h-1.5 w-full bg-white/10 rounded-full overflow-hidden">
                      <div className="h-full bg-gradient-to-r from-emerald-500 to-[#00E575] rounded-full w-[100%]" />
                    </div>
                  </div>
                </div>

                {/* Included Seeds Pills */}
                <div className="p-3 rounded-2xl bg-white/[0.05] border border-white/10">
                  <div className="text-[11px] font-semibold text-emerald-200/90 uppercase tracking-wider mb-2">
                    5 Ready-to-Plant Hybrid Seeds Included:
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {["Pepper", "Tomato", "Cucumber", "Okra", "Sweet Corn"].map((seed) => (
                      <span
                        key={seed}
                        className="text-[11px] font-medium px-2 py-0.5 rounded-lg bg-emerald-500/15 text-emerald-200 border border-emerald-500/20"
                      >
                        🌱 {seed}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Floating Stat Badge */}
              <div className="absolute -bottom-5 -left-5 z-20 hidden sm:flex items-center gap-3 p-3.5 rounded-2xl bg-[#051A14]/95 border border-[#00E575]/40 shadow-2xl backdrop-blur-xl">
                <div className="size-10 rounded-xl bg-[#00E575]/20 flex items-center justify-center text-[#00E575]">
                  <Activity className="size-5" />
                </div>
                <div>
                  <div className="text-[10px] uppercase font-bold text-emerald-300/80">
                    Active Nigerian Farmers
                  </div>
                  <div className="text-base font-black text-white">
                    12,400+ <span className="text-[11px] font-normal text-emerald-400">Yielding</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 2. Secondary Spotlight: Coconut Wealth Kit & High-Impact Commercial Agro */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Left: Coconut Wealth Kit Hero Card */}
          <div className="lg:col-span-7 rounded-[2rem] bg-gradient-to-br from-[#06241B] via-[#031A13] to-[#01120D] text-white p-7 sm:p-9 border border-emerald-500/20 flex flex-col justify-between shadow-xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-[#00E575]/10 rounded-full blur-3xl pointer-events-none" />

            <div className="relative z-10 space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-400/15 border border-amber-400/30 text-amber-300 text-xs font-black uppercase tracking-wider">
                🌴 Multi-Generational Wealth
              </div>

              <h2 className="text-2xl sm:text-4xl font-black tracking-tight leading-tight">
                Create a Lifetime of Income with the{" "}
                <span className="text-[#00E575]">Coconut Wealth Kit</span>
              </h2>

              <p className="text-xs sm:text-sm text-emerald-100/85 leading-relaxed max-w-xl">
                <strong>Plant Today. Harvest for 60+ Years.</strong> Transform your backyard, unused acreage, or boundary line into high-earning hybrid dwarf coconut palms accelerated with Evergreen Zyme.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 text-xs">
                <div className="p-3.5 rounded-2xl bg-white/[0.04] border border-white/10 space-y-1">
                  <div className="font-bold text-[#00E575] flex items-center gap-1.5">
                    <CheckCircle2 className="size-4" />
                    <span>4 Hybrid Dwarf Seedlings</span>
                  </div>
                  <p className="text-white/70 text-[11px]">
                    Pre-treated with bio-enzymes for early fruiting in 2.5 - 3 years.
                  </p>
                </div>

                <div className="p-3.5 rounded-2xl bg-white/[0.04] border border-white/10 space-y-1">
                  <div className="font-bold text-[#00E575] flex items-center gap-1.5">
                    <CheckCircle2 className="size-4" />
                    <span>Evergreen Zyme Pack</span>
                  </div>
                  <p className="text-white/70 text-[11px]">
                    Only 1 pack needed from nursery to mature recurring harvests.
                  </p>
                </div>
              </div>
            </div>

            <div className="relative z-10 pt-6 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 mt-6">
              <div>
                <div className="text-[11px] uppercase tracking-wider text-emerald-300 font-bold">
                  Complete Package
                </div>
                <div className="text-2xl font-black text-white">
                  ₦38,500{" "}
                  <span className="text-xs font-normal text-emerald-200">
                    (4 Seedlings + Evergreen Zyme)
                  </span>
                </div>
              </div>

              <Button
                asChild
                className="h-11 px-6 rounded-full bg-[#00E575] hover:bg-[#05DF72] text-[#051A14] font-black text-xs shadow-glow-electric transition-all hover:scale-105"
              >
                <Link href="/products/coconut-wealth-kit" className="flex items-center gap-1.5">
                  <span>Explore Kit Details</span>
                  <ArrowRight className="size-3.5" />
                </Link>
              </Button>
            </div>
          </div>

          {/* Right: Commercial Agro-Video Showcase Card */}
          <div className="lg:col-span-5 rounded-[2rem] bg-gradient-to-br from-slate-900 to-[#051A14] p-5 sm:p-6 border border-emerald-500/20 text-white flex flex-col justify-between shadow-xl relative overflow-hidden">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-emerald-400 uppercase tracking-wider flex items-center gap-1.5">
                  <Play className="size-3.5 fill-current" /> Field Video Demonstration
                </span>
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-white/10 text-white/80">
                  HD 1080p
                </span>
              </div>

              <div className="relative w-full aspect-video rounded-2xl overflow-hidden bg-black/60 border border-white/10 group">
                <video
                  src="/videos/zezymes-agro.mp4"
                  controls
                  playsInline
                  preload="metadata"
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="space-y-1">
                <h3 className="font-bold text-sm text-white">
                  Field Proof: Agric Zyme 3X in Action
                </h3>
                <p className="text-xs text-white/70 leading-relaxed">
                  Watch practical field trials and hear commercial farmers explain how our biological enzymes accelerated corn, cassava, and vegetable yields without synthetic inputs.
                </p>
              </div>
            </div>

            <div className="pt-4 mt-2 border-t border-white/10 flex items-center justify-between">
              <span className="text-[11px] text-emerald-300 font-semibold">
                Available Nationwide across 36 states
              </span>
              <Link
                href="/shop?category=organic-liquid-fertilizer"
                className="text-xs font-bold text-[#00E575] hover:underline flex items-center gap-1"
              >
                Browse All Fertilizers →
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
