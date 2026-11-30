"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { toast } from "sonner";
import { useSession } from "@/lib/auth-client";

export interface CartItem {
  id: string; // `${productId}-${variantId || 'base'}`
  productId: string;
  variantId?: string;
  name: string;
  variantName?: string;
  price: number;
  image: string;
  quantity: number;
}

interface StoreContextType {
  cart: CartItem[];
  addToCart: (product: any, variant?: any, quantity?: number) => void;
  removeFromCart: (itemId: string) => void;
  updateQuantity: (itemId: string, quantity: number) => void;
  clearCart: () => void;
  cartCount: number;
  cartSubtotal: number;
  isCartOpen: boolean;
  setIsCartOpen: (open: boolean) => void;

  appliedCoupon: string | null;
  discountAmount: number;
  applyCoupon: (code: string) => boolean;
  removeCoupon: () => void;

  wishlist: string[];
  toggleWishlist: (productId: string) => void;
  isInWishlist: (productId: string) => boolean;

  isAuthModalOpen: boolean;
  setIsAuthModalOpen: (open: boolean) => void;
  authMode: "login" | "register";
  setAuthMode: (mode: "login" | "register") => void;

  searchQuery: string;
  setSearchQuery: (q: string) => void;
  selectedCategory: string;
  setSelectedCategory: (c: string) => void;
  selectedSort: string;
  setSelectedSort: (s: string) => void;
}

const StoreContext = createContext<StoreContextType | undefined>(undefined);

const VALID_COUPONS: Record<string, number> = {
  ZENITH10: 0.1,
  ENZYME10: 0.1,
};

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const { data: session } = useSession();
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [appliedCoupon, setAppliedCoupon] = useState<string | null>(null);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [authMode, setAuthMode] = useState<"login" | "register">("login");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedSort, setSelectedSort] = useState("newest");
  const [hydrated, setHydrated] = useState(false);

  // Load from localStorage on client mount
  useEffect(() => {
    try {
      const savedCart = localStorage.getItem("ze_cart");
      if (savedCart) setCart(JSON.parse(savedCart));

      const savedWishlist = localStorage.getItem("ze_wishlist");
      if (savedWishlist) setWishlist(JSON.parse(savedWishlist));

      const savedCoupon = localStorage.getItem("ze_coupon");
      if (savedCoupon && VALID_COUPONS[savedCoupon]) {
        setAppliedCoupon(savedCoupon);
      }
    } catch (e) {
      console.error(e);
    } finally {
      setHydrated(true);
    }
  }, []);

  // Sync wishlist from backend when logged in
  useEffect(() => {
    if (!session?.user?.id) return;
    let active = true;
    fetch("/api/account/wishlist")
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!active || !data?.items) return;
        const serverIds: string[] = data.items.map((item: any) => item.productId);
        setWishlist((prev) => Array.from(new Set([...serverIds, ...prev])));
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, [session?.user?.id]);

  // Save cart changes
  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem("ze_cart", JSON.stringify(cart));
    } catch (e) {
      console.error(e);
    }
  }, [cart, hydrated]);

  // Save wishlist changes
  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem("ze_wishlist", JSON.stringify(wishlist));
    } catch (e) {
      console.error(e);
    }
  }, [wishlist, hydrated]);

  // Save coupon changes
  useEffect(() => {
    if (!hydrated) return;
    try {
      if (appliedCoupon) {
        localStorage.setItem("ze_coupon", appliedCoupon);
      } else {
        localStorage.removeItem("ze_coupon");
      }
    } catch (e) {
      console.error(e);
    }
  }, [appliedCoupon, hydrated]);

  const addToCart = (product: any, variant?: any, quantity = 1) => {
    const variantId = variant?.id;
    const itemId = `${product.id}-${variantId || "base"}`;
    const price = variant ? variant.price : product.basePrice;
    const variantName = variant ? variant.name : undefined;
    const image =
      product.images && product.images.length > 0
        ? product.images[0].url
        : "/images/products/agric-zyme-3x.jpeg";

    setCart((prev) => {
      const existing = prev.find((item) => item.id === itemId);
      if (existing) {
        return prev.map((item) =>
          item.id === itemId
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [
        ...prev,
        {
          id: itemId,
          productId: product.id,
          variantId,
          name: product.name,
          variantName,
          price,
          image,
          quantity,
        },
      ];
    });

    toast.success(`Added ${product.name} to cart!`, {
      description: variantName ? `Selected: ${variantName}` : undefined,
    });
  };

  const removeFromCart = (itemId: string) => {
    setCart((prev) => prev.filter((item) => item.id !== itemId));
    toast.info("Item removed from cart");
  };

  const updateQuantity = (itemId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(itemId);
      return;
    }
    setCart((prev) =>
      prev.map((item) => (item.id === itemId ? { ...item, quantity } : item))
    );
  };

  const clearCart = () => {
    setCart([]);
    setAppliedCoupon(null);
  };

  const cartCount = cart.reduce((total, item) => total + item.quantity, 0);
  const cartSubtotal = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  const discountRate = appliedCoupon ? VALID_COUPONS[appliedCoupon] || 0 : 0;
  const discountAmount = Math.round(cartSubtotal * discountRate);

  const applyCoupon = (rawCode: string) => {
    const code = rawCode.trim().toUpperCase();
    if (VALID_COUPONS[code]) {
      setAppliedCoupon(code);
      toast.success(`Coupon ${code} applied! 10% discount active.`);
      return true;
    }
    toast.error("Invalid coupon code. Try ZENITH10 for 10% off.");
    return false;
  };

  const removeCoupon = () => {
    setAppliedCoupon(null);
    toast.info("Coupon removed.");
  };

  const toggleWishlist = (productId: string) => {
    setWishlist((prev) => {
      if (prev.includes(productId)) {
        toast.info("Removed from Wishlist");
        return prev.filter((id) => id !== productId);
      } else {
        toast.success("Saved to Wishlist");
        return [...prev, productId];
      }
    });

    if (session?.user?.id) {
      fetch("/api/account/wishlist/toggle", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ productId }),
      }).catch(() => {});
    }
  };

  const isInWishlist = (productId: string) => wishlist.includes(productId);

  return (
    <StoreContext.Provider
      value={{
        cart,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        cartCount,
        cartSubtotal,
        isCartOpen,
        setIsCartOpen,
        appliedCoupon,
        discountAmount,
        applyCoupon,
        removeCoupon,
        wishlist,
        toggleWishlist,
        isInWishlist,
        isAuthModalOpen,
        setIsAuthModalOpen,
        authMode,
        setAuthMode,
        searchQuery,
        setSearchQuery,
        selectedCategory,
        setSelectedCategory,
        selectedSort,
        setSelectedSort,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
}

export function useStore() {
  const context = useContext(StoreContext);
  if (!context) {
    throw new Error("useStore must be used within a StoreProvider");
  }
  return context;
}
