# SubsidiariesSection Specification

## Overview
- **Target file:** `apps/web/src/components/sections/SubsidiariesSection.tsx`
- **Screenshot:** `docs/design-references/step_10_shot_1.png`
- **Interaction model:** Hover elevation, link routing, tab inspection

## Content & Data
1. **Zenith Energy Enzymes Agro**
   - Division: Agriculture, Crops & Livestock
   - Highlights: Organic liquid fertilizers (Agric Zyme 3x), crop protectors (Pesti Zyme), animal growth boosters (Poultry Zyme, Fish Zyme, Livestock Zyme).
   - Badge: "Flagship Division"
2. **Zenith Energy Enzymes Nutrition**
   - Division: Human Wellness & Preventive Health
   - Highlights: Life Zyme Co-enzyme Q10, cellular revitalization, dietary enzyme formulations.
   - Badge: "Health & Vitality"
3. **Zenith Energy Enzymes Enviro-Tech**
   - Division: Oilfield, Sludge & Environmental Remediation
   - Highlights: Biodegradation of petroleum hydrocarbons, crude oil spill cleanup, industrial effluent processing.
   - Badge: "Industrial & Ecology"
4. **Zenith Energy Enzymes Personal Care**
   - Division: Pet Care & Cosmetics
   - Highlights: Fur Zyme pet shampoo (flea repellant, non-toxic), organic dermal and hair enzyme care.
   - Badge: "Care & Grooming"

## Layout & Responsive
- 2x2 grid on desktop (`grid-cols-2`), 1-column on mobile (`grid-cols-1`).
- Card layout: Header with custom subsidiary badge, title, detailed description, key products bullet points, and CTA button "Explore Division".
