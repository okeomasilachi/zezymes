"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Search,
  ShoppingCart,
  User as UserIcon,
  Heart,
  ChevronDown,
  Menu,
  Sprout,
  LogOut,
  ShieldCheck,
  Package,
  Leaf,
  Fuel,
  HeartPulse,
  Sparkles,
  ArrowRight,
} from "lucide-react";
import { useStore } from "@/context/store-context";
import { useSession, signOut } from "@/lib/auth-client";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";

export function Navbar() {
  const router = useRouter();
  const { cartCount, setIsCartOpen, setIsAuthModalOpen, wishlist } = useStore();
  const { data: session } = useSession();
  const [searchInput, setSearchInput] = useState("");
  const [isMobileNavOpen, setIsMobileNavOpen] = useState(false);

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
          <div className="relative size-11 rounded-xl overflow-hidden bg-white shadow-xs border border-emerald-950/10 transition-transform group-hover:scale-105">
            <Image
              src="/logo.png"
              alt="Zenith Energy Enzymes Logo"
              fill
              priority
              className="object-contain p-0.5"
            />
          </div>
          <div className="flex flex-col">
            <span className="text-xl font-black tracking-tight text-[#003d29] leading-none">
              ZèE <span className="text-emerald-600">Enzymes</span>
            </span>
            <span className="text-[10px] font-bold text-slate-500 tracking-wider uppercase mt-0.5">
              Agriculture Powered by Nature
            </span>
          </div>
        </Link>

        {/* Desktop Navigation Links */}
        <nav className="hidden lg:flex items-center gap-7 text-sm font-semibold text-slate-700">
          {/* Categories Dropdown */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <button className="flex items-center gap-1.5 hover:text-[#003d29] transition-colors py-1 outline-none">
                <span>Categories</span>
                <ChevronDown className="size-4 opacity-60" />
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start" className="w-72 p-2 rounded-2xl border border-slate-100 shadow-xl bg-white/95 backdrop-blur-md">
              <DropdownMenuLabel className="text-[10px] uppercase text-slate-400 font-bold tracking-wider px-3 py-1.5">
                Our Programs
              </DropdownMenuLabel>
              <DropdownMenuItem asChild>
                <Link
                  href="/shop?division=agro"
                  className="group flex items-center gap-3 p-2 rounded-xl cursor-pointer hover:bg-slate-50 transition-colors"
                >
                  <div className="size-8 rounded-full bg-emerald-50 text-emerald-700 flex items-center justify-center shrink-0 border border-emerald-100/80 group-hover:bg-emerald-600 group-hover:text-white transition-colors">
                    <Leaf className="size-4" />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-xs font-bold text-slate-800 group-hover:text-[#003d29] transition-colors">
                      Enzymes Agro
                    </span>
                    <span className="text-[10px] text-slate-400 font-medium">
                      Agriculture &amp; Soil Bio-Tech
                    </span>
                  </div>
                </Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                <Link
                  href="/shop?division=envirotech"
                  className="group flex items-center gap-3 p-2 rounded-xl cursor-pointer hover:bg-slate-50 transition-colors"
                >
                  <div className="size-8 rounded-full bg-blue-50 text-blue-700 flex items-center justify-center shrink-0 border border-blue-100/80 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                    <Fuel className="size-4" />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-xs font-bold text-slate-800 group-hover:text-[#003d29] transition-colors">
                      Enzymes EnviroTech
                    </span>
                    <span className="text-[10px] text-slate-400 font-medium">
                      Oilfield &amp; Hydrocarbon Ecology
                    </span>
                  </div>
                </Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                <Link
                  href="/shop?division=nutrition"
                  className="group flex items-center gap-3 p-2 rounded-xl cursor-pointer hover:bg-slate-50 transition-colors"
                >
                  <div className="size-8 rounded-full bg-rose-50 text-rose-700 flex items-center justify-center shrink-0 border border-rose-100/80 group-hover:bg-rose-600 group-hover:text-white transition-colors">
                    <HeartPulse className="size-4" />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-xs font-bold text-slate-800 group-hover:text-[#003d29] transition-colors">
                      Enzymes Nutrition
                    </span>
                    <span className="text-[10px] text-slate-400 font-medium">
                      Cellular Longevity &amp; CoQ10
                    </span>
                  </div>
                </Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                <Link
                  href="/shop?division=personal-care"
                  className="group flex items-center gap-3 p-2 rounded-xl cursor-pointer hover:bg-slate-50 transition-colors"
                >
                  <div className="size-8 rounded-full bg-purple-50 text-purple-700 flex items-center justify-center shrink-0 border border-purple-100/80 group-hover:bg-purple-600 group-hover:text-white transition-colors">
                    <Sparkles className="size-4" />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-xs font-bold text-slate-800 group-hover:text-[#003d29] transition-colors">
                      Enzymes Personal &amp; Pet Care
                    </span>
                    <span className="text-[10px] text-slate-400 font-medium">
                      Non-Toxic Pet &amp; Dermal Hygiene
                    </span>
                  </div>
                </Link>
              </DropdownMenuItem>
              <DropdownMenuSeparator className="my-1.5" />
              <DropdownMenuItem asChild>
                <Link
                  href="/shop"
                  className="group flex items-center justify-between p-2 rounded-xl cursor-pointer font-bold text-xs text-[#003d29] hover:bg-emerald-50/60 transition-colors"
                >
                  <span className="font-extrabold">Explore All Products</span>
                  <div className="size-6 rounded-full bg-[#003d29]/10 group-hover:bg-[#003d29] group-hover:text-white flex items-center justify-center transition-colors">
                    <ArrowRight className="size-3" />
                  </div>
                </Link>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          <Link href="/shop?filter=deals" className="hover:text-[#003d29] transition-colors">
            Deals
          </Link>
          <Link href="/shop?sort=newest" className="hover:text-[#003d29] transition-colors">
            What&apos;s New
          </Link>
          <Link href="/programs" className="hover:text-[#003d29] transition-colors">
            Programs
          </Link>
          <Link href="/about" className="hover:text-[#003d29] transition-colors">
            About Us
          </Link>
          <Link href="/contact" className="hover:text-[#003d29] transition-colors">
            Contact
          </Link>
        </nav>

        {/* Search Bar matching Reference UI */}
        <div className="flex-1 max-w-xs md:max-w-md mx-2">
          <form onSubmit={handleSearchSubmit} className="relative w-full">
            <input
              type="text"
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              placeholder="Search Product..."
              className="w-full h-10 pl-4 pr-10 text-sm bg-slate-50 border border-slate-200 rounded-full focus:outline-none focus:ring-2 focus:ring-[#003d29]/20 focus:border-[#003d29] transition-all placeholder:text-slate-400"
            />
            <button
              type="submit"
              className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-[#003d29] transition-colors"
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
              <span className="absolute top-1.5 right-1.5 size-2 bg-emerald-600 rounded-full" />
            )}
          </Link>

          {/* Account Trigger */}
          {session ? (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button className="flex items-center gap-1.5 py-1.5 px-3 rounded-full hover:bg-slate-100 text-slate-800 text-sm font-semibold transition-colors">
                  <div className="size-7 rounded-full bg-[#003d29] text-white flex items-center justify-center text-xs font-bold">
                    {session.user.name.charAt(0).toUpperCase()}
                  </div>
                  <span className="hidden md:inline max-w-[90px] truncate">
                    {session.user.name}
                  </span>
                  <ChevronDown className="size-3.5 opacity-60" />
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56 p-2 rounded-xl">
                <DropdownMenuLabel className="font-medium text-xs text-slate-400">
                  Signed in as <br />
                  <span className="font-bold text-slate-800 text-sm">
                    {session.user.email}
                  </span>
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem asChild>
                  <Link href="/account" className="cursor-pointer py-2">
                    <UserIcon className="size-4 mr-2" />
                    My Account
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link href="/account/orders" className="cursor-pointer py-2">
                    <Package className="size-4 mr-2" />
                    Order History
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link href="/admin" className="cursor-pointer py-2 text-emerald-800 font-semibold">
                    <ShieldCheck className="size-4 mr-2 text-emerald-700" />
                    Admin Portal
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem
                  onClick={() => signOut()}
                  className="cursor-pointer py-2 text-rose-600 focus:text-rose-600"
                >
                  <LogOut className="size-4 mr-2" />
                  Sign Out
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <button
              onClick={() => setIsAuthModalOpen(true)}
              className="flex items-center gap-1.5 py-1.5 px-3 rounded-full hover:bg-slate-100 text-slate-700 text-sm font-semibold transition-colors"
            >
              <UserIcon className="size-5" />
              <span className="hidden md:inline">Account</span>
            </button>
          )}

          {/* Cart Trigger */}
          <button
            onClick={() => setIsCartOpen(true)}
            className="flex items-center gap-2 py-1.5 px-3.5 rounded-full bg-slate-50 border border-slate-200 hover:border-[#003d29] hover:bg-emerald-50/40 text-slate-800 text-sm font-bold transition-all relative active:scale-[0.97]"
          >
            <div className="relative">
              <ShoppingCart className="size-5 text-[#003d29]" />
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2.5 size-4 bg-[#003d29] text-white text-[10px] font-black rounded-full flex items-center justify-center shadow-sm">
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
                  <SheetTitle className="text-left font-black text-xl text-[#003d29] flex items-center gap-2">
                    <div className="relative size-8 rounded-lg overflow-hidden shrink-0 border border-emerald-950/10">
                      <Image
                        src="/logo.png"
                        alt="Zenith Energy Enzymes"
                        fill
                        className="object-contain"
                      />
                    </div>
                    ZèE Enzymes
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
                    className="py-2.5 px-3 rounded-lg hover:bg-slate-100 text-[#003d29]"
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
                  <Link
                    href="/admin"
                    onClick={() => setIsMobileNavOpen(false)}
                    className="py-2.5 px-3 rounded-lg hover:bg-slate-100 text-emerald-800 font-bold"
                  >
                    Admin Portal
                  </Link>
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
