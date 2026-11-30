"use client";

import React, { useState } from "react";
import { ArrowUp, Facebook, Instagram, Linkedin, Twitter } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { toast } from "sonner";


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

export function Footer() {
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [isSubscribing, setIsSubscribing] = useState(false);

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail.trim()) return;
    setIsSubscribing(true);
    try {
      const res = await fetch("/api/leads/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: newsletterEmail.trim() }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        toast.error(data.error || "Could not subscribe. Please try again.");
      } else {
        toast.success("Subscribed to Zenith Energy Enzymes updates!");
        setNewsletterEmail("");
      }
    } catch {
      toast.error("Network error while subscribing.");
    } finally {
      setIsSubscribing(false);
    }
  };

  return (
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
            Zenith Energy Enzymes Group Pioneering enzyme-based solutions for agriculture, industry, environmental sustainability, and human wellness since 2003.
          </p>
          <form onSubmit={handleSubscribe} className="pt-2 flex flex-col sm:flex-row gap-2 max-w-sm">
            <input
              type="email"
              required
              value={newsletterEmail}
              onChange={(e) => setNewsletterEmail(e.target.value)}
              placeholder="Subscribe to field updates..."
              aria-label="Newsletter email address"
              className="flex-1 h-10 px-3.5 rounded-lg bg-white text-slate-900 placeholder:text-slate-400 text-xs border border-white/20 focus:outline-none focus:ring-2 focus:ring-[#DAEE9A]"
            />
            <button
              type="submit"
              disabled={isSubscribing}
              className="h-10 px-4 rounded-lg bg-[#DAEE9A] hover:bg-white text-[#0d2844] font-bold text-xs transition-colors shrink-0 cursor-pointer disabled:opacity-60"
            >
              {isSubscribing ? "Joining..." : "Subscribe"}
            </button>
          </form>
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
            <Link href="tel:+2347010022472" className="hover:underline">+234 (0) 701 002 2472</Link>
          </p>
          <p className="text-sm text-[#DAEE9A]">
            <Link href="mailto:info@zenithenergyenzymes.com" className="hover:underline">info@zenithenergyenzymes.com</Link>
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
        <span className="text-[40px] sm:text-[50px] md:text-[80px] lg:text-[150px] font-bold tracking-[0.05em] text-[#DAEE9A] whitespace-nowrap leading-none">
          ZENITH ENZYMES
        </span>
      </div>

      {/* Block 4 — Bottom Copyright & Social Bar */}
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 pt-6 border-t border-[#DAEE9A]/40 flex flex-col md:flex-row items-center justify-between gap-4 text-xs sm:text-sm text-[#DAEE9A]">
        <div>&copy; {new Date().getFullYear()} Zenith Energy Enzymes Group. All rights reserved.</div>
        <div>Biotechnology Engineered in Nigeria for the World</div>
        <div className="flex items-center gap-3">
          {[Twitter, Linkedin, Instagram, Facebook].map((Icon, i) => (
            <Link
              key={i}
              href="#"
              className="h-9 w-9 rounded-full border border-[#124b80] bg-[#DAEE9A] text-[#124b80] flex items-center justify-center hover:scale-105 transition-transform"
            >
              <Icon className="size-4" />
            </Link>
          ))}
        </div>
      </div>
    </footer>
  );
}
