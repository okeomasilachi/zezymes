"use client";

import React from "react";
import Link from "next/link";
import { Sprout, Phone, Mail, MapPin, ShieldCheck } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300 pt-16 pb-12 border-t border-slate-800">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-slate-800">
          {/* Col 1: Corporate Brand */}
          <div className="lg:col-span-2 space-y-4">
            <Link href="/" className="flex items-center gap-2.5">
              <div className="size-10 rounded-full bg-emerald-600 flex items-center justify-center text-white shadow-sm">
                <Sprout className="size-6" />
              </div>
              <div className="flex flex-col">
                <span className="text-xl font-black text-white tracking-tight">
                  Zenith<span className="text-emerald-400">Enzymes</span>
                </span>
                <span className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider">
                  Inc. Established 2003
                </span>
              </div>
            </Link>

            <p className="text-xs sm:text-sm text-slate-400 leading-relaxed max-w-sm">
              Eco-conscious enterprise providing cutting-edge, certified biological enzyme formulations across agriculture, aquaculture, industrial environmental remediation, and preventive nutrition.
            </p>

            <div className="space-y-2 text-xs text-slate-400 pt-2">
              <div className="flex items-start gap-2.5">
                <MapPin className="size-4 text-emerald-400 shrink-0 mt-0.5" />
                <span>KM 37 Abuja–Keffi Expressway, Angwan Tofa, Karu, Nasarawa State, Nigeria</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="size-4 text-emerald-400 shrink-0" />
                <a href="tel:+2348033492090" className="hover:text-white transition-colors">
                  +234 803 349 2090
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="size-4 text-emerald-400 shrink-0" />
                <a href="mailto:support@zenithenergyenzyme.com" className="hover:text-white transition-colors">
                  support@zenithenergyenzyme.com
                </a>
              </div>
            </div>
          </div>

          {/* Col 2: Business Divisions */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-widest text-emerald-400">
              Our Divisions
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <Link href="/divisions/agro" className="hover:text-white transition-colors">
                  Enzymes Agro
                </Link>
              </li>
              <li>
                <Link href="/divisions/envirotech" className="hover:text-white transition-colors">
                  Enzymes EnviroTech
                </Link>
              </li>
              <li>
                <Link href="/divisions/nutrition" className="hover:text-white transition-colors">
                  Enzymes Nutrition
                </Link>
              </li>
              <li>
                <Link href="/divisions/personal-care" className="hover:text-white transition-colors">
                  Enzymes Personal Care
                </Link>
              </li>
              <li>
                <Link href="/divisions" className="hover:text-white transition-colors font-semibold text-emerald-300">
                  All Divisions Overview
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Quick Links & Store */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-widest text-emerald-400">
              Store & Customer
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <Link href="/shop" className="hover:text-white transition-colors">
                  All Products
                </Link>
              </li>
              <li>
                <Link href="/track-order" className="hover:text-white transition-colors">
                  Track Your Order
                </Link>
              </li>
              <li>
                <Link href="/distributors" className="hover:text-white transition-colors">
                  Become a Distributor
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-white transition-colors">
                  Our 20-Year Story
                </Link>
              </li>
              <li>
                <Link href="/faq" className="hover:text-white transition-colors">
                  Frequently Asked Questions
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-white transition-colors">
                  Contact Customer Support
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 4: Legal & Policies */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-widest text-emerald-400">
              Policies & Compliance
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <Link href="/privacy-policy" className="hover:text-white transition-colors">
                  Privacy Policy (NDPA Compliant)
                </Link>
              </li>
              <li>
                <Link href="/terms-and-conditions" className="hover:text-white transition-colors">
                  Terms & Conditions
                </Link>
              </li>
              <li>
                <Link href="/shipping-policy" className="hover:text-white transition-colors">
                  Shipping & Delivery Policy
                </Link>
              </li>
              <li>
                <Link href="/returns-policy" className="hover:text-white transition-colors">
                  Returns & Refunds Policy
                </Link>
              </li>
              <li>
                <Link href="/admin" className="hover:text-white transition-colors text-slate-500 font-mono">
                  Administrative Access
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>
            © {new Date().getFullYear()} Zenith Energy Enzymes Inc. All rights reserved.
          </p>
          <div className="flex items-center gap-2">
            <ShieldCheck className="size-4 text-emerald-500" />
            <span>Encrypted Checkout · Guaranteed Authenticity</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
