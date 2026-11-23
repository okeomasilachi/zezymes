"use client";

import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ChevronLeft,
  ChevronRight,
  ArrowRight,
  Leaf,
  Fuel,
  HeartPulse,
  Sparkles,
  CheckCircle2,
  ChevronDown,
  ShieldCheck,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { PROGRAMS_DATA, ProgramItem } from "@/lib/programs-data";

function getProgramIcon(iconType: ProgramItem["iconType"]) {
  switch (iconType) {
    case "leaf":
      return Leaf;
    case "fuel":
      return Fuel;
    case "heart":
      return HeartPulse;
    case "sparkles":
      return Sparkles;
    default:
      return Leaf;
  }
}

export function ProgramHeroCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  const currentProgram = PROGRAMS_DATA[currentIndex];
  const IconComponent = getProgramIcon(currentProgram.iconType);

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % PROGRAMS_DATA.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + PROGRAMS_DATA.length) % PROGRAMS_DATA.length);
  };

  const goToSlide = (index: number) => {
    setCurrentIndex(index);
  };

  // Autoplay setup with pause on hover
  useEffect(() => {
    if (!isPaused) {
      timerRef.current = setInterval(() => {
        nextSlide();
      }, 7000);
    }
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [currentIndex, isPaused]);

  return (
    <section
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      className="relative w-full min-h-[calc(100dvh-104px)] lg:min-h-[calc(100vh-104px)] flex flex-col justify-between bg-gradient-to-b from-[#003d29] via-[#022c22] to-[#011c16] text-white overflow-hidden py-4 sm:py-6 px-4"
    >
      {/* Dynamic Ambient Background Glow based on current program */}
      <div
        className="absolute top-1/3 -right-32 w-96 h-96 rounded-full blur-3xl pointer-events-none transition-all duration-1000 opacity-60"
        style={{ backgroundColor: currentProgram.glowColor }}
      />
      <div
        className="absolute -bottom-20 -left-20 w-80 h-80 rounded-full blur-3xl pointer-events-none transition-all duration-1000 opacity-40"
        style={{ backgroundColor: currentProgram.glowColor }}
      />

      {/* Top Header Section inside Hero: Program Switcher Tabs */}
      <div className="container mx-auto relative z-10 pt-2">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-4 border-b border-white/10">
          <div className="flex items-center gap-2">
            <span className="flex h-2.5 w-2.5 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
            </span>
            <span className="text-[11px] font-bold tracking-widest uppercase text-emerald-300">
              Zenith Energy Strategic Programs
            </span>
          </div>

          {/* Quick Tabs to Switch Slide */}
          <div className="flex items-center gap-1 sm:gap-2 overflow-x-auto w-full sm:w-auto pb-1 sm:pb-0 scrollbar-none">
            {PROGRAMS_DATA.map((prog, index) => {
              const TabIcon = getProgramIcon(prog.iconType);
              const isActive = index === currentIndex;
              return (
                <button
                  key={prog.id}
                  onClick={() => goToSlide(index)}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all duration-300 ${
                    isActive
                      ? "bg-white text-[#003d29] shadow-md font-bold scale-105"
                      : "bg-white/10 text-white/80 hover:bg-white/20 hover:text-white"
                  }`}
                >
                  <TabIcon className="size-3.5" />
                  <span>{prog.shortName}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Center Carousel Main Content Area */}
      <div className="container mx-auto relative z-10 my-auto py-4 sm:py-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Column: Narrative, Badges, Metrics, and CTAs */}
          <div className="lg:col-span-6 space-y-4 sm:space-y-6">
            {/* Slide Index Badge */}
            <div className="flex items-center gap-3">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-white/10 text-emerald-300 border border-white/15 backdrop-blur-md">
                <IconComponent className="size-3.5" />
                <span>{currentProgram.badge}</span>
              </span>
              <span className="text-xs font-mono text-white/50 tracking-widest">
                0{currentIndex + 1} / 0{PROGRAMS_DATA.length}
              </span>
            </div>

            {/* Main Program Headline */}
            <div className="space-y-2">
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-white leading-tight">
                {currentProgram.name}
              </h1>
              <h2 className="text-sm sm:text-base font-semibold text-emerald-300/90 leading-snug">
                {currentProgram.headline}
              </h2>
            </div>

            {/* Program Narrative Description */}
            <p className="text-xs sm:text-sm text-slate-200/90 leading-relaxed max-w-xl">
              {currentProgram.description}
            </p>

            {/* Key Performance Metrics Bar */}
            <div className="grid grid-cols-3 gap-3 pt-1">
              {currentProgram.metrics.map((metric, i) => (
                <div
                  key={i}
                  className="bg-white/5 border border-white/10 rounded-xl p-2.5 backdrop-blur-sm"
                >
                  <div className="text-[10px] font-medium text-emerald-300 uppercase tracking-wider">
                    {metric.label}
                  </div>
                  <div className="text-xs sm:text-sm font-extrabold text-white mt-0.5 truncate">
                    {metric.value}
                  </div>
                </div>
              ))}
            </div>

            {/* Featured Products Quick Links */}
            <div className="space-y-1.5">
              <div className="text-[11px] font-bold text-slate-300 uppercase tracking-wider">
                Key Solutions In This Program:
              </div>
              <div className="flex flex-wrap gap-2">
                {currentProgram.featuredProducts.map((prod) => (
                  <Link
                    key={prod.slug}
                    href={`/products/${prod.slug}`}
                    className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-200 bg-white/10 hover:bg-white/20 px-2.5 py-1 rounded-lg border border-white/10 transition-colors"
                  >
                    <span>{prod.name}</span>
                    <ArrowRight className="size-2.5 opacity-70" />
                  </Link>
                ))}
              </div>
            </div>

            {/* Program CTA Buttons (Primary & Secondary) */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Button
                asChild
                size="lg"
                className="rounded-full bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-xs sm:text-sm h-11 px-7 shadow-lg shadow-emerald-500/20 transition-all hover:scale-105"
              >
                <Link href={currentProgram.primaryCtaLink} className="flex items-center gap-2">
                  <span>{currentProgram.primaryCtaText}</span>
                  <ArrowRight className="size-4" />
                </Link>
              </Button>

              <Button
                asChild
                variant="outline"
                size="lg"
                className="rounded-full bg-white/10 hover:bg-white/20 text-white border-white/20 font-bold text-xs sm:text-sm h-11 px-6 backdrop-blur-md transition-all hover:border-white/40"
              >
                <Link href={currentProgram.secondaryCtaLink}>
                  <span>{currentProgram.secondaryCtaText}</span>
                </Link>
              </Button>
            </div>
          </div>

          {/* Right Column: High-Resolution Graphic Artwork with Glow Frame */}
          <div className="lg:col-span-6 relative flex items-center justify-center">
            {/* Visual Graphic Card */}
            <div className="relative w-full aspect-[4/3] max-w-lg lg:max-w-none rounded-3xl overflow-hidden border border-white/15 bg-slate-900/40 shadow-2xl backdrop-blur-xl p-2 group">
              <div className="relative w-full h-full rounded-2xl overflow-hidden">
                <Image
                  src={currentProgram.graphic}
                  alt={currentProgram.name}
                  fill
                  priority
                  className="object-contain transition-transform duration-700 ease-out group-hover:scale-105"
                />
              </div>

              {/* Floating Bottom Card Banner */}
              <div className="absolute bottom-4 left-4 right-4 bg-slate-950/80 backdrop-blur-md rounded-xl p-3 border border-white/10 flex items-center justify-between text-xs">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="size-4 text-emerald-400 shrink-0" />
                  <span className="font-semibold text-white/90 truncate">
                    Commercial &amp; Enterprise Formulations
                  </span>
                </div>
                <Link
                  href={currentProgram.primaryCtaLink}
                  className="text-emerald-300 font-bold hover:text-white flex items-center gap-1 text-[11px] shrink-0"
                >
                  <span>Order Program</span>
                  <ArrowRight className="size-3" />
                </Link>
              </div>
            </div>

            {/* Slide Navigation Arrows on desktop */}
            <div className="absolute -left-4 top-1/2 -translate-y-1/2 hidden xl:flex">
              <button
                onClick={prevSlide}
                aria-label="Previous Program"
                className="size-11 rounded-full bg-white/10 hover:bg-white text-white hover:text-slate-900 border border-white/20 flex items-center justify-center transition-all backdrop-blur-md shadow-lg"
              >
                <ChevronLeft className="size-5" />
              </button>
            </div>
            <div className="absolute -right-4 top-1/2 -translate-y-1/2 hidden xl:flex">
              <button
                onClick={nextSlide}
                aria-label="Next Program"
                className="size-11 rounded-full bg-white/10 hover:bg-white text-white hover:text-slate-900 border border-white/20 flex items-center justify-center transition-all backdrop-blur-md shadow-lg"
              >
                <ChevronRight className="size-5" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Hero Bar: Progress, Indicators & Down-Arrow */}
      <div className="container mx-auto relative z-10 pb-2">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-3 border-t border-white/10">
          {/* Slide dots and Prev/Next mobile arrows */}
          <div className="flex items-center gap-3">
            <button
              onClick={prevSlide}
              aria-label="Previous Program"
              className="size-8 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors"
            >
              <ChevronLeft className="size-4" />
            </button>

            <div className="flex items-center gap-2">
              {PROGRAMS_DATA.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => goToSlide(idx)}
                  aria-label={`Go to slide ${idx + 1}`}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    idx === currentIndex
                      ? "w-8 bg-emerald-400"
                      : "w-2 bg-white/30 hover:bg-white/60"
                  }`}
                />
              ))}
            </div>

            <button
              onClick={nextSlide}
              aria-label="Next Program"
              className="size-8 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors"
            >
              <ChevronRight className="size-4" />
            </button>
          </div>

          {/* Quick Value Metrics */}
          <div className="hidden md:flex items-center gap-6 text-[11px] text-slate-300">
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="size-3.5 text-emerald-400" />
              <span>Est. 2003 • 20+ Years Biological R&amp;D</span>
            </span>
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="size-3.5 text-emerald-400" />
              <span>Zero Synthetic Chemicals</span>
            </span>
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="size-3.5 text-emerald-400" />
              <span>Certified Sustainable</span>
            </span>
          </div>

          {/* Scroll Down Hint */}
          <a
            href="#program-details"
            className="flex items-center gap-1.5 text-xs font-semibold text-emerald-300 hover:text-white transition-colors animate-bounce"
          >
            <span>Explore Details</span>
            <ChevronDown className="size-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
