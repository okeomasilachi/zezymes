"use client";

import React, { useState, useEffect } from "react";
import { Cookie, Shield, Check, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";

export function CookieBanner() {
  const [showBanner, setShowBanner] = useState(false);
  const [showCustomModal, setShowCustomModal] = useState(false);

  const [analytics, setAnalytics] = useState(false);
  const [marketing, setMarketing] = useState(false);
  const [functional, setFunctional] = useState(true);

  useEffect(() => {
    try {
      const consent = localStorage.getItem("ze_cookie_consent");
      if (!consent) {
        setShowBanner(true);
      }
    } catch {
      // ignore
    }
  }, []);

  const savePreferences = (prefs: {
    necessary: boolean;
    analytics: boolean;
    marketing: boolean;
    functional: boolean;
  }) => {
    try {
      localStorage.setItem("ze_cookie_consent", JSON.stringify(prefs));
    } catch {
      // ignore
    }
    setShowBanner(false);
    setShowCustomModal(false);
  };

  const handleAcceptAll = () => {
    savePreferences({
      necessary: true,
      analytics: true,
      marketing: true,
      functional: true,
    });
  };

  const handleRejectNonEssential = () => {
    savePreferences({
      necessary: true,
      analytics: false,
      marketing: false,
      functional: false,
    });
  };

  const handleSaveCustom = () => {
    savePreferences({
      necessary: true,
      analytics,
      marketing,
      functional,
    });
  };

  if (!showBanner) return null;

  return (
    <>
      {/* Floating Bottom Banner */}
      <div className="fixed bottom-4 left-4 right-4 md:left-8 md:max-w-xl z-50 bg-white/95 backdrop-blur-md rounded-2xl border border-slate-200 p-5 shadow-2xl space-y-4">
        <div className="flex items-start gap-3">
          <div className="size-8 rounded-full bg-[#1E73BE]/10 text-[#1E73BE] flex items-center justify-center shrink-0 mt-0.5">
            <Cookie className="size-4" />
          </div>
          <div className="space-y-1 text-xs">
            <h4 className="font-bold text-slate-900">Cookie & Privacy Choices</h4>
            <p className="text-slate-500 leading-relaxed">
              We use necessary cookies to enable cart operations, order checkout, and security. Optional analytics help us enhance your shopping experience in compliance with Nigeria Data Protection standards.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2 pt-1">
          <Button
            size="sm"
            onClick={handleAcceptAll}
            className="rounded-full bg-[#1E73BE] hover:bg-[#185ea0] text-white text-xs font-bold h-9 px-4"
          >
            Accept All
          </Button>
          <Button
            size="sm"
            variant="outline"
            onClick={handleRejectNonEssential}
            className="rounded-full text-xs font-semibold h-9 px-4"
          >
            Reject Non-Essential
          </Button>
          <button
            onClick={() => setShowCustomModal(true)}
            className="text-xs font-bold text-slate-500 hover:text-slate-800 underline underline-offset-2 ml-auto"
          >
            Customize
          </button>
        </div>
      </div>

      {/* Preferences Dialog */}
      <Dialog open={showCustomModal} onOpenChange={setShowCustomModal}>
        <DialogContent className="sm:max-w-md p-6 rounded-2xl space-y-4">
          <DialogHeader>
            <DialogTitle className="text-lg font-bold text-slate-900 flex items-center gap-2">
              <Shield className="size-5 text-[#1E73BE]" />
              Cookie Preference Center
            </DialogTitle>
            <DialogDescription className="text-xs text-slate-500">
              Manage your cookie preferences. Strictly necessary cookies cannot be disabled as they are required for store functionality.
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4 text-xs divide-y divide-slate-100">
            {/* Strictly Necessary */}
            <div className="flex items-center justify-between pt-2">
              <div className="space-y-0.5 max-w-[280px]">
                <Label className="font-bold text-slate-900">Strictly Necessary</Label>
                <p className="text-slate-400 text-[11px]">Required for shopping cart, session security, and checkout.</p>
              </div>
              <Switch checked disabled />
            </div>

            {/* Functional */}
            <div className="flex items-center justify-between pt-3">
              <div className="space-y-0.5 max-w-[280px]">
                <Label className="font-bold text-slate-900">Functional Preferences</Label>
                <p className="text-slate-400 text-[11px]">Remembers currency, search filters, and location preferences.</p>
              </div>
              <Switch checked={functional} onCheckedChange={setFunctional} />
            </div>

            {/* Analytics */}
            <div className="flex items-center justify-between pt-3">
              <div className="space-y-0.5 max-w-[280px]">
                <Label className="font-bold text-slate-900">Analytics & Performance</Label>
                <p className="text-slate-400 text-[11px]">Helps us understand product popularity and speed bottlenecks.</p>
              </div>
              <Switch checked={analytics} onCheckedChange={setAnalytics} />
            </div>

            {/* Marketing */}
            <div className="flex items-center justify-between pt-3">
              <div className="space-y-0.5 max-w-[280px]">
                <Label className="font-bold text-slate-900">Marketing & Promotional</Label>
                <p className="text-slate-400 text-[11px]">Enables seasonal agricultural discount notices.</p>
              </div>
              <Switch checked={marketing} onCheckedChange={setMarketing} />
            </div>
          </div>

          <div className="pt-4 border-t border-slate-100 flex justify-end gap-2">
            <Button
              size="sm"
              onClick={handleSaveCustom}
              className="rounded-full bg-[#1E73BE] hover:bg-[#185ea0] text-white font-bold text-xs h-9 px-6"
            >
              Save Preferences
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
