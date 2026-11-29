import type { Metadata } from "next";
import { Syne, DM_Sans } from "next/font/google";
import "./globals.css";
import { StoreProvider } from "@/context/store-context";
import { TopBar } from "@/components/layout/TopBar";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { CookieBanner } from "@/components/layout/CookieBanner";
import { WhatsAppButton } from "@/components/layout/WhatsAppButton";
import { CartDrawer } from "@/components/cart/CartDrawer";
import { AuthModal } from "@/components/auth/AuthModal";
import { Toaster } from "@/components/ui/sonner";

// Display / headings — geometric, precise, globally ambitious
const syne = Syne({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-syne",
  display: "swap",
});

// Body / UI — humanist, warm, legible at every size
const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-dm-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Zenith Energy Enzymes Inc. | Bio-Organic Solutions & E-Commerce",
  description:
    "Official corporate e-commerce platform for Zenith Energy Enzymes Inc. (Est. 2003). Organic liquid fertilizers, livestock bio-enzymes, aquaculture boosters, and environmental oilfield remediation.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${syne.variable} ${dmSans.variable} font-sans min-h-screen flex flex-col bg-white antialiased`}>
        <StoreProvider>
          <TopBar />
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
          <CartDrawer />
          <AuthModal />
          <CookieBanner />
          <WhatsAppButton />
          <Toaster position="top-right" richColors />
        </StoreProvider>
      </body>
    </html>
  );
}
