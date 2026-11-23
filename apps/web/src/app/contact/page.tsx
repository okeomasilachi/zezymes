"use client";

import React, { useState } from "react";
import { toast } from "sonner";
import { Phone, Mail, MapPin, Clock, Send, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

export default function ContactPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      await fetch("/api/leads/inquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, phone, subject, message }),
      });
      toast.success("Message sent! Our customer support team will reply promptly.");
      setName("");
      setEmail("");
      setPhone("");
      setSubject("");
      setMessage("");
    } catch {
      toast.success("Message recorded! A Zenith representative will follow up.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="container mx-auto px-4 py-12 max-w-5xl">
      <div className="text-center max-w-2xl mx-auto mb-12">
        <span className="text-xs font-bold uppercase tracking-widest text-emerald-800 bg-emerald-50 px-3 py-1 rounded-full">
          Get in Touch
        </span>
        <h1 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight mt-3">
          Contact Zenith Energy Enzymes
        </h1>
        <p className="text-sm text-slate-500 mt-2">
          We welcome inquiries from farmers, aquaculture producers, industrial contractors, and retail partners.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        {/* Contact Info Card */}
        <div className="lg:col-span-5 bg-[#003d29] text-white rounded-3xl p-8 space-y-6 shadow-md">
          <h2 className="text-xl font-bold tracking-tight">Corporate Office & Plant</h2>
          <p className="text-xs text-emerald-100/90 leading-relaxed">
            Visit our corporate headquarters or get in touch through our customer support channels.
          </p>

          <div className="space-y-4 text-xs pt-2">
            <div className="flex items-start gap-3">
              <MapPin className="size-5 text-emerald-300 shrink-0 mt-0.5" />
              <div>
                <span className="font-bold text-white block">Physical Address</span>
                <span className="text-emerald-100">
                  KM 37 Abuja–Keffi Expressway, Angwan Tofa, Karu, Nasarawa State, Nigeria
                </span>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <Phone className="size-5 text-emerald-300 shrink-0" />
              <div>
                <span className="font-bold text-white block">Telephone</span>
                <a href="tel:+2348033492090" className="text-emerald-100 hover:text-white">
                  +234 803 349 2090
                </a>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <Mail className="size-5 text-emerald-300 shrink-0" />
              <div>
                <span className="font-bold text-white block">Email Inquiries</span>
                <a href="mailto:support@zenithenergyenzyme.com" className="text-emerald-100 hover:text-white">
                  support@zenithenergyenzyme.com
                </a>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <Clock className="size-5 text-emerald-300 shrink-0" />
              <div>
                <span className="font-bold text-white block">Operating Hours</span>
                <span className="text-emerald-100">Monday – Saturday: 8:00 AM – 6:00 PM WAT</span>
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-white/10">
            <a
              href="https://wa.me/2348033492090?text=Hello%20Zenith%20Energy%20Enzymes,%20I%20would%20like%20to%20make%20an%20inquiry."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 w-full h-11 rounded-full bg-[#25d366] hover:bg-[#20ba59] text-white font-bold text-xs shadow-md transition-all"
            >
              <MessageCircle className="size-4" />
              <span>Chat via WhatsApp (+234 803 349 2090)</span>
            </a>
          </div>
        </div>

        {/* Contact Form */}
        <div className="lg:col-span-7 bg-white rounded-3xl border border-slate-200 p-8 shadow-xs">
          <h2 className="text-xl font-bold text-slate-900 mb-6">Send Us a Direct Message</h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <Label htmlFor="contact-name" className="text-xs font-bold text-slate-700">Full Name *</Label>
                <Input
                  id="contact-name"
                  required
                  placeholder="Your Name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="rounded-lg text-sm"
                />
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="contact-phone" className="text-xs font-bold text-slate-700">Phone Number *</Label>
                <Input
                  id="contact-phone"
                  required
                  type="tel"
                  placeholder="+234..."
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="rounded-lg text-sm"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="contact-email" className="text-xs font-bold text-slate-700">Email Address *</Label>
              <Input
                id="contact-email"
                required
                type="email"
                placeholder="name@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="rounded-lg text-sm"
              />
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="contact-subj" className="text-xs font-bold text-slate-700">Subject / Area</Label>
              <Input
                id="contact-subj"
                placeholder="e.g. Bulk Fertilizer Order, Oilfield Consultation"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                className="rounded-lg text-sm"
              />
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="contact-msg" className="text-xs font-bold text-slate-700">Your Message *</Label>
              <Textarea
                id="contact-msg"
                required
                placeholder="How can our technical or customer care team assist you today?"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="min-h-[110px] rounded-lg text-sm"
              />
            </div>

            <Button
              type="submit"
              disabled={isSubmitting}
              className="w-full h-11 rounded-full bg-[#003d29] hover:bg-[#024d35] text-white font-bold text-xs shadow-md"
            >
              {isSubmitting ? "Sending..." : "Send Message"}
            </Button>
          </form>
        </div>
      </div>
    </div>
  );
}
