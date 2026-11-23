import React from "react";

export default function ShippingPolicyPage() {
  return (
    <div className="container mx-auto px-4 py-12 max-w-3xl space-y-6 text-slate-700 text-sm leading-relaxed">
      <h1 className="text-3xl font-black text-slate-900 tracking-tight">
        Shipping & Delivery Policy
      </h1>
      <p className="text-xs text-slate-400">Zenith Energy Enzymes Inc. Fulfillment Standards</p>

      <section className="space-y-2">
        <h2 className="text-lg font-bold text-slate-900">1. Abuja Local Delivery</h2>
        <p>
          We offer expedited dispatch within Abuja (FCT) and Nasarawa State. Orders of ₦30,000 and above qualify for Free Delivery within Abuja municipal zones. Standard Abuja courier fee is ₦2,000 for sub-threshold orders.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-lg font-bold text-slate-900">2. Nationwide Deliveries (Across Nigeria)</h2>
        <p>
          We ship to all 36 Nigerian states through certified courier partners. Standard dispatch takes 24 to 48 business hours following payment confirmation. Transit times range from 2 to 4 working days depending on distance from regional hubs.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-lg font-bold text-slate-900">3. Industrial & Bulk Freight</h2>
        <p>
          For drums (25L, 200L) and commercial container orders, dedicated logistical arrangements will be coordinated with our transport department.
        </p>
      </section>
    </div>
  );
}
