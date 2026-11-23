export interface ProductItem {
  id: string;
  name: string;
  slug: string;
  sku: string;
  shortDescription: string;
  description: string;
  basePrice: number;
  compareAtPrice?: number | null;
  rating: number;
  reviewCount: number;
  stockQuantity: number;
  unit: string;
  dosageGuide?: string | null;
  division?: { name: string; slug: string; tagline?: string | null } | null;
  category?: { name: string; slug: string } | null;
  images: Array<{ url: string; alt?: string | null; isPrimary?: boolean; order: number }>;
  variants: Array<{ id: string; name: string; sku: string; size?: string | null; price: number; stockQuantity?: number }>;
}

export const FALLBACK_PRODUCTS: ProductItem[] = [
  {
    id: "prod-1",
    name: "Agric Zyme 3x Liquid Fertilizer",
    slug: "agric-zyme-3x-liquid-fertilizer",
    sku: "ZE-AGR-001",
    shortDescription: "High-potency organic liquid fertilizer and soil rejuvenator for bumper crop harvests.",
    description: "Agric Zyme 3x is a premium bio-catalytic organic liquid fertilizer engineered to optimize nutrient absorption, stimulate rapid root elongation, and restore depleted soil microbiology. Formulated with pure biological enzymes, it improves crop maturation speed and enhances plant resilience against drought and environmental stress.",
    basePrice: 18500,
    compareAtPrice: 22000,
    rating: 5.0,
    reviewCount: 148,
    stockQuantity: 250,
    unit: "Bottle",
    dosageGuide: "Dilute 100ml in 16-20 litres of water for foliar spray every 14 days during active growth.",
    division: { name: "Enzymes Agro", slug: "agro", tagline: "Agriculture & Livestock Biotechnology" },
    category: { name: "Organic Liquid Fertilizer", slug: "organic-liquid-fertilizer" },
    images: [
      { url: "/images/products/agric-zyme-3x.svg", alt: "Agric Zyme 3x Bottle", isPrimary: true, order: 1 },
      { url: "/images/products/agric-zyme-field.svg", alt: "Agric Zyme 3x Field Pack", isPrimary: false, order: 2 },
      { url: "/images/hero/hero-enzymes.svg", alt: "Zenith Bio-Enzymes in Action", isPrimary: false, order: 3 },
    ],
    variants: [
      { id: "v1-1", name: "600 ml Bottle", sku: "ZE-AGR-001-600", size: "600ml", price: 12500, stockQuantity: 120 },
      { id: "v1-2", name: "1 Litre Bottle", sku: "ZE-AGR-001-1L", size: "1 Litre", price: 18500, stockQuantity: 95 },
      { id: "v1-3", name: "5 Litres Economy Pack", sku: "ZE-AGR-001-5L", size: "5 Litres", price: 85000, stockQuantity: 35 },
    ],
  },
  {
    id: "prod-2",
    name: "AG-ZYME Crop & Soil Rejuvenator",
    slug: "ag-zyme-crop-soil-rejuvenator",
    sku: "ZE-AGR-002",
    shortDescription: "Broad-spectrum vegetative catalyst for grain, tuber, and orchard productivity.",
    description: "AG-ZYME is a trusted multi-purpose organic enzyme formula designed to revitalize tired soils and accelerate vegetative photosynthesis. Excellent for maize, rice, cassava, yams, and commercial vegetables.",
    basePrice: 16000,
    compareAtPrice: 19000,
    rating: 4.8,
    reviewCount: 92,
    stockQuantity: 180,
    unit: "Bottle",
    dosageGuide: "Apply 50ml per knapsack sprayer across the planting bed prior to and during tillering.",
    division: { name: "Enzymes Agro", slug: "agro", tagline: "Agriculture & Livestock Biotechnology" },
    category: { name: "Organic Liquid Fertilizer", slug: "organic-liquid-fertilizer" },
    images: [
      { url: "/images/products/ag-zyme.svg", alt: "AG Zyme Crop Pack", isPrimary: true, order: 1 },
    ],
    variants: [
      { id: "v2-1", name: "1 Litre Standard", sku: "ZE-AGR-002-1L", size: "1 Litre", price: 16000, stockQuantity: 110 },
      { id: "v2-2", name: "4 Litres Farm Pack", sku: "ZE-AGR-002-4L", size: "4 Litres", price: 58000, stockQuantity: 40 },
    ],
  },
  {
    id: "prod-3",
    name: "Poultry Zyme Feed & Water Supplement",
    slug: "poultry-zyme-feed-water-supplement",
    sku: "ZE-LIV-001",
    shortDescription: "Bio-enzyme immune fortifier and digestion enhancer for broilers, layers, and turkeys.",
    description: "Poultry Zyme is formulated to support optimal avian gut microflora, maximize feed conversion efficiency (FCR), and reinforce natural resistance against flock sickness and mortality. Farmers observe faster weight gain in broilers and improved eggshell consistency in layers.",
    basePrice: 15000,
    compareAtPrice: 17500,
    rating: 5.0,
    reviewCount: 164,
    stockQuantity: 300,
    unit: "Bottle",
    dosageGuide: "Add 10ml into 20 litres of clean drinking water, or mix 250ml per 100kg of prepared poultry feed.",
    division: { name: "Enzymes Agro", slug: "agro" },
    category: { name: "Organic Animal Supplement", slug: "organic-animal-supplements" },
    images: [
      { url: "/images/products/poultry-zyme.svg", alt: "Poultry Zyme", isPrimary: true, order: 1 },
    ],
    variants: [
      { id: "v3-1", name: "1 Litre Bottle", sku: "ZE-LIV-001-1L", size: "1 Litre", price: 15000, stockQuantity: 180 },
      { id: "v3-2", name: "5 Litres Commercial Gallon", sku: "ZE-LIV-001-5L", size: "5 Litres", price: 68000, stockQuantity: 50 },
    ],
  },
  {
    id: "prod-4",
    name: "Fish Zyme Aquaculture Growth Catalyst",
    slug: "fish-zyme-aquaculture-growth-catalyst",
    sku: "ZE-LIV-002",
    shortDescription: "Organic aquaculture feed supplement and water bioremediator for catfish and tilapia.",
    description: "Fish Zyme accelerates protein breakdown and nutrient assimilation in fish feeds, cutting culture duration by up to 25%. Concurrently breaks down organic bottom sludge in ponds, drastically lowering ammonia build-up and water cloudiness.",
    basePrice: 14500,
    compareAtPrice: 17000,
    rating: 4.9,
    reviewCount: 110,
    stockQuantity: 210,
    unit: "Bottle",
    dosageGuide: "Coat fish pellets with 10ml Fish Zyme per 1kg of feed; allow to air dry for 10 minutes before feeding.",
    division: { name: "Enzymes Agro", slug: "agro" },
    category: { name: "Organic Animal Supplement", slug: "organic-animal-supplements" },
    images: [
      { url: "/images/products/fish-zyme.svg", alt: "Fish Zyme Aquaculture", isPrimary: true, order: 1 },
    ],
    variants: [
      { id: "v4-1", name: "1 Litre Standard", sku: "ZE-LIV-002-1L", size: "1 Litre", price: 14500, stockQuantity: 150 },
      { id: "v4-2", name: "5 Litres Pond Master", sku: "ZE-LIV-002-5L", size: "5 Litres", price: 65000, stockQuantity: 35 },
    ],
  },
  {
    id: "prod-5",
    name: "Livestock Zyme Ruminant & Swine Tonic",
    slug: "livestock-zyme-ruminant-swine-tonic",
    sku: "ZE-LIV-003",
    shortDescription: "Comprehensive veterinary enzyme tonic for cattle, sheep, goats, and swine.",
    description: "Formulated to prevent common zoonotic metabolic conditions, improve roughage digestability in ruminants, and promote lean muscle accretion and daily milk yield.",
    basePrice: 17000,
    compareAtPrice: 20000,
    rating: 4.8,
    reviewCount: 78,
    stockQuantity: 140,
    unit: "Bottle",
    dosageGuide: "Administer in morning drinking troughs at 20ml per 50 litres of clean water.",
    division: { name: "Enzymes Agro", slug: "agro" },
    category: { name: "Organic Animal Supplement", slug: "organic-animal-supplements" },
    images: [
      { url: "/images/products/livestock-zyme.svg", alt: "Livestock Zyme", isPrimary: true, order: 1 },
    ],
    variants: [
      { id: "v5-1", name: "1 Litre", sku: "ZE-LIV-003-1L", size: "1 Litre", price: 17000, stockQuantity: 80 },
      { id: "v5-2", name: "5 Litres Herd Size", sku: "ZE-LIV-003-5L", size: "5 Litres", price: 76000, stockQuantity: 25 },
    ],
  },
  {
    id: "prod-6",
    name: "Pesti Zyme Organic Bio-Insecticide",
    slug: "pesti-zyme-organic-bio-insecticide",
    sku: "ZE-AGR-003",
    shortDescription: "Non-hazardous biological enzyme barrier against destructive plant insects and pests.",
    description: "Pesti Zyme leverages natural enzyme action to compromise insect exoskeletons and egg clusters without releasing harmful synthetic residue into the food chain or water tables.",
    basePrice: 19000,
    compareAtPrice: 23000,
    rating: 4.9,
    reviewCount: 88,
    stockQuantity: 160,
    unit: "Bottle",
    dosageGuide: "Dilute 80ml in 16 litres of water. Spray under leaves during cool morning or late afternoon hours.",
    division: { name: "Enzymes Agro", slug: "agro" },
    category: { name: "Organic Crop Protection", slug: "crop-protection" },
    images: [
      { url: "/images/products/pesti-zyme.svg", alt: "Pesti Zyme", isPrimary: true, order: 1 },
    ],
    variants: [
      { id: "v6-1", name: "1 Litre Bottle", sku: "ZE-AGR-003-1L", size: "1 Litre", price: 19000, stockQuantity: 90 },
    ],
  },
  {
    id: "prod-7",
    name: "Enviro-Tech Hydrocarbon Bio-Catalyst",
    slug: "enviro-tech-hydrocarbon-bio-catalyst",
    sku: "ZE-ENV-001",
    shortDescription: "Heavy-duty industrial enzymatic solution for oilfield remediation and sludge processing.",
    description: "Specially formulated for energy operators, oilfield service companies, and environmental containment specialists. Rapidly accelerates the natural biodegradation of crude fractions, aliphatic and aromatic hydrocarbons into harmless water and carbon dioxide.",
    basePrice: 145000,
    compareAtPrice: 165000,
    rating: 5.0,
    reviewCount: 22,
    stockQuantity: 40,
    unit: "Drum",
    dosageGuide: "Consult Zenith Technical Field Engineers for site-specific treatment protocols.",
    division: { name: "Enzymes EnviroTech", slug: "envirotech", tagline: "Oilfield & Ecology Solutions" },
    category: { name: "Oilfield & Sludge Remediation", slug: "industrial-remediation" },
    images: [
      { url: "/images/products/envirotech.svg", alt: "EnviroTech Drum", isPrimary: true, order: 1 },
    ],
    variants: [
      { id: "v7-1", name: "25 Litres Industrial Keg", sku: "ZE-ENV-001-25L", size: "25L", price: 145000, stockQuantity: 25 },
      { id: "v7-2", name: "200 Litres Steel Drum", sku: "ZE-ENV-001-200L", size: "200L", price: 980000, stockQuantity: 15 },
    ],
  },
  {
    id: "prod-8",
    name: "Life Zyme CoQ10 Dietary Formulation",
    slug: "life-zyme-coq10-dietary-formulation",
    sku: "ZE-NUT-001",
    shortDescription: "High-absorption cellular antioxidant and co-enzyme formulation for cardiovascular vitality.",
    description: "Life Zyme CoQ10 provides vital cellular bio-energetics to support mitochondrial function, heart health, and systemic endurance. Backed by extensive biochemical enzyme research.",
    basePrice: 25000,
    compareAtPrice: 30000,
    rating: 4.9,
    reviewCount: 64,
    stockQuantity: 150,
    unit: "Bottle",
    dosageGuide: "Take 1 softgel daily with meals or as advised by a qualified wellness professional.",
    division: { name: "Enzymes Nutrition", slug: "nutrition", tagline: "Human Cellular Wellness" },
    category: { name: "Wellness Supplements", slug: "wellness-supplements" },
    images: [
      { url: "/images/products/life-zyme.svg", alt: "Life Zyme CoQ10", isPrimary: true, order: 1 },
    ],
    variants: [
      { id: "v8-1", name: "60 Capsules Bottle", sku: "ZE-NUT-001-60", size: "60 Caps", price: 25000, stockQuantity: 150 },
    ],
  },
  {
    id: "prod-9",
    name: "Fur Zyme Natural Pet Conditioning Shampoo",
    slug: "fur-zyme-natural-pet-conditioning-shampoo",
    sku: "ZE-PET-001",
    shortDescription: "Non-toxic, odor-eliminating enzyme pet wash with natural flea and tick deterrence.",
    description: "Fur Zyme cleans deep down to the pet's skin without harsh sulfates or synthetic fragrances. Biological enzymes actively consume odor-causing bacteria and soothe irritated skin, leaving the coat lustrous and naturally protected.",
    basePrice: 8500,
    compareAtPrice: 10500,
    rating: 4.8,
    reviewCount: 52,
    stockQuantity: 110,
    unit: "Bottle",
    dosageGuide: "Massage into wet coat, leave for 3-5 minutes for enzyme action, then rinse thoroughly.",
    division: { name: "Enzymes Personal Care", slug: "personal-care", tagline: "Pet & Personal Hygiene" },
    category: { name: "Pet & Animal Hygiene", slug: "pet-care" },
    images: [
      { url: "/images/products/fur-zyme.svg", alt: "Fur Zyme Pet Shampoo", isPrimary: true, order: 1 },
    ],
    variants: [
      { id: "v9-1", name: "500 ml Bottle", sku: "ZE-PET-001-500", size: "500ml", price: 8500, stockQuantity: 110 },
    ],
  },
  {
    id: "prod-10",
    name: "Evergreen Zyme Pasture & Turf Booster",
    slug: "evergreen-zyme-pasture-turf-booster",
    sku: "ZE-AGR-004",
    shortDescription: "Revitalizing enzyme formulation for perennial pastures, lawns, and sports turf.",
    description: "Designed for commercial ranches, golf courses, and green spaces. Promotes rapid chlorophyll synthesis, deep root anchoring, and rapid recovery following intensive grazing or drought periods.",
    basePrice: 16500,
    compareAtPrice: 19500,
    rating: 4.7,
    reviewCount: 45,
    stockQuantity: 120,
    unit: "Bottle",
    division: { name: "Enzymes Agro", slug: "agro" },
    category: { name: "Organic Liquid Fertilizer", slug: "organic-liquid-fertilizer" },
    images: [
      { url: "/images/products/evergreen-zyme.svg", alt: "Evergreen Zyme", isPrimary: true, order: 1 },
    ],
    variants: [
      { id: "v10-1", name: "1 Litre", sku: "ZE-AGR-004-1L", size: "1 Litre", price: 16500, stockQuantity: 80 },
    ],
  },
  {
    id: "prod-11",
    name: "AG Zyme Home Gardening Turnkey Kit",
    slug: "ag-zyme-home-gardening-turnkey-kit",
    sku: "ZE-AGR-005",
    shortDescription: "Complete backyard and container farming enzyme pack for fresh domestic produce.",
    description: "Everything a family needs for year-round fresh vegetables, herbs, and container fruits. Includes 500ml Agric Zyme 3x, 250ml Pesti Zyme, measuring cup, and an illustrated urban grower's calendar.",
    basePrice: 22000,
    compareAtPrice: 26000,
    rating: 5.0,
    reviewCount: 130,
    stockQuantity: 95,
    unit: "Boxed Kit",
    division: { name: "Enzymes Agro", slug: "agro" },
    category: { name: "Organic Liquid Fertilizer", slug: "organic-liquid-fertilizer" },
    images: [
      { url: "/images/products/home-garden-kit.svg", alt: "Home Gardening Kit", isPrimary: true, order: 1 },
    ],
    variants: [
      { id: "v11-1", name: "Standard Urban Pack", sku: "ZE-AGR-005-STD", size: "Standard Kit", price: 22000, stockQuantity: 95 },
    ],
  },
];

