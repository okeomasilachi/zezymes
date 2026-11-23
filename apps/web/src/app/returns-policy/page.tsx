import React from "react";

export default function ReturnsPolicyPage() {
  return (
    <div className="container mx-auto px-4 py-12 max-w-3xl space-y-6 text-slate-700 text-sm leading-relaxed">
      <h1 className="text-3xl font-black text-slate-900 tracking-tight">
        Returns & Replacement Policy
      </h1>
      <p className="text-xs text-slate-400">Authenticity & Quality Guarantee</p>

      <section className="space-y-2">
        <h2 className="text-lg font-bold text-slate-900">1. Tamper-Evident Seals</h2>
        <p>
          To maintain biological integrity, all liquid fertilizers and animal supplements ship with tamper-evident seals. If you receive a product with a broken or compromised seal, notify us within 48 hours for immediate replacement.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-lg font-bold text-slate-900">2. Replacement & Refunds</h2>
        <p>
          Products damaged during transit or incorrectly dispatched will be replaced free of charge or refunded via the original payment method upon return inspection.
        </p>
      </section>
    </div>
  );
}
