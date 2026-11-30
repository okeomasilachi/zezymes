"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Star,
  Plus,
  Minus,
  Truck,
  RotateCcw,
  ShieldCheck,
  ChevronRight,
  Heart,
  Share2,
} from "lucide-react";
import { useStore } from "@/context/store-context";
import { useSession } from "@/lib/auth-client";
import { formatNaira } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { toast } from "sonner";

export function ProductDetailView({ product, relatedProducts }: { product: any; relatedProducts?: any[] }) {
  const router = useRouter();
  const { addToCart, toggleWishlist, isInWishlist, setIsAuthModalOpen } = useStore();
  const { data: session } = useSession();

  const [selectedVariant, setSelectedVariant] = useState(
    product.variants && product.variants.length > 0 ? product.variants[0] : null
  );
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [reviews, setReviews] = useState<any[]>(product.reviews || []);
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewTitle, setReviewTitle] = useState("");
  const [reviewComment, setReviewComment] = useState("");
  const [submittingReview, setSubmittingReview] = useState(false);
  const inWishlist = isInWishlist(product.id);

  const handleSubmitReview = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!session) {
      setIsAuthModalOpen(true);
      return;
    }
    if (!reviewComment.trim()) {
      toast.error("Please write a short review comment.");
      return;
    }
    setSubmittingReview(true);
    try {
      const res = await fetch("/api/account/reviews", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          productId: product.id,
          rating: reviewRating,
          title: reviewTitle.trim() || undefined,
          comment: reviewComment.trim(),
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        toast.error(data.error || "Could not submit review.");
      } else {
        setReviews((prev) => [data, ...prev]);
        setReviewTitle("");
        setReviewComment("");
        setReviewRating(5);
        toast.success("Thank you! Your review has been published.");
      }
    } catch {
      toast.error("Network error while submitting review.");
    } finally {
      setSubmittingReview(false);
    }
  };

  const images =
    product.images && product.images.length > 0
      ? product.images
      : [
          {
            url: "/images/products/agric-zyme-3x.jpeg",
            alt: product.name,
          },
        ];

  const currentPrice = selectedVariant ? selectedVariant.price : product.basePrice;
  const currentImage = images[selectedImageIndex] || images[0];

  const handleBuyNow = () => {
    addToCart(product, selectedVariant, quantity);
    router.push("/checkout");
  };

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Breadcrumb Navigation matching Reference A */}
      <nav className="flex items-center gap-1.5 text-xs text-slate-400 mb-8 font-medium">
        <Link href="/" className="hover:text-slate-800">
          Home
        </Link>
        <ChevronRight className="size-3" />
        <Link href="/shop" className="hover:text-slate-800">
          Shop
        </Link>
        <ChevronRight className="size-3" />
        {product.division && (
          <>
            <Link
              href={`/shop?division=${product.division.slug}`}
              className="hover:text-slate-800"
            >
              {product.division.name}
            </Link>
            <ChevronRight className="size-3" />
          </>
        )}
        {product.category && (
          <>
            <Link
              href={`/shop?category=${product.category.slug}`}
              className="hover:text-slate-800"
            >
              {product.category.name}
            </Link>
            <ChevronRight className="size-3" />
          </>
        )}
        <span className="text-slate-800 font-bold truncate max-w-xs">
          {product.name}
        </span>
      </nav>

      {/* Main Two-Column Product Section */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* Left Column: Image Gallery matching Reference A */}
        <div className="lg:col-span-6 space-y-4">
          {/* Main Large Image Container */}
          <div className="relative w-full aspect-square rounded-3xl bg-[#F8F9FA] border border-slate-100 overflow-hidden flex items-center justify-center p-8 shadow-xs">
            {/* Top Right Action Icons */}
            <div className="absolute top-4 right-4 z-10 flex items-center gap-2">
              <button
                onClick={() => toggleWishlist(product.id)}
                className="size-10 rounded-full bg-white/90 hover:bg-white flex items-center justify-center text-slate-500 hover:text-rose-500 shadow-sm transition-colors"
                title="Save to Wishlist"
              >
                <Heart
                  className={`size-5 ${
                    inWishlist ? "fill-rose-500 text-rose-500" : ""
                  }`}
                />
              </button>
              <button
                onClick={() => {
                  navigator.clipboard.writeText(window.location.href);
                  toast.success("Product link copied to clipboard!");
                }}
                className="size-10 rounded-full bg-white/90 hover:bg-white flex items-center justify-center text-slate-500 hover:text-slate-900 shadow-sm transition-colors"
                title="Share Product"
              >
                <Share2 className="size-5" />
              </button>
            </div>

            <Image
              src={currentImage.url}
              alt={currentImage.alt || product.name}
              fill
              priority
              className="object-contain p-4 transition-transform duration-300"
            />
          </div>

          {/* Thumbnails Row matching Reference A */}
          {images.length > 1 && (
            <div className="flex items-center gap-3 overflow-x-auto pb-2">
              {images.map((img: any, idx: number) => (
                <button
                  key={idx}
                  onClick={() => setSelectedImageIndex(idx)}
                  className={`relative size-20 rounded-2xl overflow-hidden bg-[#F8F9FA] border-2 transition-all shrink-0 p-1 ${
                    selectedImageIndex === idx
                      ? "border-[#1E73BE] shadow-sm scale-102"
                      : "border-slate-200/80 hover:border-slate-300 opacity-70 hover:opacity-100"
                  }`}
                >
                  <Image
                    src={img.url}
                    alt={img.alt || `Thumbnail ${idx}`}
                    fill
                    className="object-contain p-1"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Right Column: Product Info & Actions matching Reference A */}
        <div className="lg:col-span-6 space-y-5">
          <div>
            <h1 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight leading-tight">
              {product.name}
            </h1>
            <p className="text-sm text-slate-500 mt-2 leading-relaxed">
              {product.shortDescription}
            </p>

            {/* Rating Stars matching Reference A */}
            <div className="flex items-center gap-2 mt-3">
              <div className="flex text-[#008450]">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className="size-4 fill-[#008450] text-[#008450]"
                  />
                ))}
              </div>
              <span className="text-xs font-semibold text-slate-400">
                ({Math.max(reviews.length, product.reviewCount || 0) || 1} reviews)
              </span>
            </div>
          </div>

          <Separator className="bg-slate-100" />

          {/* Price display matching Reference A */}
          <div className="space-y-1">
            <div className="flex items-baseline gap-3">
              <span className="text-3xl font-black text-slate-900">
                {formatNaira(currentPrice)}
              </span>
              <span className="text-sm text-slate-400 font-semibold">
                or {formatNaira(Math.round(currentPrice / 3))}/month
              </span>
            </div>
            <p className="text-xs text-slate-400 font-medium">
              Suggested payments with verified distributor volume terms
            </p>
          </div>

          <Separator className="bg-slate-100" />

          {/* Variant Selector matching "Choose a Color" from Reference A */}
          {product.variants && product.variants.length > 0 && (
            <div className="space-y-3">
              <span className="text-xs font-bold text-slate-900 uppercase tracking-wider block">
                Choose a Size / Package:
              </span>
              <div className="flex flex-wrap gap-2.5">
                {product.variants.map((v: any) => {
                  const isSelected = selectedVariant?.id === v.id;
                  return (
                    <button
                      key={v.id}
                      onClick={() => setSelectedVariant(v)}
                      className={`px-4 py-2 rounded-full text-xs font-bold transition-all border flex items-center gap-2 ${
                        isSelected
                          ? "border-[#1E73BE] bg-[#1E73BE] text-white shadow-xs"
                          : "border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:bg-slate-50"
                      }`}
                    >
                      <span>{v.name}</span>
                      <span className="opacity-80 text-[10px]">
                        ({formatNaira(v.price)})
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          <Separator className="bg-slate-100" />

          {/* Quantity Controls & Stock Warning matching Reference A */}
          <div className="flex items-center gap-6">
            {/* Stepper matching Reference A pill */}
            <div className="flex items-center gap-3 bg-[#F3F4F6] rounded-full px-4 py-2 border border-slate-200/60">
              <button
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="size-6 rounded-full flex items-center justify-center text-slate-600 hover:text-slate-900 hover:bg-white transition-colors active:scale-90"
              >
                <Minus className="size-3.5" />
              </button>
              <span className="text-sm font-bold text-slate-900 w-6 text-center select-none">
                {quantity}
              </span>
              <button
                onClick={() => setQuantity(quantity + 1)}
                className="size-6 rounded-full flex items-center justify-center text-slate-600 hover:text-slate-900 hover:bg-white transition-colors active:scale-90"
              >
                <Plus className="size-3.5" />
              </button>
            </div>

            {/* Stock scarcity label */}
            <div className="text-xs">
              <span className="font-extrabold text-[#e67e22]">
                Only 12 Items Left!
              </span>{" "}
              <span className="text-slate-400 font-medium">Don&apos;t miss it</span>
            </div>
          </div>

          {/* Action Buttons matching Reference A */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
            <Button
              onClick={handleBuyNow}
              className="h-12 rounded-full bg-[#1E73BE] hover:bg-[#185ea0] text-white font-bold text-sm shadow-md active:scale-[0.98] transition-transform"
            >
              Buy Now
            </Button>
            <Button
              onClick={() => addToCart(product, selectedVariant, quantity)}
              variant="outline"
              className="h-12 rounded-full border-2 border-[#1E73BE] text-[#1E73BE] hover:bg-emerald-50/50 font-bold text-sm active:scale-[0.98] transition-transform"
            >
              Add to Cart
            </Button>
          </div>

          {/* Delivery & Return Information Cards matching Reference A */}
          <div className="rounded-2xl border border-slate-200 bg-white overflow-hidden text-xs divide-y divide-slate-100 mt-6 shadow-2xs">
            <div className="p-4 flex items-start gap-3">
              <Truck className="size-5 text-[#e67e22] shrink-0 mt-0.5" />
              <div>
                <p className="font-bold text-slate-900">Free Delivery</p>
                <p className="text-slate-500 mt-0.5">
                  Free delivery within Abuja on orders above ₦30,000. Nationwide courier dispatched in 24-48 hours.
                </p>
              </div>
            </div>
            <div className="p-4 flex items-start gap-3">
              <RotateCcw className="size-5 text-[#e67e22] shrink-0 mt-0.5" />
              <div>
                <p className="font-bold text-slate-900">Guaranteed Fresh Quality</p>
                <p className="text-slate-500 mt-0.5">
                  Direct from manufacturer seals with 100% biological enzyme potency guarantee.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs Below Product Detail */}
      <div className="mt-16 pt-8 border-t border-slate-200">
        <Tabs defaultValue="description" className="w-full">
          <TabsList className="grid grid-cols-4 max-w-xl mb-8">
            <TabsTrigger value="description" className="font-bold text-xs sm:text-sm">
              Description
            </TabsTrigger>
            <TabsTrigger value="guide" className="font-bold text-xs sm:text-sm">
              Application Guide
            </TabsTrigger>
            <TabsTrigger value="benefits" className="font-bold text-xs sm:text-sm">
              Benefits
            </TabsTrigger>
            <TabsTrigger value="reviews" className="font-bold text-xs sm:text-sm">
              Reviews ({Math.max(reviews.length, product.reviewCount || 0) || 1})
            </TabsTrigger>
          </TabsList>

          <TabsContent value="description" className="space-y-4 text-slate-700 leading-relaxed text-sm max-w-3xl">
            <h3 className="text-lg font-bold text-slate-900">Product Overview</h3>
            <p className="whitespace-pre-line">{product.description}</p>

            {product.packageContents && product.packageContents.length > 0 && (
              <div className="p-4 rounded-xl bg-emerald-50/50 border border-emerald-100 space-y-2">
                <h4 className="font-bold text-[#1E73BE] text-sm">Package Contents</h4>
                <ul className="space-y-1.5">
                  {product.packageContents.map((item: string, idx: number) => (
                    <li key={idx} className="flex items-start gap-2 text-xs sm:text-sm text-slate-800">
                      <span className="text-[#1E73BE] font-bold shrink-0">✓</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {product.includedSeeds && product.includedSeeds.length > 0 && (
              <div className="p-4 rounded-xl bg-amber-50/50 border border-amber-200 space-y-2">
                <h4 className="font-bold text-amber-900 text-sm">Included Vegetable Seed Varieties</h4>
                <div className="flex flex-wrap gap-2">
                  {product.includedSeeds.map((seed: string, idx: number) => (
                    <span key={idx} className="px-3 py-1 rounded-full bg-white border border-amber-300 text-amber-900 text-xs font-semibold shadow-2xs">
                      🌱 {seed}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {product.targetAudience && product.targetAudience.length > 0 && (
              <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-1.5 text-xs sm:text-sm">
                <h4 className="font-bold text-slate-900">Target Audience &amp; Suitable Environments</h4>
                <div className="flex flex-wrap gap-1.5">
                  {product.targetAudience.map((aud: string, idx: number) => (
                    <span key={idx} className="px-2.5 py-0.5 rounded-md bg-white border border-slate-200 text-slate-700 text-xs">
                      {aud}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {product.uses && (
              <div className="pt-2">
                <h4 className="font-bold text-slate-900 text-sm mb-1">Uses &amp; Target Applications</h4>
                <p className="text-slate-600">{product.uses}</p>
              </div>
            )}
            <p className="pt-2 text-xs text-slate-500 border-t border-slate-100">
              ZèE ENZYMES · Agriculture Powered by Nature · When Results Matter. Manufactured under certified biological quality standards.
            </p>
          </TabsContent>

          <TabsContent value="guide" className="space-y-4 text-slate-700 text-sm max-w-3xl">
            <h3 className="text-lg font-bold text-slate-900">How to Use &amp; Application Instructions</h3>
            
            {product.howToUse && (
              <div className="p-4 rounded-xl bg-emerald-50/50 border border-emerald-100 space-y-1">
                <p className="font-bold text-[#1E73BE]">Step-by-Step Instructions:</p>
                <p className="text-slate-700 text-xs sm:text-sm leading-relaxed">{product.howToUse}</p>
              </div>
            )}

            {product.applicationMethod && (
              <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 text-xs sm:text-sm">
                <p className="font-bold text-slate-900">Application Method:</p>
                <p className="text-slate-600 mt-0.5">{product.applicationMethod}</p>
              </div>
            )}

            {product.howOftenToApply && (
              <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 text-xs sm:text-sm">
                <p className="font-bold text-slate-900">How Often to Apply:</p>
                <p className="text-slate-600 mt-0.5">{product.howOftenToApply}</p>
              </div>
            )}

            {product.seasonalRecommendations && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                {product.seasonalRecommendations.wetSeason && (
                  <div className="p-3.5 rounded-xl bg-blue-50/50 border border-blue-100">
                    <p className="font-bold text-blue-900 text-xs uppercase tracking-wider">Wet Season Recommendation</p>
                    <p className="text-slate-700 text-xs mt-1">{product.seasonalRecommendations.wetSeason}</p>
                  </div>
                )}
                {product.seasonalRecommendations.drySeason && (
                  <div className="p-3.5 rounded-xl bg-amber-50/50 border border-amber-100">
                    <p className="font-bold text-amber-900 text-xs uppercase tracking-wider">Dry Season Recommendation</p>
                    <p className="text-slate-700 text-xs mt-1">{product.seasonalRecommendations.drySeason}</p>
                  </div>
                )}
              </div>
            )}

            <div className="text-xs text-slate-500 pt-2 border-t border-slate-100 flex flex-wrap gap-4">
              <span>SKU: {product.sku}</span>
              <span>Package Size: {product.packageSizes || "Standard Pack"}</span>
              <span>Nationwide Delivery: Available</span>
            </div>
          </TabsContent>

          <TabsContent value="benefits" className="space-y-4 text-slate-700 text-sm max-w-3xl">
            <h3 className="text-lg font-bold text-slate-900">Verified Benefits</h3>
            {product.benefits && product.benefits.length > 0 ? (
              <ul className="space-y-2.5">
                {product.benefits.map((b: string, i: number) => (
                  <li key={i} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700">
                    <span className="size-5 rounded-full bg-emerald-100 text-[#1E73BE] font-bold flex items-center justify-center text-xs shrink-0 mt-0.5">
                      ✓
                    </span>
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-xs text-slate-500">
                Improves yield, enriches soil nutrients, restores degraded land, and boosts farmer profitability.
              </p>
            )}
          </TabsContent>

          <TabsContent value="reviews" className="space-y-6 max-w-3xl">
            <h3 className="text-lg font-bold text-slate-900">Verified Customer Reviews</h3>

            {/* Write a Review Form */}
            <div className="p-5 rounded-2xl border border-slate-200 bg-slate-50/60 space-y-4">
              <div className="flex items-center justify-between">
                <h4 className="text-sm font-bold text-slate-900">Write a Product Review</h4>
                {!session && (
                  <Button
                    type="button"
                    size="sm"
                    variant="outline"
                    onClick={() => setIsAuthModalOpen(true)}
                    className="rounded-full text-xs h-8 font-bold"
                  >
                    Sign In to Review
                  </Button>
                )}
              </div>

              {session ? (
                <form onSubmit={handleSubmitReview} className="space-y-3">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-slate-700">Your Rating:</span>
                    <div className="flex items-center gap-1">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button
                          key={star}
                          type="button"
                          onClick={() => setReviewRating(star)}
                          aria-label={`Rate ${star} star${star > 1 ? "s" : ""}`}
                          className="p-0.5 cursor-pointer"
                        >
                          <Star
                            className={`size-5 transition-colors ${
                              star <= reviewRating
                                ? "fill-[#008450] text-[#008450]"
                                : "text-slate-300"
                            }`}
                          />
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-1">
                    <Label htmlFor="review-title" className="text-xs font-bold text-slate-700">
                      Review Title (Optional)
                    </Label>
                    <Input
                      id="review-title"
                      value={reviewTitle}
                      onChange={(e) => setReviewTitle(e.target.value)}
                      placeholder="e.g. Fast germination and stronger leaves"
                    />
                  </div>

                  <div className="space-y-1">
                    <Label htmlFor="review-comment" className="text-xs font-bold text-slate-700">
                      Your Experience *
                    </Label>
                    <Textarea
                      id="review-comment"
                      required
                      value={reviewComment}
                      onChange={(e) => setReviewComment(e.target.value)}
                      placeholder="Share how this formulation performed on your farm or facility..."
                      rows={3}
                    />
                  </div>

                  <Button
                    type="submit"
                    disabled={submittingReview}
                    className="h-10 px-6 rounded-full bg-[#1E73BE] hover:bg-[#185ea0] text-white font-bold text-xs"
                  >
                    {submittingReview ? "Publishing..." : "Submit Review"}
                  </Button>
                </form>
              ) : (
                <p className="text-xs text-slate-500">
                  Sign in to your Zenith customer account to rate this formulation and share verified field results.
                </p>
              )}
            </div>

            <div className="space-y-3">
              {reviews.length > 0 ? (
                reviews.map((rev) => (
                  <div key={rev.id} className="p-4 rounded-xl border border-slate-100 bg-white space-y-1.5">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-sm text-slate-900">
                        {rev.authorName || "Verified Customer"}
                      </span>
                      <div className="flex text-[#008450]">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            className={`size-3.5 ${
                              i < (rev.rating || 5)
                                ? "fill-[#008450] text-[#008450]"
                                : "text-slate-200"
                            }`}
                          />
                        ))}
                      </div>
                    </div>
                    {rev.title && (
                      <p className="text-xs font-bold text-slate-800">{rev.title}</p>
                    )}
                    <p className="text-xs text-slate-600">{rev.comment}</p>
                  </div>
                ))
              ) : (
                <div className="p-4 rounded-xl border border-slate-100 bg-white">
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-bold text-sm text-slate-900">Verified Commercial Grower</span>
                    <div className="flex text-[#008450]">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="size-3.5 fill-[#008450] text-[#008450]" />
                      ))}
                    </div>
                  </div>
                  <p className="text-xs text-slate-600">
                    Exceptional results in vegetative vitality, rapid root establishment, and pest resistance within two weeks. When results matter, ZèE delivers!
                  </p>
                </div>
              )}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