export const FALLBACK_DIVISIONS = [
  {
    slug: "agro",
    name: "Zenith Energy Enzymes Agro",
    tagline: "Agriculture & Livestock Biotechnology",
    description: "Providing organic liquid fertilizers (Agric Zyme 3x, AG-Zyme), biological pest deterrents (Pesti Zyme), and veterinary digestive enzymes (Poultry Zyme, Livestock Zyme, Fish Zyme). Developed to enhance crop maturation, prevent zoonotic ailments, and condition soil without synthetic degradation.",
    image: "/images/products/agric-zyme-3x.svg",
  },
  {
    slug: "envirotech",
    name: "Zenith Energy Enzymes EnviroTech",
    tagline: "Environmental & Industrial Ecology",
    description: "High-performance bio-catalytic enzymes engineered to accelerate the natural decomposition of complex hydrocarbons, petroleum sludge, and industrial effluents into environmentally safe byproducts.",
    image: "/images/products/envirotech.svg",
  },
  {
    slug: "nutrition",
    name: "Zenith Energy Enzymes Nutrition",
    tagline: "Cellular Nutrition & Antioxidant Vitality",
    description: "Specialized dietary supplements, notably Life Zyme CoQ10, designed to enhance mitochondrial energy synthesis, protect cardiovascular health, and support healthy cellular longevity.",
    image: "/images/products/life-zyme.svg",
  },
  {
    slug: "personal-care",
    name: "Zenith Energy Enzymes Personal Care",
    tagline: "Gentle Pet & Dermal Hygiene",
    description: "Organic pet grooming formulas, including Fur Zyme conditioning shampoo, which naturally eliminates pet odors, deters fleas and ticks, and supports coat luster without stinging or harsh chemical residues.",
    image: "/images/products/fur-zyme.svg",
  },
];
