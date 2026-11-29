"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUp, Plus, Minus, Star, Twitter, Linkedin, Instagram, Facebook } from "lucide-react";

// Reusable Agropadi Split-Icon Button
function AgropadiButton({
  text,
  href,
  className = "",
}: {
  text: string;
  href: string;
  className?: string;
}) {
  return (
    <Link
      href={href}
      className={`group w-fit py-4 sm:py-5 pl-6 pr-2.5 flex items-center justify-center gap-3 bg-[#1E73BE] hover:bg-[#185ea0] rounded-xl transition-all duration-300 shadow ${className}`}
    >
      <span className="text-base sm:text-lg lg:text-xl font-medium text-[#DAEE9A] group-hover:text-white transition-colors">
        {text}
      </span>
      <span className="p-2.5 sm:p-3 bg-[#DAEE9A] group-hover:bg-white rounded-lg flex items-center justify-center transition-colors">
        <ArrowUp className="w-5 h-5 sm:w-6 sm:h-6 text-[#1E73BE] rotate-45 group-hover:text-[#185ea0] group-hover:rotate-90 transition-all duration-300" />
      </span>
    </Link>
  );
}

// STRATEGIC PARTNERS & ACCREDITATIONS
const PARTNERS = [
  { src: "/myagropadi/svg/image10.svg", alt: "Michael and Cecilia Ibru University" },
  { src: "/myagropadi/svg/image9.svg", alt: "Bank of Industry" },
  { src: "/myagropadi/svg/image11.svg", alt: "Federal Ministry of Agriculture & Rural Development" },
  { src: "/myagropadi/svg/image8.svg", alt: "Bank of Agriculture" },
];

// THE 4 CORE DIVISIONS & CATEGORIES (Zenith Energy Enzymes Group)
const SERVICES = [
  {
    title: "Enzymes Agro",
    categoryLabel: "Flagship Agricultural Biotechnology",
    description: "Bio-catalytic organic liquid fertilizers, boosters, and natural pest repellents that condition soil mycorrhiza and accelerate crop yields by 35%–50% without chemical residues.",
    image: "/myagropadi/svg/service1.svg",
    alt: "Enzymes Agro - Bio-catalytic organic farming and soil conditioning",
    link: "/shop?division=agro",
    heightClass: "h-[250px] md:h-[400px]",
  },
  {
    title: "Enzymes EnviroTech",
    categoryLabel: "Industrial Bioremediation & Ecology",
    description: "Bio-catalytic industrial formulations rapidly breaking down crude oil spills, petrochemical sludge, and toxic manufacturing effluents into harmless water and carbon dioxide.",
    image: "/myagropadi/svg/service2.svg",
    alt: "Enzymes EnviroTech - Industrial bioremediation and oilfield environmental restoration",
    link: "/programs/envirotech",
    heightClass: "h-[300px] md:h-[480px]",
  },
  {
    title: "Enzymes Nutrition",
    categoryLabel: "Cellular Bio-Nutrition & Longevity",
    description: "Targeted bio-molecular nutrition catalysts leveraging pure CoQ10 and synergistic enzymes to support cellular bio-energetics, mitochondrial ATP, and antioxidant resilience.",
    image: "/myagropadi/svg/service3.svg",
    alt: "Enzymes Nutrition - Cellular bio-nutrition and mitochondrial support",
    link: "/programs/nutrition",
    heightClass: "h-[350px] md:h-[560px]",
  },
  {
    title: "Enzymes Personal-Care",
    categoryLabel: "Gentle Eco-Friendly Pet & Dermal Hygiene",
    description: "Plant-derived hypoallergenic enzyme solutions that completely neutralize persistent organic odors at the cellular source, protecting companion animals and home living environments.",
    image: "/myagropadi/svg/feature2.svg",
    alt: "Enzymes Personal-Care - Hypoallergenic grooming and enzymatic odor neutralization",
    link: "/programs/personal-care",
    heightClass: "h-[280px] md:h-[440px]",
  },
];

