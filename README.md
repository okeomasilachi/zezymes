# 🌱 Zenith Energy Enzymes Inc. — Corporate E-Commerce Platform

> **Pioneering Bio-Organic Biotechnology & Environmental Catalysts Since 2003**  
> Complete fullstack corporate website, e-commerce storefront, distributor management, and order tracking engine built with Next.js 15, NestJS 12, shadcn/ui, Prisma ORM, and Better Auth.

[![Next.js 15](https://img.shields.io/badge/Next.js-15.5.29-black?logo=next.js)](https://nextjs.org/)
[![NestJS 12](https://img.shields.io/badge/NestJS-12.6.0-E0234E?logo=nestjs)](https://nestjs.com/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4.17-38B2AC?logo=tailwind-css)](https://tailwindcss.com/)
[![shadcn/ui](https://img.shields.io/badge/shadcn%2Fui-53%20Components-000000)](https://ui.shadcn.com/)
[![Better Auth](https://img.shields.io/badge/Better_Auth-1.7.27-purple)](https://better-auth.com/)
[![Prisma ORM](https://img.shields.io/badge/Prisma-5.22.0-2D3748?logo=prisma)](https://prisma.io/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.7.3-3178C6?logo=typescript)](https://www.typescriptlang.org/)
[![Vercel Ready](https://img.shields.io/badge/Vercel-Deployable-000000?logo=vercel)](https://vercel.com/)

---

## 📋 Executive Overview

**Zenith Energy Enzymes Inc.** is a research-backed Nigerian biotechnology enterprise established in 2003, headquartered along KM 37 Abuja–Keffi Expressway, Nasarawa State. The company manufactures commercial-grade, organic bio-catalytic enzyme formulations that improve crop yields, animal digestive vitality, and industrial hydrocarbon effluent remediation.

This monorepo platform serves as the group's unified digital business engine:
- **Corporate Presence**: Highlighting 20+ years of biochemical research and field-tested solutions.
- **B2C & B2B E-Commerce**: High-conversion retail and cooperative wholesale purchasing with variant management.
- **Nationwide Order Tracking**: Real-time status lookup and verification for customers across Nigeria.
- **Distributor Portal**: Application management and wholesale volume onboarding for major agro-allied retailers.
- **Administrative Suite**: Live order status transitions, tracking number assignment, and corporate contact settings.

---

## 🏛️ Core Operating Divisions

| Division | Primary Focus | Featured Formulations |
| :--- | :--- | :--- |
| **🌱 Enzymes Agro** | Agriculture & Livestock | Agric Zyme 3x, AG-Zyme, Poultry Zyme, Fish Zyme, Livestock Zyme, Pesti Zyme |
| **🛢️ Enzymes EnviroTech** | Oilfield & Ecology | Hydrocarbon Sludge Degradation Catalysts, Industrial Bioremediation |
| **💊 Enzymes Nutrition** | Human Cellular Vitality | Life Zyme CoQ10, Bio-Active Cellular Antioxidants |
| **🐾 Enzymes Personal Care** | Pet & Dermal Hygiene | Fur Zyme Natural Conditioning Pet Shampoo |

---

## 🛠️ Architecture & Technology Stack

```
                              ┌────────────────────────────────────────┐
                              │           pnpm Monorepo Root           │
                              └──────────────────┬─────────────────────┘
                                                 │
            ┌────────────────────────────────────┼────────────────────────────────────┐
            ▼                                    ▼                                    ▼
  ┌──────────────────┐                 ┌──────────────────┐                 ┌──────────────────┐
  │    apps/web      │                 │    apps/api      │                 │ packages/database│
  │ Next.js 15 (App) │                 │  NestJS 12 REST  │                 │    Prisma ORM    │
  │  shadcn/ui + CSS │                 │ Controllers/Svcs │                 │ SQLite / Postgres│
  └──────────────────┘                 └──────────────────┘                 └──────────────────┘
```

### Frontend (`apps/web`)
- **Framework**: Next.js 15 App Router with React 19 and strict TypeScript.
- **UI & Components**: **shadcn/ui** design system (53 official Radix-based primitives).
- **Design Tokens**:
  - Deep Botanical Green (`#003d29`) — Brand identity, primary pill CTAs, active badges.
  - Warm Sand (`#FBF0E4`) — Hero banner and promotional callout surfaces.
  - Emerald Rating Star (`#008450`) — 5-star customer review indicators.
  - Soft Neutral Surfaces (`#F8F9FA` / `#F9FAFB`) — Studio product tile backgrounds.
- **Design Engineering**: Emil Kowalski micro-interaction principles (`:active:scale-[0.98]`, tactile steppers, clean entrance transitions, zero layout shift).
- **Authentication**: **Better Auth** (`better-auth`) with session persistence and client hooks.
- **Icons**: Lucide Icons vector set.

### Backend (`apps/api`)
- **Framework**: NestJS 12 REST API with modular controllers and dependency injection:
  - `ProductsModule`: Dynamic catalog queries, categories, and division filters.
  - `OrdersModule`: Server-authoritative price calculation, coupon verification, and order creation.
  - `PaymentsModule`: Paystack transaction initialization, reference verification, and webhook handling.
  - `LeadsModule`: Contact inquiries, distributor applications, and cookie consent tracking.
  - `SettingsModule`: Dynamic corporate settings (phone, office address, announcement banner).
- **Dual Compatibility**: `apps/web` includes matching Next.js App Router API handlers (`/api/*`), enabling **100% standalone zero-dependency deployment on Vercel** as well as full microservice decoupling.

### Database (`packages/database`)
- **ORM**: Prisma 5 with type-safe client generation.
- **Schema Entities**: `User`, `Session`, `Account`, `Product`, `ProductVariant`, `ProductDivision`, `ProductCategory`, `Order`, `OrderItem`, `Payment`, `Coupon`, `DistributorApplication`, `ContactEnquiry`, `CookieConsent`, `SiteSetting`.

---

## 📁 Repository Directory Structure

```
zezymes/
├── apps/
│   ├── api/                              # NestJS 12 REST API
│   │   ├── src/
│   │   │   ├── auth/                     # Better Auth NestJS guard
│   │   │   ├── leads/                    # Inquiries & Distributor applications
│   │   │   ├── orders/                   # Orders & Tracking service
│   │   │   ├── payments/                 # Paystack payment service
│   │   │   ├── products/                 # Catalog endpoints
│   │   │   ├── settings/                 # Site settings management
│   │   │   ├── app.module.ts
│   │   │   └── main.ts                   # Port 4000 entry point
│   │   └── package.json
│   │
│   └── web/                              # Next.js 15 Frontend Storefront
│       ├── public/
│       │   └── images/
│       │       ├── categories/           # Clean category vector badges
│       │       ├── hero/                 # High-resolution showcase banners
│       │       └── products/             # Authentic product bottle SVGs
│       ├── src/
│       │   ├── app/
│       │   │   ├── (storefront)/         # Home, Shop, Products, About, Contact
│       │   │   ├── account/              # Profile, Order History, Wishlist
│       │   │   ├── admin/                # Live Order Status & Settings Portal
│       │   │   ├── api/                  # Native Next.js App Router API Handlers
│       │   │   ├── checkout/             # 2-Column Checkout & Paystack Test
│       │   │   ├── distributors/         # Wholesale Application Form
│       │   │   ├── divisions/            # Agro, EnviroTech, Nutrition, Pet Care
│       │   │   └── track-order/          # Public Real-Time Tracking Engine
│       │   ├── components/
│       │   │   ├── auth/                 # Better Auth Modal (Sign In / Register)
│       │   │   ├── cart/                 # Slide-Over Cart Drawer
│       │   │   ├── home/                 # PromoHero, FilterBar, ProductGrid, etc.
│       │   │   ├── layout/               # TopBar, Navbar, Footer, CookieBanner
│       │   │   ├── product/              # Two-Column ProductDetailView (Ref A/B)
│       │   │   └── ui/                   # 53 Official shadcn/ui components
│       │   ├── context/                  # Client StoreContext (Cart, Wishlist)
│       │   ├── lib/                      # Auth clients, Prisma adapter, utils
│       │   ├── globals.css
│       │   └── layout.tsx
│       ├── next.config.ts
│       └── package.json
│
├── packages/
│   └── database/                         # Shared Prisma ORM
│       ├── prisma/
│       │   ├── schema.prisma             # Full enterprise database schema
│       │   └── seed.ts                   # Verified company seed data
│       └── src/index.ts
│
├── pnpm-workspace.yaml
├── package.json
├── vercel.json                           # One-click Vercel deployment spec
└── README.md
```

---

## 🚀 Key User Journeys & Pages

### 1. Storefront & Product Listing (`/` and `/shop`)
- **Top Announcement Bar**: Contact hotline (`+234 803 349 2090`), seasonal promo notice, and localization switch.
- **Navigation Bar**: Categories mega-menu with stylish rounded icon badges (zero emojis), search pill input, user authentication, and live cart count pill.
- **Hero Banner**: Warm Sand container (`#FBF0E4`) showcasing the flagship Agric Zyme 3x formula, 20+ years biotechnology badge, and pill CTA.
- **Filter Controls**: Category, Division, 5-Star Rated, and Price sorting controls.
- **Product Card Grid**: 4-column responsive grid with studio bottle illustration, ratings, wishlist toggle, and quick add-to-cart.

### 2. Two-Column Product Detail View (`/products/[slug]`)
- **Layout**: Follows the Reference UI specification.
- **Left Column**: High-resolution studio product container with multiple interactive image thumbnails.
- **Right Column**:
  - Division credential badge and product title.
  - Verified 5-star customer ratings (`★★★★★ 5.0 (121 reviews)`).
  - Outright price alongside monthly distributor/cooperative terms.
  - Package size selector pills (`600ml`, `1 Litre`, `5 Litres`).
  - Tactile quantity stepper (`[- 1 +]`) with scarcity indicator (`Only 12 Items Left! Don't miss it`).
  - Action pill buttons: **Buy Now** (`#003d29`) & **Add to Cart** (outline).
  - Value propositions: **Free Delivery** and **Guaranteed Potency Freshness**.
- **Tabs**: Description, Application Dosage Guide, and Verified Farmer Reviews.

### 3. Shopping Cart Drawer & Checkout (`/checkout`)
- **Cart Drawer**: Smooth slide-over sheet from the right with quantity controls, line-item pricing, coupon code support (`ZENITH10` for 10% off), and checkout direct action.
- **Two-Column Checkout**:
  - **Left**: Item review with thumbnails and comprehensive Nigerian delivery address form (State, City, Street, LGA).
  - **Right**: Order summary, shipping calculation (free delivery thresholds), and payment method selection (Paystack Card/USSD, Cash on Delivery, Distributor Net-30).

### 4. Real-Time Order Tracking (`/track-order`)
- Search by Order Number (e.g. `ZE-2024-8921`) with optional phone/email verification.
- Displays visual milestone tracker: `Pending Payment` → `Paid` → `Processing` → `Dispatched` → `Delivered`.

### 5. Administrative Dashboard (`/admin`)
- Accessible to authenticated personnel.
- Live order status update actions (`PROCESSING`, `SHIPPED`, `DELIVERED`).
- Dynamic site settings updates (hotline phone, office address, announcement banner) saved directly to the database.

---

## ⚡ Quickstart & Local Setup

### Prerequisites
- **Node.js**: v20.x or later (tested on Node v22 and v26)
- **pnpm**: v9.x or v12.x (`npm install -g pnpm`)

### 1. Clone & Install Dependencies
```bash
git clone https://github.com/jupytec/zezymes.git
cd zezymes
pnpm install
```

### 2. Configure Database & Seed Verified Data
```bash
# Push database schema
pnpm --filter @zenith/database run db:push

# Seed products, divisions, settings, and discount coupons
pnpm --filter @zenith/database run db:seed
```

### 3. Run Development Servers
```bash
# Run both Next.js (port 3000) and NestJS (port 4000) concurrently
pnpm dev
```
Open **[http://localhost:3000](http://localhost:3000)** in your browser.

---

## 🚢 Production Build & Vercel Deployment

The project is pre-configured for one-click deployment on **Vercel**.

### Vercel Deployment Settings
- **Framework Preset**: `Next.js`
- **Root Directory**: `.` (or set to `apps/web`)
- **Build Command**: `pnpm --filter @zenith/web run build` (configured in `vercel.json`)
- **Output Directory**: `apps/web/.next`
- **Install Command**: `pnpm install`

### Build Verification
To verify the production build locally:
```bash
# Builds the standalone Next.js application
pnpm run build:web

# Or test the full monorepo build
pnpm run build
```

### Environment Variables
Configure the following environment variables in your deployment dashboard:

```env
# Database
DATABASE_URL="file:./dev.db" # or your PostgreSQL connection string

# Better Auth
BETTER_AUTH_SECRET="your-secure-random-secret-key-at-least-32-chars"
BETTER_AUTH_URL="https://your-domain.vercel.app" # or http://localhost:3000

# Paystack Payment Integration
PAYSTACK_PUBLIC_KEY="pk_test_..."
PAYSTACK_SECRET_KEY="sk_test_..."

# Application
NEXT_PUBLIC_APP_URL="https://your-domain.vercel.app"
```

---

## 📡 Core API Reference

| Endpoint | Method | Description |
| :--- | :--- | :--- |
| `/api/orders` | `POST` | Create order with server-validated pricing, coupons, and delivery calculation |
| `/api/orders` | `GET` | Retrieve orders with optional status filter (Admin) |
| `/api/orders/track/:orderNumber` | `GET` | Track public order status with optional identity verification |
| `/api/orders/:id/status` | `PATCH` | Update dispatch status and tracking number (Admin) |
| `/api/payments/initialize` | `POST` | Initialize Paystack transaction and get checkout authorization URL |
| `/api/payments/verify` | `POST` | Verify transaction reference and advance order to `PROCESSING` |
| `/api/leads/inquiry` | `POST` | Submit general customer or agronomy consultation inquiry |
| `/api/leads/distributor` | `POST` | Submit distributor wholesale retailer application |
| `/api/leads/cookie-consent` | `POST` | Store user GDPR/NDPR cookie preferences |
| `/api/settings` | `GET` / `POST` | Query or update dynamic site settings |

---

## 🏢 Corporate Contact Information

- **Company**: Zenith Energy Enzymes Inc.
- **Established**: 2003
- **Headquarters**: KM 37 Abuja–Keffi Expressway, Angwan Tofa, Karu, Nasarawa State, Nigeria
- **Telephone**: `+234 803 349 2090`
- **Website**: [https://zenithenergyenzymes.com](https://zenithenergyenzymes.com)

---

## 📄 License
Commercial intellectual property of **Zenith Energy Enzymes Inc.** All rights reserved.
