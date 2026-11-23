# HeroSection & LeadCaptureForm Specification

## Overview
- **Target file:** `apps/web/src/components/sections/HeroSection.tsx`, `apps/web/src/components/sections/LeadCaptureForm.tsx`
- **Screenshot:** `docs/design-references/step_4_shot_1.png`, `docs/design-references/step_22_shot_1.png`
- **Interaction model:** Interactive form submission, smooth scroll CTA, responsive layout switch

## DOM Structure
- `section.relative.bg-gradient-to-br.from-emerald-50.via-blue-50.to-slate-100.py-16.lg:py-24`
  - `div.container.mx-auto.grid.grid-cols-1.lg:grid-cols-12.gap-12.items-center`
    - `div.hero-content.lg:col-span-7`
      - `div.badge.inline-flex.items-center.text-emerald-800.bg-emerald-100` -> Tagline: "...When Results Matter"
      - `h1.text-4xl.lg:text-5xl.font-extrabold.text-slate-900` -> "Zenith Energy Enzymes Group"
      - `p.text-lg.text-slate-600.max-w-xl` -> "Your one-stop shop for an excellent quality of life through organic, enzyme-based products."
      - `div.ctas.flex.gap-4.mt-8`
        - shadcn Button (primary): "LEARN MORE" -> Smooth scroll to `#about`
        - shadcn Button (outline): "CONTACT US" -> Opens `#inquiry-dialog`
    - `div.hero-form-wrapper.lg:col-span-5`
      - `shadcn Card.shadow-2xl.border-blue-100.bg-white/95.backdrop-blur`
        - `CardHeader` -> "Request More Information", "Get expert guidance on our organic enzyme products"
        - `CardContent` -> Form:
          - First Name & Last Name (grid 2-col)
          - Email address
          - Phone Number (with +234 default prefix)
          - Product of Interest (Select: Agric Zyme 3x, AG-Zyme, Poultry Zyme, Fish Zyme, Livestock Zyme, Evergreen Zyme, Pesti Zyme, Oilfield Enviro-Tech)
          - Submit CTA: Royal purple/blue `#3c05ea`, loading state with spinner, toast notification via `sonner`

## Computed Styles
- Primary Blue: `#1b4f8c`
- Form Submit Button: `#3c05ea` (hover: `#3104c4`)
- Card Radius: `rounded-2xl`
- Heading Font Size: `48px` (desktop), `32px` (mobile)
- Line Height: `1.15`