// SCIENTIFIC INNOVATION & CAPABILITIES
const FEATURES = [
  {
    number: "01",
    title: "Proprietary Bio-Catalytic Formulations",
    description:
      "Engineered over two decades of dedicated biotechnology research, our enzyme complexes accelerate natural biochemical reactions in soil, plant tissue, and biological ecosystems, replacing aggressive synthetic chemicals with pure organic efficacy.",
    image: "/myagropadi/svg/farmMgt.svg",
    alt: "Zenith Enzyme biological research and catalytic formulations",
    ctaText: "Explore our science",
    ctaHref: "/about",
  },
  {
    number: "02",
    title: "Field Technical Training & Global Advisory",
    description:
      "We provide commercial farm operators, industrial handlers, and corporate stakeholders with direct technical support, custom dosing regimens, and comprehensive training to ensure measurable, high-ROI outcomes.",
    image: "/myagropadi/svg/feature2.svg",
    alt: "Agricultural and environmental technical field advisory",
    ctaText: "Partner with us",
    ctaHref: "/contact",
  },
  {
    number: "03",
    title: "Commercial Distribution & Turnkey Kits",
    description:
      "From high-volume industrial consignments of Agric Zyme 3x and EnviroTech to turnkey home wealth kits, our robust pan-African supply chain guarantees seamless procurement and doorstep delivery across continents.",
    image: "/myagropadi/svg/marketplace.svg",
    alt: "Zenith Energy Enzymes product store and bulk procurement",
    ctaText: "View catalog",
    ctaHref: "/shop",
  },
];

// COMMERCIAL BIO-ENZYMATIC SOLUTIONS
const EXPORTS = [
  {
    title: "Agric Zyme 3x Organic Booster",
    description:
      "Our premier 3-in-1 bio-catalytic liquid fertilizer, growth accelerator, and natural repellent proven across staple grains, legumes, and commercial horticulture.",
    image: "/myagropadi/svg/ginger.svg",
    alt: "Agric Zyme 3x organic liquid fertilizer in commercial crop farming",
    marginClass: "md:mt-0",
  },
  {
    title: "EnviroTech Industrial Bioremediator",
    description:
      "Rapidly digests complex hydrocarbons, petrochemical sludge, and oilfield discharge into harmless water and carbon dioxide, safeguarding global habitats.",
    image: "/myagropadi/svg/sesame.svg",
    alt: "EnviroTech industrial bioremediation and environmental safety",
    marginClass: "md:mt-16",
  },
  {
    title: "Livestock & Aquaculture Catalysts",
    description:
      "Specialized enzyme additives (Poultry Zyme, Fish Zyme, Livestock Zyme) that enhance nutrient absorption and optimize health with zero chemical residues.",
    image: "/myagropadi/svg/cashew.svg",
    alt: "Organic enzyme additives for livestock, poultry and aquaculture",
    marginClass: "md:mt-32",
  },
];

// FREQUENTLY ASKED QUESTIONS
const FAQS = [
  {
    question: "What makes Zenith Energy Enzymes different from synthetic chemicals?",
    answer:
      "Unlike synthetic chemical fertilizers and pesticides that degrade soil microbiome and leave toxic residues, our products are 100% organic biological enzymes. They act as biological catalysts, activating beneficial microorganisms, enhancing nutrient absorption, and naturally biodegrading into harmless soil nutrients.",
  },
  {
    question: "How do your enzymes assist in environmental oilfield remediation?",
    answer:
      "Our EnviroTech bio-catalytic formulations break the molecular bonds of heavy crude oil, industrial hydrocarbons, and chemical effluents. They convert toxic sludge into harmless carbon dioxide, water, and organic fatty acids without requiring caustic surfactants or secondary contaminants.",
  },
  {
    question: "Can Zenith Energy Enzymes products be used for organic export-grade farming?",
    answer:
      "Yes. Our formulations are completely free of banned synthetic residues, heavy metals, and persistent toxic chemicals, making them ideal for producing export-standard crops (such as ginger, sesame, cocoa, cashew, and grains) that meet strict UK, EU, and North American import standards.",
  },
  {
    question: "How do livestock, poultry, and fish enzymes improve yields?",
    answer:
      "Our specialized livestock and aquatic enzymes break down complex feed components into easily digestible micronutrients. This substantially improves the Feed Conversion Ratio (FCR), accelerates weight gain, decreases mortality rates, and effectively neutralizes ammonia and offensive farm odors.",
  },
  {
    question: "How can corporate organizations and distributors partner with Zenith Energy Enzymes Group?",
    answer:
      "We partner with commercial estates, industrial conglomerates, government development programs, and accredited regional distributors across Africa and internationally. Contact our corporate advisory team to discuss bulk procurement, distribution rights, or technical integrations.",
  },
];

