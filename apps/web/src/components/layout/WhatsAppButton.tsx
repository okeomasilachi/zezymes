"use client";

import React from "react";
import { MessageCircle } from "lucide-react";

export function WhatsAppButton() {
  return (
    <a
      href="https://wa.me/2348033492090?text=Hello%20Zenith%20Energy%20Enzymes,%20I%20would%20like%20to%20make%20an%20inquiry."
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-40 flex items-center gap-2.5 bg-[#25d366] hover:bg-[#20ba59] text-white px-4 py-3 rounded-full shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105 group"
      title="Chat with Zenith Enzymes on WhatsApp"
    >
      <MessageCircle className="size-5 fill-white" />
      <span className="hidden sm:inline text-xs font-bold tracking-wide">
        Need Help? Chat With Us
      </span>
    </a>
  );
}
