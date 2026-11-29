export interface ProgramItem {
  id: string;
  slug: string;
  name: string;
  shortName: string;
  badge: string;
  headline: string;
  description: string;
  graphic: string;
  accentColor: string;
  glowColor: string;
  iconType: "leaf" | "fuel" | "heart" | "sparkles";
  primaryCtaText: string;
  primaryCtaLink: string;
  secondaryCtaText: string;
  secondaryCtaLink: string;
  metrics: { label: string; value: string }[];
  featuredProducts: { name: string; slug: string }[];
}

export const PROGRAMS_DATA: ProgramItem[] = [
  {
    id: "agro",
    slug: "agro",
    name: "Enzymes Agro Program",
    shortName: "Agro Bio-Tech",
    badge: "Flagship Agricultural Program",
    headline: "Bio-Catalytic Soil Conditioning & 35-50% Crop Yield Acceleration",
    description:
      "Engineered for modern commercial agriculture, organic farming, and livestock. Zenith Agro enzymes stimulate microbial mycorrhizal networks, accelerate cellular nutrient uptake, and naturally deter pests without toxic chemical run-off.",
    graphic: "/images/programs/agro-program.jpg",
    accentColor: "from-emerald-600 to-teal-500",
    glowColor: "rgba(16, 185, 129, 0.25)",
    iconType: "leaf",
    primaryCtaText: "Explore Agro Solutions",
    primaryCtaLink: "/shop?division=agro",
    secondaryCtaText: "Agro Program Specs",
    secondaryCtaLink: "/programs/agro",
    metrics: [
      { label: "Yield Increase", value: "+35% to 50%" },
      { label: "Synthetic Residue", value: "0% Non-Toxic" },
      { label: "Soil Microbial Boost", value: "3.8x Speed" },
    ],
    featuredProducts: [
      { name: "Coconut Wealth Kit", slug: "coconut-wealth-kit" },
      { name: "AG Zyme Home Gardening Kit", slug: "ag-zyme-home-gardening-kit" },
      { name: "Agric Zyme 3x", slug: "agric-zyme-3x" },
      { name: "AG-Zyme", slug: "ag-zyme" },
      { name: "Evergreen Zyme", slug: "evergreen-zyme" },
      { name: "Poultry Zyme", slug: "poultry-zyme" },
    ],
  },
  {
    id: "envirotech",
    slug: "envirotech",
    name: "Enzymes EnviroTech Program",
    shortName: "EnviroTech Industrial",
    badge: "Industrial & Environmental Ecology",
    headline: "Rapid Hydrocarbon Decomposition & Oilfield Bioremediation",
    description:
      "Bio-catalytic enzymes specifically formulated to break down heavy crude oil spills, petroleum sludge, and toxic industrial effluents into harmless organic water and carbon dioxide, restoring aquatic and land ecosystems safely.",
    graphic: "/images/programs/envirotech-program.jpg",
    accentColor: "from-sky-600 to-cyan-500",
    glowColor: "rgba(14, 165, 233, 0.25)",
    iconType: "fuel",
    primaryCtaText: "Explore EnviroTech",
    primaryCtaLink: "/shop?division=envirotech",
    secondaryCtaText: "Technical Protocol",
    secondaryCtaLink: "/programs/envirotech",
    metrics: [
      { label: "Hydrocarbon Breakdown", value: "Natural & Rapid" },
      { label: "Secondary Toxicity", value: "0% Biodegradable" },
      { label: "Application Scale", value: "Industrial & Marine" },
    ],
    featuredProducts: [
      { name: "EnviroTech Bioremediator", slug: "envirotech" },
      { name: "Evergreen Zyme", slug: "evergreen-zyme" },
    ],
  },
  {
    id: "nutrition",
    slug: "nutrition",
    name: "Enzymes Nutrition Program",
    shortName: "Human Longevity",
    badge: "Cellular Nutrition & Vitality",
    headline: "Cellular Longevity, Mitochondrial ATP & CoQ10 Antioxidant Defense",
    description:
      "Targeted bio-molecular nutrition leveraging pure Co-Enzyme Q10 and synergistic enzyme catalysts to support cellular bio-energetics, cardiovascular elasticity, and oxidative protection against premature cellular aging.",
    graphic: "/images/programs/nutrition-program.jpg",
    accentColor: "from-rose-600 to-pink-500",
    glowColor: "rgba(244, 63, 94, 0.25)",
    iconType: "heart",
    primaryCtaText: "Explore Nutrition Range",
    primaryCtaLink: "/shop?division=nutrition",
    secondaryCtaText: "Longevity Protocol",
    secondaryCtaLink: "/programs/nutrition",
    metrics: [
      { label: "Mitochondrial Bio-ATP", value: "High Bioavailability" },
      { label: "CoQ10 Purity", value: "Pharmaceutical Grade" },
      { label: "Cardio Support", value: "Clinically Verified" },
    ],
    featuredProducts: [
      { name: "Life Zyme CoQ10", slug: "life-zyme" },
    ],
  },
  {
    id: "personal-care",
    slug: "personal-care",
    name: "Enzymes Personal & Pet Care",
    shortName: "Pet & Dermal Hygiene",
    badge: "Gentle Eco-Friendly Biocare",
    headline: "Non-Toxic Enzymatic Odor Removal & Hypoallergenic Grooming",
    description:
      "Advanced plant-derived enzyme conditioning solutions for companion animals and gentle household hygiene. Completely neutralizes organic odors at the cellular source and protects sensitive skin without caustic sulfates or synthetic fragrances.",
    graphic: "/images/programs/personal-care-program.jpg",
    accentColor: "from-purple-600 to-fuchsia-500",
    glowColor: "rgba(168, 85, 247, 0.25)",
    iconType: "sparkles",
    primaryCtaText: "Explore Pet Care",
    primaryCtaLink: "/shop?division=personal-care",
    secondaryCtaText: "Care Specifications",
    secondaryCtaLink: "/programs/personal-care",
    metrics: [
      { label: "Odor Neutralization", value: "100% Enzymatic" },
      { label: "Dermal Safety", value: "Hypoallergenic" },
      { label: "Chemical Additives", value: "0% Harsh Detergents" },
    ],
    featuredProducts: [
      { name: "Fur Zyme Conditioning Shampoo", slug: "fur-zyme" },
    ],
  },
];
