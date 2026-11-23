import React from "react";

export default function TermsPage() {
  return (
    <div className="container mx-auto px-4 py-12 max-w-3xl space-y-6 text-slate-700 text-sm leading-relaxed">
      <h1 className="text-3xl font-black text-slate-900 tracking-tight">
        Terms & Conditions
      </h1>
      <p className="text-xs text-slate-400">Zenith Energy Enzymes Inc. · Corporate Standards</p>

      <section className="space-y-2">
        <h2 className="text-lg font-bold text-slate-900">1. Acceptance of Terms</h2>
        <p>
          By accessing or placing an order through this website, you agree to comply with all operating terms, dosage guidelines, and local agricultural practices.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-lg font-bold text-slate-900">2. Technical & Agronomic Advice</h2>
        <p>
          Dosage recommendations provided on product packaging are based on standard agronomic trials. Commercial growers are encouraged to consult our technical extension team for customized soil and climatic protocols.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-lg font-bold text-slate-900">3. Company Identity</h2>
        <p>
          Zenith Energy Enzymes Inc., Established 2003. KM 37 Abuja–Keffi Expressway, Angwan Tofa, Karu, Nasarawa State, Nigeria. Telephone: +234 803 349 2090.
        </p>
      </section>
    </div>
  );
}
