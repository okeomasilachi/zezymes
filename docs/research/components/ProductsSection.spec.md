# ProductsSection Specification

## Overview
- **Target file:** `apps/web/src/components/sections/ProductsSection.tsx`
- **Screenshot:** `docs/design-references/step_32_shot_1.png`
- **Interaction model:** Category tabs switching, Quick View Dialog, Add to Cart (state update), WhatsApp direct order link

## Products Catalog Data
1. **Agric Zyme 3x**
   - Category: "Agro"
   - Description: High-potency organic liquid fertilizer and soil revitalizer. Rapid crop maturation and bountiful harvest.
   - Price: ₦18,500
   - Badge: "Bestseller"
2. **AG-ZYME**
   - Category: "Agro"
   - Description: All-round vegetative booster formulated for tubers, grains, vegetables, and commercial orchards.
   - Price: ₦16,000
   - Badge: "Popular"
3. **Poultry Zyme**
   - Category: "Livestock"
   - Description: Organic immune-system enhancer and growth catalyst for broilers, layers, and turkeys. Proven protection against bird flu.
   - Price: ₦15,000
   - Badge: "High Demand"
4. **Fish Zyme**
   - Category: "Livestock"
   - Description: Specialized aquaculture enzyme additive. Accelerates catfish and tilapia growth, conditions pond water.
   - Price: ₦14,500
   - Badge: "Top Choice"
5. **Livestock Zyme**
   - Category: "Livestock"
   - Description: Prevents zoonotic diseases in cattle, sheep, goats, and swine. Maximizes weight gain and milk yield.
   - Price: ₦17,000
   - Badge: "Veterinary Approved"
6. **Pesti Zyme**
   - Category: "Agro"
   - Description: Bio-organic enzyme insecticide. Eradicates armyworms, aphids, and plant pests without harmful synthetic chemicals.
   - Price: ₦19,000
   - Badge: "100% Eco-Safe"
7. **Evergreen Zyme**
   - Category: "Agro"
   - Description: Turf revitalizer, pasture rejuvenation, and grass development enzyme formula.
   - Price: ₦16,500
   - Badge: "Agro Millionaire Pack"
8. **AG Zyme Home Gardening Kit**
   - Category: "Agro"
   - Description: Complete home kit for backyard urban farming and container vegetables all year round.
   - Price: ₦22,000
   - Badge: "Turnkey Kit"
9. **Life Zyme CoQ10**
   - Category: "Nutrition"
   - Description: Potent cellular antioxidant dietary supplement for cardiovascular vitality and longevity.
   - Price: ₦25,000
   - Badge: "Human Wellness"
10. **Fur Zyme Pet Shampoo**
    - Category: "Personal Care"
    - Description: Non-toxic, flea & tick repelling enzyme shampoo for dogs and cats. Promotes a lustrous, odorless coat.
    - Price: ₦8,500
    - Badge: "Pet Care"
11. **Enviro-Tech Crude Remediation Enzyme**
    - Category: "EnviroTech"
    - Description: Industrial-grade bio-catalytic enzyme for petroleum sludge treatment and oil spill cleanup.
    - Price: Inquire for Industrial Pricing
    - Badge: "Industrial"

## UI Controls
- Category Tabs: "All", "Agro & Soil", "Livestock & Fish", "Nutrition & Wellness", "Enviro-Tech"
- Quick View Modal using shadcn Dialog
- Add to Cart integration with local state and toast
- Direct WhatsApp Inquiry CTA button on each card
