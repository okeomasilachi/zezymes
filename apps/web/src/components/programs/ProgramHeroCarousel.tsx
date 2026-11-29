"use client";

import React, { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronLeft, ChevronRight, ArrowRight, ArrowUp } from "lucide-react";

export interface ProgramSlide {
  id: string;
  name: string;
  tagline: string;
  category: string;
  description: string;
  image: string;
  ctaText: string;
  ctaLink: string;
  secondaryCtaText: string;
  secondaryCtaLink: string;
  highlights: string[];
}

export const PROGRAM_SLIDES: ProgramSlide[] = [
  {
    id: "agro",
    name: "Enzymes Agro",
    category: "Agricultural Biotechnology",
    tagline: "High-Yield Bio-Catalytic Crop Nutrition",
    description: "Bio-organic liquid fertilizers, mycorrhizal stimulants, and natural pest repellents engineered to multiply crop and livestock yields by 35%–50% without toxic chemicals.",
    image: "/images/hero-carousel/agro.jpg",
    ctaText: "Explore Agro Solutions",
    ctaLink: "/shop?division=agro",
    secondaryCtaText: "Agro Specifications",
    secondaryCtaLink: "/programs/agro",
    highlights: ["+35%–50% Crop Yield Acceleration", "100% Organic & Chemical-Free", "Zero Toxic Soil Residue"],
  },
  {
    id: "envirotech",
    name: "Enzymes EnviroTech",
    category: "Industrial & Environmental Bioremediation",
    tagline: "Eco-Friendly Hydrocarbon & Sludge Decomposition",
    description: "Proprietary bio-enzymatic complexes breaking down crude oil spills, petrochemical sludge, and heavy industrial effluents into benign organic water and carbon dioxide.",
    image: "/images/hero-carousel/envirotech.jpg",
    ctaText: "Explore EnviroTech",
    ctaLink: "/programs/envirotech",
    secondaryCtaText: "Technical Protocols",
    secondaryCtaLink: "/contact",
    highlights: ["Natural Hydrocarbon Digestion", "Non-Pathogenic & Safe for Aquatics", "Industrial & Oilfield Certified"],
  },
  {
    id: "nutrition",
    name: "Enzymes Nutrition",
    category: "Cellular Nutrition & Human Longevity",
    tagline: "Mitochondrial Bio-ATP & Cellular Vitality",
    description: "Pure Co-Enzyme Q10 and synergistic bio-catalysts engineered to optimize cardiovascular vitality, enhance mitochondrial bio-energetics, and neutralize oxidative stress.",
    image: "/images/hero-carousel/nutrition.jpg",
    ctaText: "Explore Nutrition Range",
    ctaLink: "/programs/nutrition",
    secondaryCtaText: "Cellular Bio-Protocols",
    secondaryCtaLink: "/shop",
    highlights: ["High-Bioavailability CoQ10", "Mitochondrial ATP Catalyst", "Deep Antioxidant Defense"],
  },
  {
    id: "personal-care",
    name: "Enzymes Personal-Care",
    category: "Hypoallergenic Dermal & Pet Hygiene",
    tagline: "Plant-Derived Odor Elimination & Gentle Biocare",
    description: "Gentle plant-derived enzymatic formulas that neutralize stubborn organic odors at their molecular root, providing soothing, chemical-free care for companion animals and homes.",
    image: "/images/hero-carousel/personal-care.jpg",
    ctaText: "Explore Personal-Care",
    ctaLink: "/programs/personal-care",
    secondaryCtaText: "Care Specifications",
    secondaryCtaLink: "/contact",
    highlights: ["Complete Odor Neutralization", "Hypoallergenic Formulations", "Zero Caustic Detergents"],
  },
];

