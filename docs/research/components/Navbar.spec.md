# Navbar Specification

## Overview
- **Target file:** `apps/web/src/components/layout/Navbar.tsx`
- **Screenshot:** `docs/design-references/step_4_shot_1.png`, `docs/design-references/step_24_shot_1.png`
- **Interaction model:** Click-driven (search filter, auth trigger, cart sheet, megamenu) and scroll-driven (sticky header elevation shadow)

## DOM Structure
- `header.sticky.top-0.z-40.w-full.bg-white.border-b`
  - `div.top-bar.bg-slate-900.text-white.text-xs.py-2` (announcement + email + social icons)
  - `div.main-nav.container.mx-auto.flex.items-center.justify-between.py-3`
    - Brand logo & title ("Zenith Energy Enzymes")
    - Search bar container (Category dropdown + text input + search button)
    - User utilities:
      - Better Auth button ("Sign In" / User avatar)
      - Wishlist button with icon
      - Cart sheet trigger with counter badge
  - `div.sub-nav.border-t.bg-slate-50.py-2`
    - "CATEGORIES" with megamenu dropdown
    - Nav links: "Flash Sale", "Our Store", "About Us", "Subsidiaries", "Contact"

## Computed Styles
- Primary Blue: `#1b4f8c`
- Accent Blue: `#1665d8`
- Text Dark: `#111827`
- Background: `#ffffff`
- Height: Main header ~72px, Sub-bar ~44px, Top bar ~36px
- Box shadow on scroll: `0 4px 6px -1px rgba(0, 0, 0, 0.08)`

## States & Behaviors
- **Scroll state:** When `scrollY > 20`, apply subtle drop shadow and white solid background.
- **Megamenu hover:** Hovering "CATEGORIES" opens a multi-division grid featuring Agro, EnviroTech, Nutrition, and Personal Care links.
- **Search category change:** Selecting category updates the selected filter label.
- **Mobile breakpoint (< 768px):** Hamburger menu opens shadcn Sheet with navigation links, search bar, and social icons.
