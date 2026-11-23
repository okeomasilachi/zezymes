"use client";

import React from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export default function FAQPage() {
  const faqs = [
    {
      q: "What makes Zenith Energy Enzymes different from synthetic fertilizers?",
      a: "Our formulations are 100% biological enzymes. Unlike synthetic NPK fertilizers that cause soil acidification and salt accumulation over time, biological enzymes unlock bound soil minerals, stimulate beneficial microflora, and build permanent organic humus.",
    },
    {
      q: "How does Poultry Zyme improve broiler and layer performance?",
      a: "Poultry Zyme contains specialized digestive biocatalysts that break down non-starch polysaccharides (NSPs) in poultry feed, improving nutrient uptake by up to 30%, decreasing feed conversion ratios (FCR), and reinforcing gut immunity against seasonal diseases.",
    },
    {
      q: "Can Agric Zyme 3x be combined with other farm inputs?",
      a: "Yes. Agric Zyme 3x can be tank-mixed with biological insecticides such as Pesti Zyme. It is recommended to perform a simple jar compatibility test when combining with unfamiliar foliar applications.",
    },
    {
      q: "Do you offer free delivery in Abuja?",
      a: "Yes, all verified retail and wholesale orders of ₦30,000 and above qualify for Free Delivery within the Abuja metropolitan and municipal area.",
    },
    {
      q: "How can I become an authorized distributor in my state?",
      a: "You can submit an online application via our 'Become a Distributor' page or call our distribution hotline at +234 803 349 2090. Our partnership team will review your location and allocate distribution territorial terms.",
    },
    {
      q: "What is your return and refund policy?",
      a: "We guarantee 100% fresh manufacturer seals. If a bottle or container is received with a damaged tamper seal, notify us within 48 hours for immediate replacement.",
    },
  ];

  return (
    <div className="container mx-auto px-4 py-12 max-w-3xl space-y-8">
      <div className="text-center space-y-2">
        <span className="text-xs font-bold uppercase tracking-widest text-emerald-800 bg-emerald-50 px-3 py-1 rounded-full">
          Frequently Asked Questions
        </span>
        <h1 className="text-3xl font-black text-slate-900 tracking-tight">
          Everything You Need to Know About Zenith Enzymes
        </h1>
        <p className="text-xs sm:text-sm text-slate-500">
          Find answers to common questions about our products, dosages, distribution, and delivery.
        </p>
      </div>

      <Accordion type="single" collapsible className="w-full space-y-3">
        {faqs.map((faq, idx) => (
          <AccordionItem
            key={idx}
            value={`item-${idx}`}
            className="border border-slate-200 rounded-2xl px-5 bg-white shadow-2xs"
          >
            <AccordionTrigger className="text-left font-bold text-slate-900 text-sm hover:no-underline py-4">
              {faq.q}
            </AccordionTrigger>
            <AccordionContent className="text-xs sm:text-sm text-slate-600 leading-relaxed pb-4">
              {faq.a}
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  );
}