// CLIENT & PARTNER TESTIMONIALS
const TESTIMONIALS = [
  {
    id: 1,
    name: "Dr. Balarabe Ahmad (Commercial Grain Producer)",
    image: "/myagropadi/images/client3.jpg",
    quote: "Yield increased by over 45% while completely eliminating synthetic input costs.",
    description:
      "Applying Agric Zyme 3x transformed our soil vitality across 200 hectares. We recorded unprecedented harvest volume, deeper root establishment, and our produce passed international organic screening with zero chemical residue.",
    rating: 5,
  },
  {
    id: 2,
    name: "Engr. Bimpe Jolaosho (Environmental Operations Lead)",
    image: "/myagropadi/svg/client1.svg",
    quote: "Rapid hydrocarbon breakdown with complete environmental restoration.",
    description:
      "Zenith EnviroTech handled complex industrial oilfield sludge in record time. It restored our coastal treatment zone without any secondary toxicity, earning full regulatory compliance and stakeholder confidence.",
    rating: 5,
  },
  {
    id: 3,
    name: "Alhaji Musa Ibrahim (Commercial Aquaculture & Poultry)",
    image: "/myagropadi/svg/client2.svg",
    quote: "Fish Zyme and Poultry Zyme eliminated farm odors and boosted growth velocity.",
    description:
      "Our fingerlings matured weeks ahead of typical cycles with virtually zero mortality. The enzymatic feed conversion saved us millions in operational feed costs, providing clean, premium-grade poultry and fish.",
    rating: 5,
  },
];

