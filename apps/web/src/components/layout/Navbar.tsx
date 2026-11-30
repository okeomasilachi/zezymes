"use client";

import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { useStore } from "@/context/store-context";
import { signOut, useSession } from "@/lib/auth-client";
import {
  ArrowRight,
  ChevronDown,
  Fuel,
  Heart,
  HeartPulse,
  Leaf,
  LogOut,
  Menu,
  Package,
  Search,
  ShieldCheck,
  ShoppingCart,
  Sparkles,
  User as UserIcon,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import React, { useEffect, useRef, useState } from "react";

export function Navbar() {
  const router = useRouter();
  const { cartCount, setIsCartOpen, setIsAuthModalOpen, wishlist } = useStore();
  const { data: session } = useSession();
  const [searchInput, setSearchInput] = useState("");
  const [isMobileNavOpen, setIsMobileNavOpen] = useState(false);
  const [isCategoriesOpen, setIsCategoriesOpen] = useState(false);
  const [isAccountOpen, setIsAccountOpen] = useState(false);

  const categoriesRef = useRef<HTMLDivElement>(null);
  const accountRef = useRef<HTMLDivElement>(null);
  const categoriesTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const accountTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const userRole = (session?.user as { role?: string } | undefined)?.role?.toUpperCase();
  const isStaffOrAdmin = userRole === "ADMIN" || userRole === "STAFF";

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (categoriesRef.current && !categoriesRef.current.contains(e.target as Node)) {
        setIsCategoriesOpen(false);
      }
      if (accountRef.current && !accountRef.current.contains(e.target as Node)) {
        setIsAccountOpen(false);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsCategoriesOpen(false);
        setIsAccountOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
      if (categoriesTimer.current) clearTimeout(categoriesTimer.current);
      if (accountTimer.current) clearTimeout(accountTimer.current);
    };
  }, []);

  const openCategories = () => {
    if (categoriesTimer.current) clearTimeout(categoriesTimer.current);
    setIsCategoriesOpen(true);
  };
  const closeCategoriesDelayed = () => {
    if (categoriesTimer.current) clearTimeout(categoriesTimer.current);
    categoriesTimer.current = setTimeout(() => setIsCategoriesOpen(false), 150);
  };

  const openAccount = () => {
    if (accountTimer.current) clearTimeout(accountTimer.current);
    setIsAccountOpen(true);
  };
  const closeAccountDelayed = () => {
    if (accountTimer.current) clearTimeout(accountTimer.current);
    accountTimer.current = setTimeout(() => setIsAccountOpen(false), 150);
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchInput.trim()) {
      router.push(`/shop?search=${encodeURIComponent(searchInput.trim())}`);
    }
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-white border-b border-slate-100 shadow-sm">
      <div className="container mx-auto px-4 py-3.5 flex items-center justify-between gap-4">
        {/* Brand Logo */}
        <Link href="/" className="flex items-center gap-2.5 shrink-0 group">
          <div className="relative size-11 rounded-xl overflow-hidden bg-white transition-transform group-hover:scale-105">
            <Image
              src="/logo.png"
              alt="Zenith Energy Enzymes Logo"
              fill
              priority
              className="object-contain p-0.5"
            />
          </div>
        </Link>

        {/* Desktop Navigation Links */}
        <nav className="hidden lg:flex items-center gap-7 text-sm font-semibold text-slate-700">
          {/* Categories Dropdown (Hover + Click responsive, zero portal gap) */}
          <div
            ref={categoriesRef}
            onMouseEnter={openCategories}
            onMouseLeave={closeCategoriesDelayed}
            className="relative"
          >
            <button
              type="button"
              aria-expanded={isCategoriesOpen}
              aria-haspopup="menu"
              onClick={() => setIsCategoriesOpen((prev) => !prev)}
              className={`flex items-center gap-1.5 hover:text-[#1E73BE] transition-colors py-1 outline-none cursor-pointer ${
                isCategoriesOpen ? "text-[#1E73BE]" : ""
              }`}
            >
              <span>Categories</span>
              <ChevronDown
                className={`size-4 opacity-60 transition-transform duration-200 ${
                  isCategoriesOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            {isCategoriesOpen && (
              <div className="absolute left-0 top-full pt-2 z-[9999]">
                <div
                  role="menu"
                  className="w-72 p-2 rounded-2xl border border-slate-200/80 shadow-2xl bg-white text-slate-900"
                >
                  <div className="text-[10px] uppercase text-slate-400 font-bold tracking-wider px-3 py-1.5">
                    Our Programs
                  </div>
                  <Link
                    href="/shop?division=agro"
                    onClick={() => setIsCategoriesOpen(false)}
                    className="group flex items-center gap-3 p-2 rounded-xl cursor-pointer hover:bg-slate-50 transition-colors"
                  >
                    <div className="size-8 rounded-full bg-emerald-50 text-[#1E73BE] flex items-center justify-center shrink-0 border border-emerald-100/80 group-hover:bg-[#1E73BE] group-hover:text-white transition-colors">
                      <Leaf className="size-4" />
                    </div>
                    <div className="flex flex-col">
                      <span className="text-xs font-bold text-slate-800 group-hover:text-[#1E73BE] transition-colors">
                        Enzymes Agro
                      </span>
                      <span className="text-[10px] text-slate-400 font-medium">
                        Agriculture &amp; Soil Bio-Tech
                      </span>
                    </div>
                  </Link>
                  <Link
                    href="/shop?division=envirotech"
                    onClick={() => setIsCategoriesOpen(false)}
                    className="group flex items-center gap-3 p-2 rounded-xl cursor-pointer hover:bg-slate-50 transition-colors"
                  >
                    <div className="size-8 rounded-full bg-blue-50 text-blue-700 flex items-center justify-center shrink-0 border border-blue-100/80 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                      <Fuel className="size-4" />
                    </div>
                    <div className="flex flex-col">
                      <span className="text-xs font-bold text-slate-800 group-hover:text-[#1E73BE] transition-colors">
                        Enzymes EnviroTech
                      </span>
                      <span className="text-[10px] text-slate-400 font-medium">
                        Oilfield &amp; Hydrocarbon Ecology
                      </span>
                    </div>
                  </Link>
                  <Link
                    href="/shop?division=nutrition"
                    onClick={() => setIsCategoriesOpen(false)}
                    className="group flex items-center gap-3 p-2 rounded-xl cursor-pointer hover:bg-slate-50 transition-colors"
                  >
                    <div className="size-8 rounded-full bg-rose-50 text-rose-700 flex items-center justify-center shrink-0 border border-rose-100/80 group-hover:bg-rose-600 group-hover:text-white transition-colors">
                      <HeartPulse className="size-4" />
                    </div>
                    <div className="flex flex-col">
                      <span className="text-xs font-bold text-slate-800 group-hover:text-[#1E73BE] transition-colors">
                        Enzymes Nutrition
                      </span>
                      <span className="text-[10px] text-slate-400 font-medium">
                        Cellular Longevity &amp; CoQ10
                      </span>
                    </div>
                  </Link>
                  <Link
                    href="/shop?division=personal-care"
                    onClick={() => setIsCategoriesOpen(false)}
                    className="group flex items-center gap-3 p-2 rounded-xl cursor-pointer hover:bg-slate-50 transition-colors"
                  >
                    <div className="size-8 rounded-full bg-purple-50 text-purple-700 flex items-center justify-center shrink-0 border border-purple-100/80 group-hover:bg-purple-600 group-hover:text-white transition-colors">
                      <Sparkles className="size-4" />
                    </div>
                    <div className="flex flex-col">
                      <span className="text-xs font-bold text-slate-800 group-hover:text-[#1E73BE] transition-colors">
                        Enzymes Personal &amp; Pet Care
                      </span>
                      <span className="text-[10px] text-slate-400 font-medium">
                        Non-Toxic Pet &amp; Dermal Hygiene
                      </span>
                    </div>
                  </Link>
                  <div className="my-1.5 border-t border-slate-100" />
                  <Link
                    href="/shop"
                    onClick={() => setIsCategoriesOpen(false)}
                    className="group flex items-center justify-between p-2 rounded-xl cursor-pointer font-bold text-xs text-[#1E73BE] hover:bg-emerald-50/60 transition-colors"
                  >
                    <span className="font-extrabold">Explore All Products</span>
                    <div className="size-6 rounded-full bg-[#1E73BE]/10 group-hover:bg-[#1E73BE] group-hover:text-white flex items-center justify-center transition-colors">
                      <ArrowRight className="size-3" />
                    </div>
                  </Link>
                </div>
              </div>
            )}
          </div>

          <Link href="/shop" className="hover:text-[#1E73BE] transition-colors">
            Products
          </Link>
          <Link href="/programs" className="hover:text-[#1E73BE] transition-colors">
            Programs
          </Link>
          <Link href="/about" className="hover:text-[#1E73BE] transition-colors">
            About Us
          </Link>
          <Link href="/contact" className="hover:text-[#1E73BE] transition-colors">
            Contact
          </Link>
        </nav>

        {/* Search Bar */}
        <div className="flex-1 max-w-xs md:max-w-md mx-2">
          <form onSubmit={handleSearchSubmit} className="relative w-full">
            <input
              type="text"
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              placeholder="Search Product..."
              className="w-full h-10 pl-4 pr-10 text-sm text-slate-900 bg-slate-50 border border-slate-200 rounded-full focus:outline-none focus:ring-2 focus:ring-[#1E73BE]/20 focus:border-[#1E73BE] transition-all placeholder:text-slate-400"
            />
            <button
              type="submit"
              aria-label="Search products"
              className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-[#1E73BE] transition-colors"
            >
              <Search className="size-4" />
            </button>
          </form>
        </div>

        {/* Right Actions: Account & Cart */}
        <div className="flex items-center gap-3 shrink-0">
          {/* Wishlist Link */}
          <Link
            href="/account/wishlist"
            className="hidden sm:flex items-center justify-center size-10 rounded-full hover:bg-slate-100 text-slate-700 relative transition-colors"
            title="Wishlist"
          >
            <Heart className="size-5" />
            {wishlist.length > 0 && (
              <span className="absolute top-1.5 right-1.5 size-2 bg-[#1E73BE] rounded-full" />
            )}
          </Link>

          {/* Account Trigger (Hover + Click responsive, zero portal gap) */}
          {session ? (
            <div
              ref={accountRef}
              onMouseEnter={openAccount}
              onMouseLeave={closeAccountDelayed}
              className="relative"
            >
              <button
                type="button"
                aria-expanded={isAccountOpen}
                aria-haspopup="menu"
                onClick={() => setIsAccountOpen((prev) => !prev)}
                className="flex items-center gap-1.5 py-1.5 px-3 rounded-full hover:bg-slate-100 text-slate-800 text-sm font-semibold transition-colors cursor-pointer"
              >
                <div className="size-7 rounded-full bg-[#1E73BE] text-white flex items-center justify-center text-xs font-bold">
                  {session.user.name.charAt(0).toUpperCase()}
                </div>
                <span className="hidden md:inline max-w-[90px] truncate">
                  {session.user.name}
                </span>
                <ChevronDown
                  className={`size-3.5 opacity-60 transition-transform duration-200 ${
                    isAccountOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              {isAccountOpen && (
                <div className="absolute right-0 top-full pt-2 z-[9999]">
                  <div
                    role="menu"
                    className="w-60 p-2 rounded-xl border border-slate-200/80 shadow-2xl bg-white text-slate-900"
                  >
                    <div className="px-2.5 py-2 text-xs text-slate-400">
                      Signed in as
                      <div className="font-bold text-slate-800 text-sm truncate">
                        {session.user.email}
                      </div>
                    </div>
                    <div className="my-1 border-t border-slate-100" />
                    <Link
                      href="/account"
                      onClick={() => setIsAccountOpen(false)}
                      className="flex items-center gap-2 px-2.5 py-2 text-sm rounded-lg text-slate-700 hover:bg-slate-50 hover:text-[#1E73BE] transition-colors"
                    >
                      <UserIcon className="size-4" />
                      My Account
                    </Link>
                    <Link
                      href="/account/orders"
                      onClick={() => setIsAccountOpen(false)}
                      className="flex items-center gap-2 px-2.5 py-2 text-sm rounded-lg text-slate-700 hover:bg-slate-50 hover:text-[#1E73BE] transition-colors"
                    >
                      <Package className="size-4" />
                      Order History
                    </Link>
                    <Link
                      href="/account/wishlist"
                      onClick={() => setIsAccountOpen(false)}
                      className="flex items-center gap-2 px-2.5 py-2 text-sm rounded-lg text-slate-700 hover:bg-slate-50 hover:text-[#1E73BE] transition-colors"
                    >
                      <Heart className="size-4" />
                      Saved Wishlist ({wishlist.length})
                    </Link>
                    {isStaffOrAdmin && (
                      <Link
                        href="/admin"
                        onClick={() => setIsAccountOpen(false)}
                        className="flex items-center gap-2 px-2.5 py-2 text-sm rounded-lg text-[#1E73BE] font-semibold hover:bg-blue-50/70 transition-colors"
                      >
                        <ShieldCheck className="size-4 text-[#1E73BE]" />
                        Admin Portal
                      </Link>
                    )}
                    <div className="my-1 border-t border-slate-100" />
                    <button
                      type="button"
                      onClick={() => {
                        setIsAccountOpen(false);
                        signOut();
                      }}
                      className="w-full flex items-center gap-2 px-2.5 py-2 text-sm rounded-lg text-rose-600 hover:bg-rose-50 transition-colors cursor-pointer"
                    >
                      <LogOut className="size-4" />
                      Sign Out
                    </button>
                  </div>
                </div>
              )}
            </div>
          ) : (
            <button
              type="button"
              onClick={() => setIsAuthModalOpen(true)}
              className="flex items-center gap-1.5 py-1.5 px-3 rounded-full hover:bg-slate-100 text-slate-700 text-sm font-semibold transition-colors cursor-pointer"
            >
              <UserIcon className="size-5" />
              <span className="hidden md:inline">Account</span>
            </button>
          )}

          {/* Cart Trigger */}
          <button
            type="button"
            onClick={() => setIsCartOpen(true)}
            className="flex items-center gap-2 py-1.5 px-3.5 rounded-full bg-slate-50 border border-slate-200 hover:border-[#1E73BE] hover:bg-emerald-50/40 text-slate-800 text-sm font-bold transition-all relative active:scale-[0.97] cursor-pointer"
          >
            <div className="relative">
              <ShoppingCart className="size-5 text-[#1E73BE]" />
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2.5 size-4 bg-[#1E73BE] text-white text-[10px] font-black rounded-full flex items-center justify-center shadow-sm">
                  {cartCount}
                </span>
              )}
            </div>
            <span className="hidden sm:inline">Cart</span>
          </button>

          {/* Mobile Menu Hamburger */}
          <Sheet open={isMobileNavOpen} onOpenChange={setIsMobileNavOpen}>
            <SheetTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className="lg:hidden text-slate-700 size-9 rounded-full"
              >
                <Menu className="size-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="w-80 p-6 flex flex-col justify-between">
              <div>
                <SheetHeader className="mb-6">
                  <SheetTitle className="text-left font-black text-xl text-[#1E73BE] flex items-center gap-2">
                    <div className="relative size-8 rounded-lg overflow-hidden shrink-0 border border-emerald-950/10">
                      <Image
                        src="/logo.png"
                        alt="Zenith Energy Enzymes"
                        fill
                        className="object-contain"
                      />
                    </div>
                  </SheetTitle>
                </SheetHeader>

                <div className="flex flex-col gap-3 font-semibold text-slate-700">
                  <Link
                    href="/"
                    onClick={() => setIsMobileNavOpen(false)}
                    className="py-2.5 px-3 rounded-lg hover:bg-slate-100"
                  >
                    Home
                  </Link>

                  {/* Mobile Categories Links */}
                  <div className="py-2 px-3 rounded-xl bg-slate-50 border border-slate-100 space-y-2">
                    <span className="text-[10px] uppercase font-bold tracking-wider text-slate-400">
                      Categories &amp; Programs
                    </span>
                    <div className="flex flex-col gap-1.5 pl-1 text-sm font-medium">
                      <Link
                        href="/shop?division=agro"
                        onClick={() => setIsMobileNavOpen(false)}
                        className="text-slate-800 hover:text-[#1E73BE] flex items-center gap-2 py-1"
                      >
                        <Leaf className="size-3.5 text-[#1E73BE]" />
                        <span>Enzymes Agro</span>
                      </Link>
                      <Link
                        href="/shop?division=envirotech"
                        onClick={() => setIsMobileNavOpen(false)}
                        className="text-slate-800 hover:text-[#1E73BE] flex items-center gap-2 py-1"
                      >
                        <Fuel className="size-3.5 text-blue-600" />
                        <span>Enzymes EnviroTech</span>
                      </Link>
                      <Link
                        href="/shop?division=nutrition"
                        onClick={() => setIsMobileNavOpen(false)}
                        className="text-slate-800 hover:text-[#1E73BE] flex items-center gap-2 py-1"
                      >
                        <HeartPulse className="size-3.5 text-rose-600" />
                        <span>Enzymes Nutrition</span>
                      </Link>
                      <Link
                        href="/shop?division=personal-care"
                        onClick={() => setIsMobileNavOpen(false)}
                        className="text-slate-800 hover:text-[#1E73BE] flex items-center gap-2 py-1"
                      >
                        <Sparkles className="size-3.5 text-purple-600" />
                        <span>Enzymes Personal-Care</span>
                      </Link>
                    </div>
                  </div>

                  <Link
                    href="/shop"
                    onClick={() => setIsMobileNavOpen(false)}
                    className="py-2.5 px-3 rounded-lg hover:bg-slate-100"
                  >
                    All Products
                  </Link>
                  <Link
                    href="/programs"
                    onClick={() => setIsMobileNavOpen(false)}
                    className="py-2.5 px-3 rounded-lg hover:bg-slate-100"
                  >
                    Programs
                  </Link>
                  <Link
                    href="/about"
                    onClick={() => setIsMobileNavOpen(false)}
                    className="py-2.5 px-3 rounded-lg hover:bg-slate-100"
                  >
                    About Us
                  </Link>
                  <Link
                    href="/track-order"
                    onClick={() => setIsMobileNavOpen(false)}
                    className="py-2.5 px-3 rounded-lg hover:bg-slate-100"
                  >
                    Track Order
                  </Link>
                  <Link
                    href="/distributors"
                    onClick={() => setIsMobileNavOpen(false)}
                    className="py-2.5 px-3 rounded-lg hover:bg-slate-100 text-[#1E73BE]"
                  >
                    Become a Distributor
                  </Link>
                  <Link
                    href="/contact"
                    onClick={() => setIsMobileNavOpen(false)}
                    className="py-2.5 px-3 rounded-lg hover:bg-slate-100"
                  >
                    Contact Us
                  </Link>
                  {isStaffOrAdmin && (
                    <Link
                      href="/admin"
                      onClick={() => setIsMobileNavOpen(false)}
                      className="py-2.5 px-3 rounded-lg hover:bg-slate-100 text-[#1E73BE] font-bold"
                    >
                      Admin Portal
                    </Link>
                  )}
                </div>
              </div>

              <div className="pt-6 border-t border-slate-100 text-xs text-slate-400">
                <p className="font-semibold text-slate-700">Zenith Energy Enzymes Inc.</p>
                <p>Abuja, Nigeria</p>
                <p className="mt-1">+234 803 349 2090</p>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
