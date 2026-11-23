import React from "react";

export default function PrivacyPolicyPage() {
  return (
    <div className="container mx-auto px-4 py-12 max-w-3xl space-y-6 text-slate-700 text-sm leading-relaxed">
      <h1 className="text-3xl font-black text-slate-900 tracking-tight">
        Privacy & Data Protection Policy
      </h1>
      <p className="text-xs text-slate-400">
        Effective Date: January 1, 2024 · Compliant with the Nigeria Data Protection Act (NDPA)
      </p>

      <section className="space-y-2">
        <h2 className="text-lg font-bold text-slate-900">1. Information We Collect</h2>
        <p>
          Zenith Energy Enzymes Inc. collects customer details solely to facilitate order fulfillment, shipping delivery, and authorized customer support. This includes your name, delivery address within Nigeria, contact phone number, and transaction email.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-lg font-bold text-slate-900">2. Payment Data Security</h2>
        <p>
          We never store or log your payment card numbers, CVVs, or PINs on our servers. All electronic payments are processed through PCI-DSS certified payment processors (Paystack Payments Limited).
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-lg font-bold text-slate-900">3. Cookie & Consent Usage</h2>
        <p>
          We use strictly necessary functional session cookies to maintain your shopping cart and user authentication. Non-essential tracking cookies require your explicit consent and may be updated at any time.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-lg font-bold text-slate-900">4. Contact Data Protection Officer</h2>
        <p>
          For data inquiries, access, or deletion requests, contact: <strong>support@zenithenergyenzyme.com</strong> or call <strong>+234 803 349 2090</strong>.
        </p>
      </section>
    </div>
  );
}
