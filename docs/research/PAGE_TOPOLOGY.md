# Zenith Energy Enzymes - Page Topology & Architecture

## Visual Order & Section Hierarchy

```
┌─────────────────────────────────────────────────────────────────┐
│ 1. TOP UTILITY BAR                                              │
│    - Delivery announcement ("Free Delivery within Abuja")       │
│    - Email support: support@zenithenergyenzyme.com              │
│    - Social links (Twitter @zenergyenzymes, IG, FB, YT, LI)     │
├─────────────────────────────────────────────────────────────────┤
│ 2. MAIN HEADER & NAVIGATION (Sticky, z-index: 40)               │
│    - Brand Logo: "Zenith Energy Enzymes Group"                  │
│    - Category Dropdown + Search Input                           │
│    - Better Auth Login / Account Menu                           │
│    - Wishlist Trigger                                           │
│    - Cart Sheet Trigger (with badge count)                      │
│    - Megamenu Navigation (Agro, EnviroTech, Nutrition, Personal)│
├─────────────────────────────────────────────────────────────────┤
│ 3. HERO SECTION & INTEGRATED LEAD CAPTURE                       │
│    - Tagline: "...When Results Matter"                          │
│    - Headline: "Zenith Energy Enzymes Group"                    │
│    - Subtitle: Eco-friendly organic enzyme solutions            │
│    - CTAs: "LEARN MORE" & "CONTACT US"                          │
│    - Lead Capture Card: "Request More Information" (NestJS API) │
├─────────────────────────────────────────────────────────────────┤
│ 4. ABOUT & VALUE PROPOSITION                                    │
│    - 20+ Years history (est. 2003)                              │
│    - Core mission: organic biotechnology for soil, animals,     │
│      humans, and environmental remediation                      │
├─────────────────────────────────────────────────────────────────┤
│ 5. SUBSIDIARIES SHOWCASE (2x2 Card Grid)                        │
│    - Zenith Energy Enzymes Agro                                 │
│    - Zenith Energy Enzymes Nutrition                            │
│    - Zenith Energy Enzymes Enviro-Tech                          │
│    - Zenith Energy Enzymes Personal Care                        │
├─────────────────────────────────────────────────────────────────┤
│ 6. PRODUCTS CATALOG (Interactive Category Filter)               │
│    - Agric Zyme 3x, AG-Zyme, Poultry Zyme, Fish Zyme            │
│    - Livestock Zyme, Evergreen Zyme, Pesti Zyme, Home Kit       │
│    - Life Zyme CoQ10, Fur Zyme Pet Care, Oilfield Enzymes       │
│    - Quick View Dialog (shadcn Dialog)                          │
│    - Add to Cart Sheet (shadcn Sheet)                           │
├─────────────────────────────────────────────────────────────────┤
│ 7. TESTIMONIALS & CASE STUDIES                                  │
│    - Verified customer reviews from farmers across Nigeria      │
│    - 5-star ratings, location badges, agricultural outcomes     │
├─────────────────────────────────────────────────────────────────┤
│ 8. EDUCATIONAL BLOG & RESOURCE ARTICLES                         │
│    - 6 agricultural and biological enzyme guides                │
│    - Reading time, tags, article previews                       │
├─────────────────────────────────────────────────────────────────┤
│ 9. CALL TO ACTION / INQUIRIES BANNER                            │
│    - "Do you have a Question? Reach out anytime"                │
│    - Action CTA button linking to Contact Form Modal            │
├─────────────────────────────────────────────────────────────────┤
│ 10. FOOTER                                                      │
│    - Company summary, address (Km.37 Abuja Keffi Expressway),   │
│      phone (+2348033492090), email, legal links, copyright      │
├─────────────────────────────────────────────────────────────────┤
│ 11. FLOATING PERSISTENT WIDGET                                  │
│    - WhatsApp live contact button (fixed bottom-right)          │
└─────────────────────────────────────────────────────────────────┘
```

## Responsive Layout Breakpoints
- **Mobile (< 768px)**:
  - Top bar hidden or simplified.
  - Mobile hamburger navigation drawer via shadcn Sheet.
  - Search bar collapses to full-width or toggle.
  - Hero stacks vertically (text content top, lead form below).
  - Subsidiaries 2x2 grid collapses to 1-column stack.
  - Product grid switches to 1-2 columns.
- **Tablet (768px - 1024px)**:
  - 2-column grids for products and subsidiaries.
- **Desktop (>= 1024px)**:
  - Full megamenu navigation bar.
  - Side-by-side hero text and lead capture card.
  - 2x2 subsidiary grid with full card dimensions.
  - 3 or 4-column product grid.
