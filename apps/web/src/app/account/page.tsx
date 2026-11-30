"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useSession, signOut } from "@/lib/auth-client";
import { useStore } from "@/context/store-context";
import {
  User,
  Package,
  Heart,
  LogOut,
  ShieldCheck,
  MapPin,
  Plus,
  Trash2,
  Save,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";

interface SavedAddress {
  id: string;
  fullName: string;
  phone: string;
  street: string;
  city: string;
  state: string;
  postalCode?: string | null;
  isDefault: boolean;
}

export default function AccountPage() {
  const { data: session, isPending } = useSession();
  const { setIsAuthModalOpen, wishlist } = useStore();

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [company, setCompany] = useState("");
  const [savingProfile, setSavingProfile] = useState(false);

  const [addresses, setAddresses] = useState<SavedAddress[]>([]);
  const [showAddressForm, setShowAddressForm] = useState(false);
  const [savingAddress, setSavingAddress] = useState(false);
  const [addrFullName, setAddrFullName] = useState("");
  const [addrPhone, setAddrPhone] = useState("");
  const [addrStreet, setAddrStreet] = useState("");
  const [addrCity, setAddrCity] = useState("Abuja");
  const [addrState, setAddrState] = useState("FCT Abuja");
  const [addrPostalCode, setAddrPostalCode] = useState("");

  const userRole = (session?.user as { role?: string } | undefined)?.role?.toUpperCase();
  const isStaffOrAdmin = userRole === "ADMIN" || userRole === "STAFF";

  useEffect(() => {
    if (!session?.user?.id) return;
    setName(session.user.name || "");
    setAddrFullName(session.user.name || "");

    fetch("/api/account/me")
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!data) return;
        if (data.name) setName(data.name);
        if (data.profile?.phone) setPhone(data.profile.phone);
        if (data.profile?.company) setCompany(data.profile.company);
        if (Array.isArray(data.profile?.addresses)) {
          setAddresses(data.profile.addresses);
        }
      })
      .catch(() => {});
  }, [session?.user?.id, session?.user?.name]);

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    setSavingProfile(true);
    try {
      const res = await fetch("/api/account/profile", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, phone, company }),
      });
      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        toast.error(err.error || "Could not update profile.");
      } else {
        toast.success("Profile updated successfully!");
      }
    } catch {
      toast.error("Network error while saving profile.");
    } finally {
      setSavingProfile(false);
    }
  };

  const handleAddAddress = async (e: React.FormEvent) => {
    e.preventDefault();
    setSavingAddress(true);
    try {
      const res = await fetch("/api/account/addresses", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName: addrFullName || name,
          phone: addrPhone,
          street: addrStreet,
          city: addrCity,
          state: addrState,
          postalCode: addrPostalCode || undefined,
          isDefault: addresses.length === 0,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        toast.error(data.error || "Failed to add shipping address.");
      } else {
        setAddresses((prev) => [data, ...prev]);
        setAddrStreet("");
        setAddrPostalCode("");
        setShowAddressForm(false);
        toast.success("Shipping address saved!");
      }
    } catch {
      toast.error("Network error while saving address.");
    } finally {
      setSavingAddress(false);
    }
  };

  const handleDeleteAddress = async (id: string) => {
    try {
      const res = await fetch(`/api/account/addresses/${id}`, { method: "DELETE" });
      if (res.ok) {
        setAddresses((prev) => prev.filter((a) => a.id !== id));
        toast.info("Shipping address removed.");
      } else {
        toast.error("Could not delete address.");
      }
    } catch {
      toast.error("Network error while deleting address.");
    }
  };

  if (isPending) {
    return (
      <div className="container mx-auto px-4 py-16 max-w-4xl space-y-6">
        <div className="h-10 w-64 rounded-xl bg-slate-100 animate-pulse" />
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div className="h-32 rounded-2xl bg-slate-100 animate-pulse" />
          <div className="h-32 rounded-2xl bg-slate-100 animate-pulse" />
        </div>
      </div>
    );
  }

  if (!session) {
    return (
      <div className="container mx-auto px-4 py-16 text-center max-w-md space-y-4">
        <div className="size-16 rounded-full bg-slate-100 flex items-center justify-center mx-auto text-slate-400">
          <User className="size-8" />
        </div>
        <h1 className="text-2xl font-black text-slate-900">Sign in to your Account</h1>
        <p className="text-xs text-slate-500">
          Access your purchase history, saved wishlist products, and delivery addresses.
        </p>
        <Button
          onClick={() => setIsAuthModalOpen(true)}
          className="w-full h-11 rounded-full bg-[#1E73BE] hover:bg-[#185ea0] text-white font-bold"
        >
          Sign In / Create Account
        </Button>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-12 max-w-4xl space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-slate-200">
        <div>
          <h1 className="text-3xl font-black text-slate-900 tracking-tight">
            Customer Dashboard
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Welcome back, <strong>{name || session.user.name}</strong> ({session.user.email})
          </p>
        </div>
        <Button
          variant="outline"
          size="sm"
          onClick={() => signOut()}
          className="rounded-full text-xs text-rose-600 hover:text-rose-700 hover:bg-rose-50"
        >
          <LogOut className="size-3.5 mr-1" />
          Sign Out
        </Button>
      </div>

      {/* Quick Navigation Cards */}
      <div className={`grid grid-cols-1 ${isStaffOrAdmin ? "sm:grid-cols-3" : "sm:grid-cols-2"} gap-6`}>
        <Link
          href="/account/orders"
          className="p-6 rounded-2xl bg-white border border-slate-200 hover:border-[#1E73BE] hover:shadow-md transition-all space-y-2 block"
        >
          <Package className="size-6 text-[#1E73BE]" />
          <h3 className="text-base font-bold text-slate-900">My Orders</h3>
          <p className="text-xs text-slate-500">View recent transactions and active courier tracking</p>
        </Link>

        <Link
          href="/account/wishlist"
          className="p-6 rounded-2xl bg-white border border-slate-200 hover:border-[#1E73BE] hover:shadow-md transition-all space-y-2 block"
        >
          <Heart className="size-6 text-rose-500" />
          <h3 className="text-base font-bold text-slate-900">Saved Wishlist ({wishlist.length})</h3>
          <p className="text-xs text-slate-500">Products you have saved for upcoming planting or treatment cycles</p>
        </Link>

        {isStaffOrAdmin && (
          <Link
            href="/admin"
            className="p-6 rounded-2xl bg-blue-50/50 border border-blue-200 hover:border-[#1E73BE] hover:shadow-md transition-all space-y-2 block"
          >
            <ShieldCheck className="size-6 text-[#1E73BE]" />
            <h3 className="text-base font-bold text-slate-900">Admin Operations</h3>
            <p className="text-xs text-[#1E73BE]">Access store fulfillment and product catalog management</p>
          </Link>
        )}
      </div>

      {/* Profile Settings & Saved Addresses */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Profile Form */}
        <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-2xs space-y-4">
          <div className="flex items-center gap-2 pb-3 border-b border-slate-100">
            <User className="size-5 text-[#1E73BE]" />
            <h2 className="text-base font-bold text-slate-900">Profile Details</h2>
          </div>

          <form onSubmit={handleSaveProfile} className="space-y-4">
            <div className="space-y-1.5">
              <Label htmlFor="profile-name" className="text-xs font-bold text-slate-700">
                Full Name
              </Label>
              <Input
                id="profile-name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                placeholder="Your full name"
              />
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="profile-phone" className="text-xs font-bold text-slate-700">
                Phone Number
              </Label>
              <Input
                id="profile-phone"
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+234 803 000 0000"
              />
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="profile-company" className="text-xs font-bold text-slate-700">
                Farm / Company Name (Optional)
              </Label>
              <Input
                id="profile-company"
                value={company}
                onChange={(e) => setCompany(e.target.value)}
                placeholder="e.g. Green Valley Agro Ltd"
              />
            </div>

            <Button
              type="submit"
              disabled={savingProfile}
              className="w-full h-10 rounded-full bg-[#1E73BE] hover:bg-[#185ea0] text-white font-bold text-xs flex items-center justify-center gap-1.5"
            >
              <Save className="size-3.5" />
              <span>{savingProfile ? "Saving..." : "Save Profile Changes"}</span>
            </Button>
          </form>
        </div>

        {/* Shipping Addresses */}
        <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-2xs space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100">
            <div className="flex items-center gap-2">
              <MapPin className="size-5 text-[#1E73BE]" />
              <h2 className="text-base font-bold text-slate-900">Shipping Addresses</h2>
            </div>
            <Button
              type="button"
              size="sm"
              variant="outline"
              onClick={() => setShowAddressForm((prev) => !prev)}
              className="rounded-full text-xs h-8 font-bold"
            >
              <Plus className="size-3.5 mr-1" />
              {showAddressForm ? "Cancel" : "Add Address"}
            </Button>
          </div>

          {showAddressForm && (
            <form onSubmit={handleAddAddress} className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-3">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-1">
                  <Label htmlFor="addr-name" className="text-xs font-bold text-slate-700">Recipient Name *</Label>
                  <Input
                    id="addr-name"
                    required
                    value={addrFullName}
                    onChange={(e) => setAddrFullName(e.target.value)}
                    placeholder="Full name"
                  />
                </div>
                <div className="space-y-1">
                  <Label htmlFor="addr-phone" className="text-xs font-bold text-slate-700">Phone *</Label>
                  <Input
                    id="addr-phone"
                    required
                    type="tel"
                    value={addrPhone}
                    onChange={(e) => setAddrPhone(e.target.value)}
                    placeholder="+234 803 000 0000"
                  />
                </div>
              </div>
              <div className="space-y-1">
                <Label htmlFor="addr-street" className="text-xs font-bold text-slate-700">Street Address *</Label>
                <Input
                  id="addr-street"
                  required
                  value={addrStreet}
                  onChange={(e) => setAddrStreet(e.target.value)}
                  placeholder="Plot 45, Agro Way"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <Label htmlFor="addr-city" className="text-xs font-bold text-slate-700">City *</Label>
                  <Input
                    id="addr-city"
                    required
                    value={addrCity}
                    onChange={(e) => setAddrCity(e.target.value)}
                    placeholder="Abuja"
                  />
                </div>
                <div className="space-y-1">
                  <Label htmlFor="addr-state" className="text-xs font-bold text-slate-700">State *</Label>
                  <Input
                    id="addr-state"
                    required
                    value={addrState}
                    onChange={(e) => setAddrState(e.target.value)}
                    placeholder="FCT Abuja"
                  />
                </div>
              </div>
              <Button
                type="submit"
                disabled={savingAddress}
                className="w-full h-9 rounded-full bg-[#1E73BE] hover:bg-[#185ea0] text-white font-bold text-xs"
              >
                {savingAddress ? "Saving Address..." : "Save Shipping Address"}
              </Button>
            </form>
          )}

          {addresses.length === 0 ? (
            <p className="text-xs text-slate-500 py-4 text-center">
              No saved delivery addresses yet. Add one for faster checkout.
            </p>
          ) : (
            <div className="space-y-3">
              {addresses.map((addr) => (
                <div
                  key={addr.id}
                  className="p-3.5 rounded-xl border border-slate-200 bg-slate-50/50 flex items-start justify-between gap-3 text-xs"
                >
                  <div className="space-y-0.5">
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-slate-900">{addr.fullName}</span>
                      {addr.isDefault && (
                        <span className="px-2 py-0.5 rounded-full bg-blue-50 text-[#1E73BE] text-[10px] font-bold">
                          Default
                        </span>
                      )}
                    </div>
                    <p className="text-slate-600">{addr.street}</p>
                    <p className="text-slate-500">
                      {addr.city}, {addr.state}
                    </p>
                    <p className="text-slate-500">{addr.phone}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleDeleteAddress(addr.id)}
                    aria-label="Delete address"
                    className="text-slate-400 hover:text-rose-600 p-1 transition-colors cursor-pointer"
                  >
                    <Trash2 className="size-4" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