export default function HomePage() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  return (
    <div className="flex flex-col bg-white overflow-hidden">
      {/* ==========================================================
          SECTION 0 — HERO (Video background, no pill badge, crisp copy)
      ========================================================== */}
      <section className="relative w-full min-h-[min(100vh,920px)] flex flex-col justify-center overflow-hidden">
        {/* Full-bleed video background */}
        <div className="absolute inset-0 z-0">
          <video
            autoPlay
            loop
            muted
            playsInline
            poster="/myagropadi/svg/heroBg.svg"
            className="h-full w-full object-cover object-center"
          >
            <source src="/videos/zezymes-agro.mp4" type="video/mp4" />
          </video>
          {/* Subtle cinematic overlay gradient to preserve high text contrast */}
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/45 to-black/70 z-0" />
        </div>

        {/* Centered Hero Content */}
        <div className="relative z-10 mx-auto max-w-7xl px-4 pb-20 pt-28 sm:px-6 sm:pt-32 lg:px-8 lg:pb-28 lg:pt-36 w-full text-center text-white">
          <div className="max-w-5xl mx-auto space-y-6">
            <h1 className="font-display text-4xl sm:text-6xl lg:text-[72px] font-bold tracking-tight leading-[1.08] text-white">
              Innovation{" "}
              <span className="relative inline-block">
                <span className="text-[#DAEE9A]">Inspired</span>
              </span>{" "}
              by Nature.
            </h1>

            <p className="mx-auto max-w-2xl text-base sm:text-lg lg:text-xl text-white/85 leading-relaxed font-normal">
              Pioneering enzyme-based solutions for agriculture, industry, environmental sustainability and better living.
            </p>

            <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
              <AgropadiButton text="Discover Zenith" href="/about" />
              <a
                href="/shop"
                className="inline-flex items-center gap-2 text-white/80 hover:text-white text-sm font-medium transition-colors duration-200 group"
              >
                <span>Explore Our Solutions</span>
                <svg
                  className="w-4 h-4 translate-x-0 group-hover:translate-x-1 transition-transform duration-200"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ==========================================================
          SECTION 1 — PARTNERS MARQUEE
      ========================================================== */}
      <section className="bg-white py-12 lg:py-16 border-y border-gray-200 overflow-hidden" aria-label="Our partners and accreditations">
        <div className="flex animate-partner-scroll w-max gap-4">
          {[...PARTNERS, ...PARTNERS, ...PARTNERS].map((partner, idx) => (
            <div
              key={idx}
              className="flex-shrink-0 w-48 lg:w-56 h-16 lg:h-[120px] flex items-center justify-center border-r border-gray-200 grayscale hover:grayscale-0 opacity-80 hover:opacity-100 transition-all duration-300 px-6"
            >
              <Image
                src={partner.src}
                alt={partner.alt}
                width={160}
                height={80}
                className="max-h-full w-auto object-contain"
              />
            </div>
          ))}
        </div>
      </section>

      {/* ==========================================================
          SECTION 2 — IMPACT STATS & ABOUT ZENITH ENERGY ENZYMES CARD
      ========================================================== */}
      <section className="flex justify-center py-16 md:py-20">
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid min-h-[560px] w-full grid-cols-1 overflow-hidden rounded-3xl border border-gray-200 bg-[url('/myagropadi/svg/whatWeDo.svg')] bg-cover bg-center shadow-card lg:min-h-[620px] lg:grid-cols-[1fr_420px]">
            {/* Left Column: Stats */}
            <div className="relative flex min-h-[420px] flex-col justify-between p-8 md:p-10 lg:min-h-0 lg:p-12 bg-black/40 backdrop-blur-[2px]">
              <h2 className="relative z-10 max-w-2xl text-4xl font-semibold leading-tight text-white md:text-5xl lg:text-[50px]">
                Advancing Biotechnology for Global Sustainability
              </h2>

              <div className="relative z-10 mt-auto grid grid-cols-2 gap-3 md:grid-cols-4 pt-10">
                {[
                  { value: "20+", label: "Years of Bio-Innovation" },
                  { value: "100%", label: "Organic & Non-Toxic" },
                  { value: "+45%", label: "Average Yield Increase" },
                  { value: "Pan-African", label: "Global Ambition" },
                ].map((stat) => (
                  <div
                    key={stat.label}
                    className="flex flex-col items-center rounded-2xl bg-white px-4 py-5 text-center shadow-sm"
                  >
                    <span className="text-3xl font-medium text-black md:text-4xl tabular-nums">
                      {stat.value}
                    </span>
                    <span className="mt-1 text-sm text-gray-500 font-medium">
                      {stat.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Column: About Zenith Energy Enzymes Inset Card */}
            <div className="m-4 flex flex-col justify-between rounded-3xl border border-gray-100 bg-white p-8 shadow-card md:p-6 lg:p-8">
              <div>
                <div className="mb-4 flex items-center gap-2">
                  <span className="inline-block h-2.5 w-2.5 rounded-full bg-[#1E73BE]" />
                  <span className="text-xl text-black font-medium">Who We Are</span>
                </div>
                <div className="mb-8 h-px w-full bg-[#e5e7eb]" />

                <h3 className="mb-8 text-4xl font-semibold leading-tight text-black md:text-[44px]">
                  ZENITH ENERGY
                  <br />
                  ENZYMES
                </h3>

                <p className="mb-6 text-base leading-relaxed text-[#666666]">
                  Founded in 2003, Zenith Energy Enzymes Group is an African biotechnology pioneer engineering high-potency organic enzyme solutions.
                </p>
                <p className="text-base leading-relaxed text-[#666666]">
                  We replace hazardous synthetic chemicals across agriculture, heavy industry, oilfield remediation, and animal nutrition with nature-inspired catalytic science.
                </p>
              </div>

              <div className="mt-8 flex justify-start">
                <AgropadiButton text="Learn more about us" href="/about" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ==========================================================
          SECTION 3 — CORE DIVISIONS & SOLUTIONS
      ========================================================== */}
      <section className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 md:py-20 lg:px-8">
        <div className="flex flex-col md:flex-row items-start md:justify-between gap-6 mb-6">
          <div>
            <div className="mb-8 flex items-center gap-2">
              <span className="inline-block h-2.5 w-2.5 rounded-full bg-[#1E73BE]" />
              <span className="text-xl text-black font-medium">Core Categories &amp; Divisions</span>
            </div>
            <h2 className="font-display max-w-4xl text-balance text-4xl font-bold leading-[1.1] tracking-tight text-black md:text-5xl lg:text-[56px]">
              Engineered Across Four Transformative Sectors
            </h2>
          </div>

          <div className="flex-shrink-0 mt-2 md:mt-10">
            <AgropadiButton text="Explore solutions" href="/programs" />
          </div>
        </div>

        <p className="mb-12 max-w-4xl text-base leading-relaxed text-[#020C06] md:mb-16 md:text-lg">
          Zenith Energy Enzymes Group operates across four dedicated bio-catalytic categories—harnessing organic biotechnology to protect ecosystems, elevate food security, restore habitats, and improve daily living.
        </p>

        {/* 4 Staggered Division Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8 items-end">
          {SERVICES.map((s, idx) => (
            <div key={idx} className="flex flex-col group h-full">
              <div className={`${s.heightClass} overflow-hidden rounded-2xl border border-gray-200 shadow-card relative`}>
                <Image
                  src={s.image}
                  alt={s.alt}
                  fill
                  className="h-full w-full rounded-2xl object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>

              <div className="mt-5 mb-2">
                <span className="text-xs font-semibold uppercase tracking-wider text-[#1E73BE] block mb-1">
                  {s.categoryLabel}
                </span>
                <h3 className="text-xl font-bold text-black md:text-2xl">
                  {s.title}
                </h3>
              </div>

              <p className="mb-4 text-sm leading-relaxed text-[#020C06]">
                {s.description}
              </p>

              <Link
                href={s.link}
                className="group mt-auto inline-flex items-center gap-2 text-sm font-semibold text-black transition-colors"
              >
                <span className="transition-colors duration-300 group-hover:text-[#1E73BE]">
                  View Category
                </span>
                <span className="p-1 rounded bg-transparent group-hover:bg-[#1E73BE]/10 transition-colors">
                  <ArrowUp className="h-4 w-4 rotate-45 transition-all duration-300 group-hover:rotate-90 text-black group-hover:text-[#1E73BE]" />
                </span>
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* ==========================================================
          SECTION 4 — SCIENTIFIC CAPABILITIES & FEATURES
      ========================================================== */}
      <section className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 md:py-20 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:justify-between lg:items-start gap-8 mb-16 md:mb-20">
          <div>
            <div className="mb-8 flex items-center gap-2">
              <span className="inline-block h-2.5 w-2.5 rounded-full bg-[#1E73BE]" />
              <span className="text-xl text-black font-medium">Biotechnology &amp; Expertise</span>
            </div>
            <h2 className="font-display max-w-[600px] text-balance text-4xl font-bold leading-[1.1] tracking-tight text-black md:text-5xl lg:text-[56px]">
              Precision Biology Engineered for Scale
            </h2>
          </div>

          <p className="max-w-[500px] text-base leading-relaxed text-gray-500 md:text-lg lg:mt-14">
            Combining rigorous laboratory synthesis with extensive field trials across Africa to deliver bio-catalytic systems that outperform synthetics on yield, cost, and ecological safety.
          </p>
        </div>

        {/* 3 Stacked Feature Rows */}
        <div className="space-y-16 md:space-y-24">
          {FEATURES.map((f, idx) => (
            <div
              key={idx}
              className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center"
            >
              <div className="relative h-[320px] sm:h-[420px] w-full overflow-hidden rounded-2xl border border-gray-200 shadow-card bg-white p-4">
                <Image
                  src={f.image}
                  alt={f.alt}
                  fill
                  className="object-contain p-2"
                />
              </div>

              <div className="flex flex-col justify-center space-y-4">
                <span className="text-sm font-semibold text-[#1E73BE]">
                  {f.number}
                </span>
                <h3 className="text-3xl md:text-4xl font-bold text-black leading-tight">
                  {f.title}
                </h3>
                <p className="text-base sm:text-lg leading-relaxed text-gray-600 font-normal">
                  {f.description}
                </p>
                <div className="pt-2">
                  <AgropadiButton text={f.ctaText} href={f.ctaHref} />
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ==========================================================
          SECTION 5 — FLAGSHIP COMMERCIAL PRODUCTS
      ========================================================== */}
      <section className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 md:py-20 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:justify-between lg:items-start gap-8 mb-8">
          <div>
            <div className="mb-8 flex items-center gap-2">
              <span className="inline-block h-2.5 w-2.5 rounded-full bg-[#1E73BE]" />
              <span className="text-xl text-black font-medium">Proven Formulations</span>
            </div>
            <h2 className="font-display max-w-[600px] text-balance text-4xl font-bold leading-[1.1] tracking-tight text-black md:text-5xl lg:text-[56px]">
              Industry-Standard Enzyme Products
            </h2>
          </div>

          <p className="max-w-[500px] text-base leading-relaxed text-[#020C06] md:text-lg lg:mt-14">
            Our market-tested commercial formulations are trusted by smallholders, commercial agro-allied corporations, and environmental engineers throughout Nigeria and across international supply routes.
          </p>
        </div>

        <div className="mb-10 h-px w-full bg-[#e5e7eb]" />

        <p className="mb-10 text-base font-semibold text-[#020C06]">
          Explore our primary flagship solutions deployed across agricultural and industrial operations.
        </p>

        {/* 3 Step-down Columns */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 relative">
          {EXPORTS.map((exp, idx) => (
            <div key={idx} className={`flex flex-col ${exp.marginClass}`}>
              <h3 className="text-2xl font-bold text-black mb-4">
                {exp.title}
              </h3>
              <div className="h-[350px] md:h-[450px] rounded-2xl border border-gray-200 overflow-hidden shadow-card relative bg-white">
                <Image
                  src={exp.image}
                  alt={exp.alt}
                  fill
                  className="object-cover transition-transform duration-500 hover:scale-105"
                />
              </div>
              <p className="mt-4 text-base leading-relaxed text-[#666666]">
                {exp.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* ==========================================================
          SECTION 6 — EMPOWERMENT & RESEARCH INITIATIVES
      ========================================================== */}
      <section className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 md:py-20 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:justify-between lg:items-start gap-8 mb-8">
          <div>
            <div className="mb-8 flex items-center gap-2">
              <span className="inline-block h-2.5 w-2.5 rounded-full bg-[#1E73BE]" />
              <span className="text-xl text-black font-medium">Capacity &amp; Education</span>
            </div>
            <h2 className="font-display max-w-[600px] text-balance text-4xl font-bold leading-[1.1] tracking-tight text-black md:text-5xl lg:text-[56px]">
              Empowering the Next Generation of Bio-Agronomists
            </h2>
          </div>

          <p className="max-w-[500px] text-base leading-relaxed text-[#444444] md:text-xl lg:mt-14">
            We bridge commercial innovation with human capital development, offering educational scholarships, specialized academic partnerships, and hands-on bio-agricultural mentorship.
          </p>
        </div>

        <div className="mb-12 h-px w-full bg-[#e5e7eb]" />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-start">
          <div className="flex flex-col space-y-6">
            <h3 className="mb-2 max-w-[460px] text-2xl font-medium leading-tight text-black md:text-3xl lg:text-[34px]">
              Academic Partnerships &amp; Youth Sponsorship
            </h3>

            <p className="max-w-[480px] text-base leading-relaxed text-[#444444]">
              Through strategic institutional alliances with leading universities and research institutes, Zenith Energy Enzymes sponsors dedicated students in sustainable agricultural biotechnology and environmental engineering.
            </p>

            <div className="space-y-4 py-2">
              <div className="flex items-center gap-3">
                <div className="w-5 h-5 rounded-full border-2 border-black flex items-center justify-center text-[10px]">
                  ⏰
                </div>
                <span className="text-base text-gray-800">
                  <span className="text-gray-500">Duration</span> : Multi-Year Academic Support
                </span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-5 h-5 rounded-full border-2 border-black flex items-center justify-center text-[10px]">
                  🎓
                </div>
                <span className="text-base text-gray-800">
                  <span className="text-gray-500">Focus Areas</span> : Agricultural Bio-Sciences &amp; Ecology
                </span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-5 h-5 rounded-full border-2 border-black flex items-center justify-center text-[10px]">
                  🏛️
                </div>
                <span className="text-base text-gray-800">
                  <span className="text-gray-500">Institutional Alliances</span> : Academic &amp; Research Centers
                </span>
              </div>
            </div>

            <div>
              <Link
                href="/contact"
                className="inline-flex items-center gap-3 border-2 border-[#1E73BE] text-[#1E73BE] text-base font-medium pl-6 pr-2 py-2 rounded-xl hover:bg-[#1E73BE] hover:text-white transition-colors cursor-pointer"
              >
                <span>Partner with our initiative</span>
                <span className="flex items-center justify-center w-10 h-10 rounded-lg bg-blue-100 text-[#1E73BE]">
                  <ArrowUp className="w-5 h-5 rotate-45" />
                </span>
              </Link>
            </div>
          </div>

          <div className="relative flex justify-center lg:justify-end">
            <Image
              src="/myagropadi/svg/scholarshipImage.svg"
              alt="Graduate in academic attire representing agricultural research and scholarship excellence"
              width={500}
              height={500}
              className="relative z-10 h-auto w-full max-w-[520px] rounded-[32px] border border-gray-200 object-cover shadow-card"
            />
          </div>
        </div>
      </section>

      {/* ==========================================================
          SECTION 7 — DIGITAL DISTRIBUTION & OPERATIONAL PLATFORM
      ========================================================== */}
      <section className="mx-auto w-full max-w-7xl overflow-hidden px-4 py-16 sm:px-6 md:py-20 lg:px-8">
        <div className="mb-4 flex items-center justify-center gap-2">
          <span className="inline-block h-2.5 w-2.5 rounded-full bg-[#1E73BE]" />
          <span className="text-xl text-black">Operational Excellence</span>
        </div>

        <div className="mb-10 h-px w-full bg-[#e5e7eb]" />

        <h2 className="mx-auto mb-6 max-w-[800px] text-center text-4xl font-semibold leading-[1.15] text-black md:text-5xl lg:text-[60px]">
          Seamless Ordering, Tracking and Farm Advisory<span className="text-[#1E73BE]">.</span>
          <br />
          Across Every Territory
        </h2>

        <p className="mx-auto mb-14 max-w-[600px] text-center text-base leading-relaxed text-[#666666] md:text-xl">
          Our integrated platform connects farm enterprises, industrial clients, and certified distributors with real-time stock availability, order tracking, and expert technical agronomy guidance.
        </p>

        <div className="mx-auto w-[90%] overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-card">
          <Image
            src="/myagropadi/svg/dashboard.svg"
            alt="Zenith Energy Enzymes digital distribution and operations portal"
            width={1000}
            height={1000}
            className="mx-auto h-auto w-full"
          />
        </div>
      </section>

      {/* ==========================================================
          SECTION 8 — FAQ (Exact #DFF0A3 background)
      ========================================================== */}
      <section className="mx-auto mb-8 w-full max-w-7xl bg-[#dff0a3] rounded-3xl px-6 py-12 md:px-12 md:py-16 lg:px-16">
        <div className="mb-4 flex items-center gap-2">
          <span className="inline-block h-2.5 w-2.5 rounded-full bg-[#1E73BE]" />
          <span className="text-xl text-black">FAQ</span>
        </div>

        <div className="mb-10 h-px w-full bg-[#c5d68a]" />

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
          <div className="flex flex-col">
            <h2 className="mb-auto text-4xl font-bold leading-[1.5] tracking-tight text-[#020C06] md:text-5xl">
              Frequently Asked Questions
            </h2>
            <div className="mt-16 hidden lg:block">
              <Image
                src="/logo.png"
                alt="Zenith Energy Enzymes logo"
                width={280}
                height={280}
                className="h-auto w-[240px] object-contain drop-shadow-sm"
              />
            </div>
          </div>

          {/* Accordion FAQ Items */}
          <div className="divide-y divide-[#a3b86c]">
            {FAQS.map((faq, index) => {
              const isOpen = openFaq === index;
              return (
                <div key={index} className="py-4">
                  <button
                    onClick={() => toggleFaq(index)}
                    className="w-full flex items-center justify-between text-left text-lg sm:text-xl font-medium text-[#020C06] py-2"
                  >
                    <span>{faq.question}</span>
                    <span className="ml-4 flex items-center justify-center size-8 rounded-full bg-[#c5d68a]/50 text-black shrink-0">
                      {isOpen ? <Minus className="size-4" /> : <Plus className="size-4" />}
                    </span>
                  </button>
                  {isOpen && (
                    <div className="pt-3 pb-2 text-base text-[#444444] leading-relaxed">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ==========================================================
          SECTION 9 — TESTIMONIALS (Horizontal snap carousel)
      ========================================================== */}
      <section className="mx-auto w-full max-w-7xl overflow-hidden px-4 py-16 sm:px-6 md:py-20 lg:px-8">
        <div className="mb-4 flex items-center justify-center gap-2">
          <span className="inline-block h-2.5 w-2.5 rounded-full bg-[#1E73BE] shadow-xl" />
          <span className="text-xl text-black">Client &amp; Partner Outcomes</span>
        </div>

        <div className="mb-10 h-px w-full bg-[#e5e7eb]" />

        <h2 className="mx-auto mb-14 max-w-[800px] text-center text-4xl font-semibold leading-[1.5] tracking-tight text-black md:text-5xl lg:text-[56px]">
          Trusted by Farmers, Commercial Estates, and Environmental Leaders
        </h2>

        {/* Horizontal Snap Scroll */}
        <div className="flex gap-4 md:gap-6 overflow-x-auto pb-6 scrollbar-hide snap-x snap-mandatory -mx-4 px-4 md:mx-0 md:px-0">
          {TESTIMONIALS.map((t) => (
            <div
              key={t.id}
              className="flex w-[85vw] min-w-[280px] flex-shrink-0 snap-center flex-col gap-3 rounded-2xl border border-gray-200 bg-white p-4 shadow-card sm:min-w-0 sm:w-full sm:max-w-[calc(50%-12px)] sm:flex-row md:max-w-[calc(50%-24px)] md:gap-4 md:p-6 lg:max-w-[600px]"
            >
              <div className="flex flex-col w-full sm:w-[140px] md:w-[160px] lg:w-[180px] flex-shrink-0 mx-auto sm:mx-0">
                <Image
                  src={t.image}
                  alt={t.name}
                  width={180}
                  height={220}
                  className="w-full max-w-[180px] h-[200px] sm:h-[180px] md:h-[200px] lg:h-[220px] object-cover rounded-2xl mb-2 sm:mb-3 mx-auto sm:mx-0"
                />
                <span className="text-center text-sm font-semibold leading-snug text-black sm:text-left">
                  {t.name}
                </span>
              </div>

              <div className="flex flex-col pt-0 sm:pt-2 flex-1 min-w-0 w-full sm:max-w-xs">
                <div className="flex gap-1 mb-2 md:mb-3 text-[#facc15]">
                  {[...Array(t.rating)].map((_, i) => (
                    <Star key={i} className="size-5 fill-current" />
                  ))}
                </div>
                <h3 className="mb-2 text-base font-bold leading-tight text-black md:mb-3 md:text-lg lg:text-xl">
                  “{t.quote}”
                </h3>
                <p className="text-sm leading-relaxed text-gray-500 md:text-base">
                  {t.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ==========================================================
          FOOTER (Exact Radial Gradient Footer matching theme)
      ========================================================== */}
      <footer
        className="w-full pt-16 pb-8 overflow-hidden"
        style={{
          background: "radial-gradient(ellipse at center, #124b80 0%, #0d2844 70%)",
        }}
      >
        {/* Block 1 — Promo CTA Lime Card */}
        <div className="max-w-[1100px] mx-auto px-4 md:px-8 mb-16">
          <div className="rounded-[24px] bg-[#DAEE9A] px-6 py-12 md:px-12 md:py-16 text-center space-y-4 shadow-xl relative overflow-hidden">
            <h2 className="text-2xl sm:text-4xl lg:text-[36px] font-semibold text-[#1E73BE] leading-tight max-w-2xl mx-auto">
              Join the Organic Bio-Catalytic Revolution
            </h2>
            <p className="mx-auto max-w-2xl text-base sm:text-xl text-[#666666] leading-relaxed">
              Partner with Zenith Energy Enzymes Group to multiply agricultural yields, remediate industrial habitats, and foster sustainable wealth through natural science.
            </p>
            <div className="pt-4 flex justify-center">
              <AgropadiButton text="Contact our team" href="/contact" />
            </div>
          </div>
        </div>

        {/* Block 2 — Main Footer Links Grid */}
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-8 grid grid-cols-1 md:grid-cols-[2fr_2fr_1fr] gap-10 lg:gap-16 border-t border-[#DAEE9A]/30">
          <div className="space-y-4">
            <Image
              src="/logo.png"
              alt="Zenith Energy Enzymes Inc. logo"
              width={200}
              height={80}
              className="w-[180px] md:w-[200px] h-auto object-contain brightness-0 invert"
            />
            <p className="text-sm sm:text-base text-[#DAEE9A] leading-relaxed max-w-sm">
              Zenith Energy Enzymes Group — Pioneering enzyme-based solutions for agriculture, industry, environmental sustainability, and human wellness since 2003.
            </p>
          </div>

          <div>
            <h4 className="font-bold text-[#DAEE9A] text-lg mb-4">Core Divisions &amp; Links</h4>
            <div className="grid grid-cols-2 gap-x-6 gap-y-2.5 text-sm text-[#DAEE9A]">
              <Link href="/" className="hover:underline">Home</Link>
              <Link href="/about" className="hover:underline">About Zenith</Link>
              <Link href="/shop?division=agro" className="hover:underline">Enzymes Agro</Link>
              <Link href="/programs/envirotech" className="hover:underline">Enzymes EnviroTech</Link>
              <Link href="/programs/nutrition" className="hover:underline">Enzymes Nutrition</Link>
              <Link href="/programs/personal-care" className="hover:underline">Enzymes Personal-Care</Link>
              <Link href="/shop" className="hover:underline">Products Catalog</Link>
              <Link href="/distributors" className="hover:underline">Distributors</Link>
              <Link href="/faq" className="hover:underline">FAQs</Link>
              <Link href="/contact" className="hover:underline">Contact Advisory</Link>
            </div>
          </div>

          <div className="space-y-3">
            <h4 className="font-bold text-[#DAEE9A] text-lg mb-4">Corporate Office</h4>
            <p className="text-sm text-[#DAEE9A]">
              KM 37 Abuja–Keffi Expressway, Nasarawa State, Nigeria
            </p>
            <p className="text-sm text-[#DAEE9A]">
              <a href="tel:+2347010022472" className="hover:underline">+234 (0) 701 002 2472</a>
            </p>
            <p className="text-sm text-[#DAEE9A]">
              <a href="mailto:info@zenithenergyenzymes.com" className="hover:underline">info@zenithenergyenzymes.com</a>
            </p>
            <div className="pt-2 flex flex-col space-y-1 text-sm text-[#DAEE9A]/80">
              <span className="font-semibold text-[#DAEE9A]">Legal</span>
              <Link href="/privacy-policy" className="hover:underline">Privacy Policy</Link>
              <Link href="/terms-and-conditions" className="hover:underline">Terms of Service</Link>
            </div>
          </div>
        </div>

        {/* Block 3 — Oversized Cropped Wordmark */}
        <div className="h-[80px] md:h-[130px] lg:h-[170px] w-full overflow-hidden flex items-center justify-center opacity-85 select-none pointer-events-none">
          <span className="text-[60px] md:text-[180px] lg:text-[210px] font-bold tracking-[0.05em] text-[#DAEE9A] whitespace-nowrap leading-none">
            ZENITH ENZYMES
          </span>
        </div>

        {/* Block 4 — Bottom Copyright & Social Bar */}
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 pt-6 border-t border-[#DAEE9A]/40 flex flex-col md:flex-row items-center justify-between gap-4 text-xs sm:text-sm text-[#DAEE9A]">
          <div>&copy; {new Date().getFullYear()} Zenith Energy Enzymes Group. All rights reserved.</div>
          <div>Biotechnology Engineered in Nigeria for the World</div>
          <div className="flex items-center gap-3">
            {[Twitter, Linkedin, Instagram, Facebook].map((Icon, i) => (
              <a
                key={i}
                href="#"
                className="h-9 w-9 rounded-full border border-[#124b80] bg-[#DAEE9A] text-[#124b80] flex items-center justify-center hover:scale-105 transition-transform"
              >
                <Icon className="size-4" />
              </a>
            ))}
          </div>
        </div>
      </footer>
    </div>
  );
}
