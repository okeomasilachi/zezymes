# Zenith Energy Enzymes - Interaction & Behavior Specification

## Overview
This document specifies all dynamic interactions, state changes, responsive behaviors, and micro-interactions reverse-engineered from https://zenithenergyenzymes.com/.

---

## 1. Top Utility Bar
- **Announcement Ticker / Info**: "Free Delivery within Abuja"
- **Contact Channels**: Direct click-to-email (`mailto:support@zenithenergyenzyme.com`) and click-to-call.
- **Social Links**: Hover effects transition opacity (1.0 -> 0.75) and color to brand accent. Links to Twitter (`@zenergyenzymes`), Instagram, Facebook, YouTube, LinkedIn.
- **Responsive Behavior**: Collapses or hides on mobile (< 768px) to conserve vertical screen space.

---

## 2. Header & Navigation Bar
- **Scroll Behavior**:
  - Sticky at top of the viewport (`position: sticky`, `top: 0`, `z-index: 50`).
  - Subtle drop shadow applied on scroll (`box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1)`).
- **Search & Category Filter**:
  - Combined select dropdown and text input.
  - Category selector: "All Category", "Organic Animal Supplement", "Organic Liquid Fertilizer", "Vegetables".
  - Submit triggers search query filter on the product catalog.
- **Account & Shopping Cart**:
  - "Login / Register" triggers the Better-Auth modal.
  - "Wishlist" toggles user saved products drawer.
  - "Cart" badge shows real-time count with interactive slide-over cart sheet.
- **Megamenu Dropdown**:
  - Hovering over "CATEGORIES" or sub-sectors displays a multi-column dropdown menu:
    - *Enzymes Agro*
    - *Enzymes Enviro-Tech*
    - *Enzymes Nutrition*
    - *Enzymes Personal Care*

---

## 3. Hero Section & Lead Capture Form
- **Headline & Tagline**:
  - Tagline: "...When Results Matter" (animated fade-in).
  - Main Title: "Zenith Energy Enzymes Group"
  - Subtitle: "Your one-stop shop for an excellent quality of life through organic, enzyme-based products."
- **Interactive Lead Capture Widget ("Request More Information")**:
  - Embedded right within the hero container.
  - Fields:
    - First Name (text input)
    - Last Name (text input)
    - Email Address (email input)
    - Phone Number (tel input)
    - Product of Interest (select dropdown: Agric Zyme 3x, AG-Zyme, Poultry Zyme, Fish Zyme, Livestock Zyme, Evergreen Zyme, Pesti Zyme, Enviro-Tech Oilfield, Life Zyme)
  - Submit Button: Royal blue/purple (`#3c05ea`), hover state brightness(1.1) and subtle scale (1.02), connected to NestJS backend `/api/leads` endpoint with toast feedback.
- **CTA Actions**:
  - "LEARN MORE" button smoothly scrolls to About section.
  - "CONTACT US" button opens the contact inquiry modal/drawer.

---

## 4. Subsidiaries Showcase Grid
- **Layout**: 2x2 responsive grid on desktop, 1-column on mobile.
- **4 Divisions**:
  1. *Zenith Energy Enzymes Agro* (Organic fertilizers, soil enhancers, livestock boosters).
  2. *Zenith Energy Enzymes Nutrition* (Life Zyme CoQ10, cellular wellness).
  3. *Zenith Energy Enzymes Enviro-Tech* (Crude oil remediation, sludge treatment).
  4. *Zenith Energy Enzymes Personal Care* (Fur Zyme pet care, organic personal hygiene).
- **Hover Micro-interaction**: Cards have subtle translate-y (-4px) hover animation, border highlight with primary blue (`#1b4f8c`), and elevation shadow change.

---

## 5. Products Catalog & Filter
- **Interactive Tabs / Filtering**:
  - Tabs: "All Products", "Agro & Fertilizers", "Livestock & Poultry", "Enviro-Tech & Industrial", "Health & Pet Care".
  - Instant filtering with smooth opacity transition.
- **Product Card Actions**:
  - "Quick View" opens shadcn Dialog with full product details, application instructions, and benefits.
  - "Add to Cart" increments cart counter and opens cart sheet.
  - "Inquire via WhatsApp" opens WhatsApp chat pre-filled with product name.

---

## 6. Testimonials Carousel / Grid
- **Content**: Real farmer & distributor testimonials (Wilson Eromosele Akihomi, Abdulfatai Yusuf, Adekunle David).
- **Layout**: 3-column responsive card grid with quote icon, avatar placeholder, star rating (5-star), farmer name, location, and verified user badge.

---

## 7. Educational Blog & News
- **6 Real Articles**:
  - Fish Zyme in fish farming
  - Poultry Zyme protecting from bird flu
  - Livestock Zyme preventing zoonotic diseases
  - PestiZyme organic bio-insecticide
  - Evergreen Zyme agricultural program
  - Home Gardening Kit
- **Card Hover**: Image subtle zoom (`scale: 1.05`), read more arrow translates right (`translateX(4px)`).

---

## 8. Floating WhatsApp Widget
- **Position**: `fixed`, `bottom: 24px`, `right: 24px`, `z-index: 50`.
- **Styling**: WhatsApp green `#25d366` rounded pill / circular button with pulse animation.
- **Interaction**: Click opens direct WhatsApp conversation with `+2348033492090` and pre-populated greeting.