export function ProgramHeroCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextSlide = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % PROGRAM_SLIDES.length);
  }, []);

  const prevSlide = useCallback(() => {
    setCurrentIndex((prev) => (prev - 1 + PROGRAM_SLIDES.length) % PROGRAM_SLIDES.length);
  }, []);

  // Robust auto-scroll timer that triggers every 5 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      nextSlide();
    }, 5000);

    return () => clearInterval(timer);
  }, [nextSlide]);

  const currentSlide = PROGRAM_SLIDES[currentIndex];

  return (
    <section className="relative w-full h-[calc(100vh-80px)] min-h-[600px] max-h-[920px] overflow-hidden flex items-end justify-start bg-slate-950">
      {/* Background Images with smooth cross-fade animation */}
      {PROGRAM_SLIDES.map((slide, idx) => {
        const isActive = idx === currentIndex;
        return (
          <div
            key={slide.id}
            className={`absolute inset-0 transition-opacity duration-1000 ease-in-out pointer-events-none ${
              isActive ? "opacity-100 z-0 scale-100" : "opacity-0 -z-10 scale-105"
            }`}
            style={{ transitionProperty: "opacity, transform", transitionDuration: "1000ms" }}
          >
            <Image
              src={slide.image}
              alt={slide.name}
              fill
              priority={idx === 0}
              className="object-cover object-center"
            />
            {/* Cinematic dark gradients for high text contrast without visual noise */}
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/95 to-black/35" />
            <div className="absolute inset-0 bg-gradient-to-r from-slate-950/90 via-slate-950/70 to-transparent" />
          </div>
        );
      })}

      {/* Main Content Overlay */}
      <div className="relative z-20 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12 sm:pb-16 pt-24 flex flex-col justify-end h-full">
        <div key={currentSlide.id} className="max-w-2xl space-y-4 sm:space-y-5 animate-fade-in-up">
          {/* Category indicator (clean typography, zero decorative pill badge) */}
          <div className="flex items-center gap-3">
            <span className="text-xs sm:text-sm font-semibold uppercase tracking-wider text-[#DAEE9A]">
              {currentSlide.category}
            </span>
            <span className="w-1 h-1 rounded-full bg-white/40" />
            <span className="text-xs font-mono text-white/70">
              0{currentIndex + 1} / 0{PROGRAM_SLIDES.length}
            </span>
          </div>

          {/* Heading */}
          <h1 className="font-display text-4xl sm:text-6xl lg:text-[64px] font-bold tracking-tight text-white leading-[1.08]">
            {currentSlide.name}
          </h1>

          {/* Clean Sub-tagline */}
          <p className="text-lg sm:text-xl font-medium text-white/95">
            {currentSlide.tagline}
          </p>

          {/* Concise Narrative */}
          <p className="text-sm sm:text-base text-white/80 leading-relaxed font-normal max-w-xl">
            {currentSlide.description}
          </p>

          {/* Minimal Key Highlights */}
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-1 text-xs sm:text-sm text-white/90">
            {currentSlide.highlights.map((h, i) => (
              <div key={i} className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#1E73BE]" />
                <span>{h}</span>
              </div>
            ))}
          </div>

          {/* Action CTAs */}
          <div className="flex flex-wrap items-center gap-4 pt-4">
            <Link
              href={currentSlide.ctaLink}
              className="group py-3.5 sm:py-4 pl-6 pr-3 flex items-center justify-center gap-3 bg-[#1E73BE] hover:bg-[#185ea0] text-white rounded-xl transition-all duration-300 shadow-lg text-sm sm:text-base font-semibold cursor-pointer"
            >
              <span className="text-[#DAEE9A] group-hover:text-white transition-colors">
                {currentSlide.ctaText}
              </span>
              <span className="p-2 bg-[#DAEE9A] group-hover:bg-white rounded-lg flex items-center justify-center transition-colors">
                <ArrowUp className="w-4 h-4 text-[#1E73BE] rotate-45 group-hover:rotate-90 transition-all duration-300" />
              </span>
            </Link>

            <Link
              href={currentSlide.secondaryCtaLink}
              className="inline-flex items-center gap-2 text-white/80 hover:text-white text-sm font-semibold transition-colors px-4 py-3 rounded-xl border border-white/20 hover:border-white/50 backdrop-blur-sm cursor-pointer"
            >
              <span>{currentSlide.secondaryCtaText}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

        {/* Carousel Bottom Controls & Indicators */}
        <div className="mt-8 sm:mt-10 pt-4 border-t border-white/10 flex items-center justify-between relative z-30">
          {/* Slide Indicator Bars */}
          <div className="flex items-center gap-2">
            {PROGRAM_SLIDES.map((slide, idx) => (
              <button
                key={slide.id}
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setCurrentIndex(idx);
                }}
                aria-label={`Go to slide ${idx + 1}`}
                className={`h-2 rounded-full transition-all duration-500 cursor-pointer ${
                  idx === currentIndex
                    ? "w-10 sm:w-14 bg-[#1E73BE]"
                    : "w-4 sm:w-6 bg-white/30 hover:bg-white/60"
                }`}
              />
            ))}
          </div>

          {/* Slide Selector Names & Arrows */}
          <div className="flex items-center gap-3">
            <div className="hidden md:flex items-center gap-2 mr-2">
              {PROGRAM_SLIDES.map((slide, idx) => (
                <button
                  key={slide.id}
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setCurrentIndex(idx);
                  }}
                  className={`text-xs px-3 py-1.5 rounded-lg transition-colors cursor-pointer ${
                    idx === currentIndex
                      ? "text-white font-bold bg-[#1E73BE]"
                      : "text-white/60 hover:text-white hover:bg-white/10"
                  }`}
                >
                  {slide.name}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                prevSlide();
              }}
              aria-label="Previous slide"
              className="size-10 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 text-white flex items-center justify-center transition-colors cursor-pointer active:scale-95"
            >
              <ChevronLeft className="size-5" />
            </button>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                nextSlide();
              }}
              aria-label="Next slide"
              className="size-10 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 text-white flex items-center justify-center transition-colors cursor-pointer active:scale-95"
            >
              <ChevronRight className="size-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
