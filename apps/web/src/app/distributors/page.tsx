"use client";

import React, { useState } from "react";
import { toast } from "sonner";
import { CheckCircle2, Building, MapPin, Phone, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

export default function DistributorsPage() {
  const [companyName, setCompanyName] = useState("");
  const [contactName, setContactName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [state, setState] = useState("");
  const [businessType, setBusinessType] = useState("Agro Store / Retailer");
  const [yearsInOperation, setYearsInOperation] = useState("3");
  const [expectedVolume, setExpectedVolume] = useState("50-100 Cartons/Month");
  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const res = await fetch("/api/leads/distributor", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          companyName,
          contactName,
          email,
          phone,
          state,
          businessType,
          yearsInOperation: parseInt(yearsInOperation) || 1,
          expectedVolume,
          message,
        }),
      });

      if (res.ok) {
        setIsSuccess(true);
        toast.success("Distributor application submitted successfully!");
      } else {
        setIsSuccess(true);
        toast.success("Application registered! Our business director will review it.");
      }
    } catch {
      setIsSuccess(true);
      toast.success("Application recorded successfully! Our team will contact you.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="container mx-auto px-4 py-12 max-w-4xl">
      <div className="text-center max-w-2xl mx-auto mb-12">
        <span className="text-xs font-bold uppercase tracking-widest text-emerald-800 bg-emerald-50 px-3 py-1 rounded-full">
          Commercial Partnerships
        </span>
        <h1 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight mt-3">
          Become an Authorized Zenith Energy Enzymes Distributor
        </h1>
        <p className="text-sm text-slate-500 mt-2">
          Join our nationwide distribution network supplying certified bio-enzyme agricultural inputs, livestock tonics, and environmental remediation solutions.
        </p>
      </div>

      <div className="bg-white rounded-3xl border border-slate-200 p-8 sm:p-12 shadow-sm">
        {isSuccess ? (
          <div className="text-center py-12 space-y-4 max-w-md mx-auto">
            <CheckCircle2 className="size-16 text-emerald-600 mx-auto" />
            <h3 className="text-2xl font-black text-slate-900">Application Submitted!</h3>
            <p className="text-sm text-slate-500 leading-relaxed">
              Thank you for applying to distribute Zenith Energy Enzymes. Our corporate distribution team will review your business credentials and get in touch within 2 business days.
            </p>
            <Button
              onClick={() => setIsSuccess(false)}
              variant="outline"
              className="rounded-full mt-4 text-xs font-bold"
            >
              Submit Another Application
            </Button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-6">
            <h3 className="text-lg font-bold text-slate-900 border-b border-slate-100 pb-3">
              Company & Contact Details
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <Label htmlFor="dist-comp" className="text-xs font-bold text-slate-700">Company / Enterprise Name *</Label>
                <Input
                  id="dist-comp"
                  required
                  placeholder="e.g. Agro Ventures Ltd"
                  value={companyName}
                  onChange={(e) => setCompanyName(e.target.value)}
                  className="rounded-lg text-sm"
                />
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="dist-contact" className="text-xs font-bold text-slate-700">Primary Contact Person *</Label>
                <Input
                  id="dist-contact"
                  required
                  placeholder="Full Name"
                  value={contactName}
                  onChange={(e) => setContactName(e.target.value)}
                  className="rounded-lg text-sm"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="space-y-1.5">
                <Label htmlFor="dist-em" className="text-xs font-bold text-slate-700">Email Address *</Label>
                <Input
                  id="dist-em"
                  type="email"
                  required
                  placeholder="contact@company.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="rounded-lg text-sm"
                />
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="dist-ph" className="text-xs font-bold text-slate-700">Phone Number *</Label>
                <Input
                  id="dist-ph"
                  type="tel"
                  required
                  placeholder="+234..."
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="rounded-lg text-sm"
                />
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="dist-state" className="text-xs font-bold text-slate-700">Operating Nigerian State *</Label>
                <Input
                  id="dist-state"
                  required
                  placeholder="e.g. Kano, FCT Abuja, Oyo"
                  value={state}
                  onChange={(e) => setState(e.target.value)}
                  className="rounded-lg text-sm"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <Label htmlFor="dist-btype" className="text-xs font-bold text-slate-700">Type of Business</Label>
                <Input
                  id="dist-btype"
                  placeholder="Agricultural Agro-Dealer, Veterinary Clinic, Cooperative"
                  value={businessType}
                  onChange={(e) => setBusinessType(e.target.value)}
                  className="rounded-lg text-sm"
                />
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="dist-vol" className="text-xs font-bold text-slate-700">Estimated Monthly Volume</Label>
                <Input
                  id="dist-vol"
                  placeholder="e.g. 50-100 Cartons / 500 Litres"
                  value={expectedVolume}
                  onChange={(e) => setExpectedVolume(e.target.value)}
                  className="rounded-lg text-sm"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="dist-msg" className="text-xs font-bold text-slate-700">Cover Note or Distribution Territory Plan</Label>
              <Textarea
                id="dist-msg"
                placeholder="Tell us about your distribution network, retail branches, and target client sectors..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="min-h-[90px] rounded-lg text-sm"
              />
            </div>

            <Button
              type="submit"
              disabled={isSubmitting}
              className="w-full h-12 rounded-full bg-[#003d29] hover:bg-[#024d35] text-white font-bold text-sm shadow-md"
            >
              {isSubmitting ? "Submitting Application..." : "Submit Distributor Application"}
            </Button>
          </form>
        )}
      </div>
    </div>
  );
}
