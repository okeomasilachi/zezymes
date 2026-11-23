import React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Leaf,
  Fuel,
  HeartPulse,
  Sparkles,
  Phone,
  Building2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { ProgramHeroCarousel } from "@/components/programs/ProgramHeroCarousel";
import { PROGRAMS_DATA, ProgramItem } from "@/lib/programs-data";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Programs | Zenith Energy Enzymes Inc.",
  description:
    "Explore our four verified operational programs: Agro Bio-Tech, EnviroTech Industrial Remediation, Cellular Nutrition, and Non-Toxic Personal & Pet Care.",
};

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

export default function ProgramsPage() {
  return (
    <div className="w-full bg-slate-50/50">
      {/* 1. Full-Height Hero Section with Interactive Program Carousel */}
      <ProgramHeroCarousel />

      {/* 2. Detailed Program Deep-Dive Architecture Section */}
      <section id="program-details" className="container mx-auto px-4 py-16 sm:py-24 space-y-16">
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <span className="text-xs font-bold uppercase tracking-widest text-[#003d29] bg-emerald-100/70 px-3.5 py-1.5 rounded-full">
            Strategic Operating Units
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
            Comprehensive Program Architecture
          </h2>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            Since 2003, Zenith Energy Enzymes has developed bio-catalytic formulations that replace harsh chemical pollutants across four distinct commercial ecosystems.
          </p>
        </div>

        {/* 4 In-Depth Program Cards */}
        <div className="space-y-12">
          {PROGRAMS_DATA.map((prog, i) => {
            const Icon = getProgramIcon(prog.iconType);
            const isEven = i % 2 === 1;

            return (
              <div
                key={prog.id}
                className="bg-white rounded-3xl p-6 sm:p-10 border border-slate-200/80 shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                  {/* Visual Graphic Column */}
                  <div
                    className={`lg:col-span-6 relative aspect-[4/3] rounded-2xl overflow-hidden bg-slate-900/5 p-3 border border-slate-100 ${
                      isEven ? "lg:order-2" : ""
                    }`}
                  >
                    <div className="relative w-full h-full rounded-xl overflow-hidden">
                      <Image
                        src={prog.graphic}
                        alt={prog.name}
                        fill
                        className="object-contain"
                      />
                    </div>
                  </div>

                  {/* Narrative Information Column */}
                  <div className={`lg:col-span-6 space-y-5 ${isEven ? "lg:order-1" : ""}`}>
                    <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-[#003d29]/10 text-[#003d29]">
                      <Icon className="size-3.5" />
                      <span>{prog.badge}</span>
                    </div>

                    <h3 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
                      {prog.name}
                    </h3>

                    <h4 className="text-sm sm:text-base font-semibold text-emerald-800">
                      {prog.headline}
                    </h4>

                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                      {prog.description}
                    </p>

                    {/* Program Metrics Highlights */}
                    <div className="grid grid-cols-3 gap-3 pt-2">
                      {prog.metrics.map((m, idx) => (
                        <div
                          key={idx}
                          className="bg-slate-50 border border-slate-100 rounded-xl p-2.5"
                        >
                          <div className="text-[10px] text-slate-500 font-medium uppercase tracking-wider">
                            {m.label}
                          </div>
                          <div className="text-xs sm:text-sm font-extrabold text-[#003d29] mt-0.5">
                            {m.value}
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Action Buttons */}
                    <div className="flex flex-wrap items-center gap-3 pt-3">
                      <Button
                        asChild
                        className="rounded-full bg-[#003d29] hover:bg-[#024d35] text-white font-bold text-xs h-10 px-6"
                      >
                        <Link href={prog.primaryCtaLink} className="flex items-center gap-2">
                          <span>{prog.primaryCtaText}</span>
                          <ArrowRight className="size-3.5" />
                        </Link>
                      </Button>

                      <Button
                        asChild
                        variant="outline"
                        className="rounded-full border-slate-200 text-slate-700 hover:bg-slate-50 font-semibold text-xs h-10 px-5"
                      >
                        <Link href={prog.secondaryCtaLink}>
                          <span>Program Specifications</span>
                        </Link>
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 3. Enterprise & Institutional Partnership Banner */}
      <section className="container mx-auto px-4 pb-20">
        <div className="relative rounded-3xl overflow-hidden bg-gradient-to-r from-[#003d29] to-[#044e36] text-white p-8 sm:p-14 shadow-xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 space-y-4">
              <span className="text-xs font-bold uppercase tracking-wider text-emerald-300 bg-white/10 px-3 py-1 rounded-full">
                Institutional &amp; Commercial Programs
              </span>
              <h2 className="text-2xl sm:text-4xl font-black tracking-tight">
                Require Custom Program Protocols for Large-Scale Operations?
              </h2>
              <p className="text-xs sm:text-sm text-emerald-100/90 leading-relaxed max-w-2xl">
                We design specialized enzyme deployment schedules for state agricultural ministries, large-scale commercial plantations, petroleum pipeline operators, and national veterinary distributors.
              </p>
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <Button
                  asChild
                  className="rounded-full bg-white text-[#003d29] hover:bg-emerald-50 font-black text-xs h-11 px-7 shadow-lg"
                >
                  <Link href="/contact" className="flex items-center gap-2">
                    <span>Contact Technical Advisory</span>
                    <ArrowRight className="size-4" />
                  </Link>
                </Button>
                <a
                  href="tel:+2348033492090"
                  className="inline-flex items-center gap-2 text-xs font-bold text-emerald-200 hover:text-white"
                >
                  <Phone className="size-3.5" />
                  <span>Call +234 803 349 2090</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-4 bg-white/10 rounded-2xl p-6 border border-white/15 backdrop-blur-md space-y-3">
              <div className="flex items-center gap-2 text-emerald-300 font-bold text-xs uppercase tracking-wider">
                <Building2 className="size-4" />
                <span>Operational Headquarters</span>
              </div>
              <p className="text-xs text-white/90 leading-relaxed">
                KM 37 Abuja–Keffi Expressway, Angwan Tofa, Karu, Nasarawa State, Nigeria.
              </p>
              <div className="pt-2 border-t border-white/10 text-[11px] text-emerald-200">
                Authorized field inspections &amp; technical evaluations available nationwide.
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
