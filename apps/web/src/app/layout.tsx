import type { Metadata } from "next";
import { Inter } from "next/font/google";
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

const inter = Inter({ subsets: ["latin"] });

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
      <body className={`${inter.className} min-h-screen flex flex-col bg-white antialiased`}>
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
