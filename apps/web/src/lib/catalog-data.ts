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
  uses?: string | null;
  applicationMethod?: string | null;
  howToUse?: string | null;
  benefits?: string[] | null;
  packageSizes?: string | null;
  howOftenToApply?: string | null;
  seasonalRecommendations?: { wetSeason?: string; drySeason?: string } | null;
  division?: { name: string; slug: string; tagline?: string | null } | null;
  category?: { name: string; slug: string } | null;
  images: Array<{ url: string; alt?: string | null; isPrimary?: boolean; order: number }>;
  variants: Array<{ id: string; name: string; sku: string; size?: string | null; price: number; stockQuantity?: number }>;
}

export const FALLBACK_PRODUCTS: ProductItem[] = [
  {
    id: "prod-ag-zyme-gardening-kit",
    name: "AG ZYME Home Gardening Kit",
    slug: "ag-zyme-home-gardening-kit",
    sku: "ZE-KIT-001",
    shortDescription: "Organic Home Gardening Kit, Fertilizer & Planting Seeds Combo — Grow your own food, eat fresh, live healthy.",
    description: "Introducing the AG ZYME HOME GARDENING KIT from ZE ENZYMES — your perfect companion for establishing a productive home garden. You don't need a large farmland to grow your own food. Transform your backyard, balcony or available space into a flourishing vegetable garden.\n\nWHAT IS INSIDE THE KIT?\n• AG ZYME Organic Agricultural Enzyme – 100ml\n• Tomato seeds\n• Pepper seeds\n• Cucumber seeds\n• Okra seeds\n• Corn seeds\n\nWHY CHOOSE AG ZYME?\n✅ Promotes healthier plant growth\n✅ Supports improved soil fertility\n✅ Encourages stronger root development\n✅ Supports better crop productivity\n✅ Suitable for beginners and experienced gardeners\n✅ Helps reduce household expenditure on vegetables\n\nImagine harvesting fresh vegetables directly from your own garden!\n\nStart your journey towards household food security, healthier living and sustainable agriculture today.\n\nCOMPLETE KIT: ONLY ₦12,000\n🚚 Nationwide delivery available.\n📞 Call or WhatsApp to order: 0803 349 2090\nZèE ENZYMES — Agriculture Powered by Nature. When Results Matter.",
    basePrice: 12000,
    compareAtPrice: 15000,
    rating: 5.0,
    reviewCount: 184,
    stockQuantity: 150,
    unit: "Complete Turnkey Kit",
    dosageGuide: "Dilute 1 sachet (100ml) in 10-20 litres of water. Apply to soil before planting or spray leaves and roots every 2-4 weeks.",
    uses: "Suitable for all vegetables: Tomatoes, Pepper, Cucumber, Okra, Corn, Spinach, Lettuce, and household gardens.",
    applicationMethod: "Administered with a knapsack sprayer, watering can, or hand mister.",
    howToUse: "FOR SOIL CONDITIONING: Dilute 1 sachet in knapsack sprayer, apply to soil before planting. AS A MICRO NUTRIENT: Mix 1 sachet (100mls) in 10-20 litres of water and apply or spray both on leaves and roots around soil. Repeat process after two weeks for best results.",
    benefits: [
      "Increases crop yield and vegetable harvest",
      "Enriches soil nutrients and restores damaged soil",
      "Prevents nutrient leaching and run-off",
      "Reduces household expenditure on vegetables",
      "Environmentally friendly and 100% organic"
    ],
    packageSizes: "Complete Kit containing 100ml AG Zyme + 5 vegetable seed varieties",
    howOftenToApply: "Apply every 2 to 4 weeks depending on plant growth stage and soil conditions.",
    seasonalRecommendations: {
      wetSeason: "Apply every 2 to 3 weeks. Soil retains moisture; reducing frequency avoids nutrient runoff.",
      drySeason: "Apply every 1 to 2 weeks. Adequate watering after each application helps nutrients reach roots."
    },
    division: { name: "Enzymes Agro", slug: "agro", tagline: "Agriculture Powered by Nature" },
    category: { name: "Turnkey Planting Kits", slug: "planting-kits" },
    images: [
      { url: "/images/products/prod-detail-price-2.jpeg", alt: "AG Zyme Home Gardening Kit Flyer", isPrimary: true, order: 1 },
      { url: "/images/products/ag-zyme.jpeg", alt: "AG Zyme Bottle", isPrimary: false, order: 2 },
    ],
    variants: [
      { id: "v-kit-1", name: "Complete Home Gardening Kit", sku: "ZE-KIT-001-STD", size: "Complete Kit", price: 12000, stockQuantity: 150 },
    ],
  },
  {
    id: "prod-coconut-wealth-kit",
    name: "Coconut Wealth Kit",
    slug: "coconut-wealth-kit",
    sku: "ZE-KIT-002",
    shortDescription: "Plant Today. Harvest Wealth Tomorrow. Build a Legacy with 4 hybrid dwarf coconut seedlings + Evergreen Zyme.",
    description: "CREATE A LIFETIME OF WEALTH WITH COCONUT WEALTH KIT!\n\nPlant Today. Harvest Wealth Tomorrow. Build a Legacy for Generations.\n\nImagine transforming your compound, backyard or unused land into a sustainable source of income for decades to come!\n\nWith the COCONUT WEALTH KIT from ZENITH ENERGY ENZYMES, you can begin your journey towards sustainable wealth creation through coconut farming.\n\nWHAT IS INSIDE THE COCONUT WEALTH KIT?\n🌴 4 enzyme-treated hybrid dwarf coconut seedlings.\n🌱 EVERGREEN ZYME organic liquid fertilizer to promote healthy root development and vigorous growth.\n\nNote: only 1 pack of Evergreen Zyme organic liquid fertilizer is all you need from planting until you start harvesting 4 coconut seedlings!\n\nWHY COCONUT WEALTH KIT?\n• Create a long-term source of generational income.\n• Enjoy fresh, nutritious coconuts for your family for years to come.\n• Transform unused land and compounds into productive assets.\n• Access potential markets through our coconut buy-back initiative, subject to agreed terms.\n• Promote a greener and healthier environment.\n• Build generational wealth for your children and grandchildren.\n\nTHINK BIG! GO COMMERCIAL!\nAre you a commercial farmer, landowner or agricultural investor? We also undertake the establishment of LARGE-SCALE COMMERCIAL COCONUT PLANTATIONS from 1 hectare to 1,000 hectares through plantation planning, seedling supply, planting, enzyme-based crop nutrition and technical support.\n\nCOCONUT WEALTH KIT — ONLY ₦60,000 (covering 4 enzyme-treated coconut seedlings plus 1 pack of Evergreen Zyme organic liquid fertilizer)\n\nDon't just own land. Make your land work for you! Join the coconut wealth revolution today!",
    basePrice: 60000,
    compareAtPrice: 75000,
    rating: 5.0,
    reviewCount: 215,
    stockQuantity: 90,
    unit: "Complete Coconut Wealth Kit",
    dosageGuide: "Apply Evergreen Zyme diluted around tree roots during planting and active vegetative development.",
    uses: "Compounds, residential estates, schools, hotels, private farms, and commercial coconut plantations.",
    applicationMethod: "Root drenching, knapsack sprayer, watering can, or drip irrigation.",
    howToUse: "Plant the 4 enzyme-treated hybrid dwarf seedlings in compound or field. Apply diluted Evergreen Zyme to root zone to spur vigorous root anchoring and rapid vegetative growth.",
    benefits: [
      "Generational income: Long-term food production and commercial returns for decades",
      "Compound farming: High-yield dwarf coconuts fit right in residential compounds",
      "Family nutrition: Fresh, organic coconuts year-round",
      "Greener environment: Improves air quality and contributes actively to climate action",
      "Potential buy-back initiative: Access to organized coconut markets"
    ],
    packageSizes: "4 hybrid dwarf seedlings + 1 pack Evergreen Zyme Organic Liquid Fertilizer",
    howOftenToApply: "Apply Evergreen Zyme every 2 to 4 weeks during establishment and seasonal cycles.",
    seasonalRecommendations: {
      wetSeason: "Apply every 2 to 3 weeks during wet season for strong trunk expansion.",
      drySeason: "Apply every 1 to 2 weeks with regular deep watering around base."
    },
    division: { name: "Enzymes Agro", slug: "agro", tagline: "Agriculture Powered by Nature" },
    category: { name: "Turnkey Planting Kits", slug: "planting-kits" },
    images: [
      { url: "/images/products/prod-detail-price-1.jpeg", alt: "Coconut Wealth Kit Flyer", isPrimary: true, order: 1 },
      { url: "/images/products/evergreen-zyme.jpeg", alt: "Evergreen Zyme Pack", isPrimary: false, order: 2 },
    ],
    variants: [
      { id: "v-coco-1", name: "Standard Compound Kit (4 Seedlings + Evergreen Zyme)", sku: "ZE-COCO-001", size: "4 Trees + Zyme", price: 60000, stockQuantity: 90 },
      { id: "v-coco-2", name: "Commercial Plantation Package (Inquire)", sku: "ZE-COCO-COMM", size: "Per Hectare", price: 385000, stockQuantity: 25 },
    ],
  },
  {
    id: "prod-agric-zyme-3x",
    name: "Agric Zyme 3x Organic Liquid Fertilizer",
    slug: "agric-zyme-3x",
    sku: "ZE-AGR-001",
    shortDescription: "Special blend of organic liquid fertilizer, organic pesticide, soil conditioner, and fertility booster all in one.",
    description: "Agric Zyme 3x is a high-potency bio-catalytic organic liquid fertilizer fortified with natural enzymes, mixed with biological pesticide, soil conditioner, and fertility booster all in one. It enriches soil nutrients, increases crop yield, restores damaged soil, produces healthy crops, and prevents soil leaching. It is non-hazardous, eco-friendly, and increases farmer profit.",
    basePrice: 12000,
    compareAtPrice: 15000,
    rating: 5.0,
    reviewCount: 310,
    stockQuantity: 400,
    unit: "100ml Sachet",
    dosageGuide: "Dilute 1 sachet (100ml) into 15-20 litres of water and apply directly to soil and around crops. Repeat after 2 weeks.",
    uses: "All crops: cereals, tubers, legumes, vegetables, fruit orchards, and cash crops.",
    applicationMethod: "Knapsack sprayer, watering can, or agricultural drone for large-scale farms.",
    howToUse: "Simply dilute 1 sachet of Agric Zyme 3X (100mls) into 15-20 litres of water and apply directly to the soil and around the plants or crops. Repeat the application after 2 weeks.",
    benefits: [
      "Increases crop yield significantly",
      "Enriches soil nutrients and restores depleted soil",
      "Produces healthy, nutrient-dense crops",
      "Prevents soil leaching",
      "Organic pesticide action repels harmful pests",
      "Non-hazardous and 100% environmentally friendly"
    ],
    packageSizes: "Available in sachets of 100mls",
    howOftenToApply: "Apply every 2 to 4 weeks depending on plant needs and soil condition.",
    seasonalRecommendations: {
      wetSeason: "Apply every 2 to 3 weeks. Soil retains more moisture; helps avoid nutrient runoff.",
      drySeason: "Apply every 1 to 2 weeks to cope with heat and drought stress. Water adequately after application."
    },
    division: { name: "Enzymes Agro", slug: "agro", tagline: "Agriculture Powered by Nature" },
    category: { name: "Organic Liquid Fertilizer", slug: "organic-liquid-fertilizer" },
    images: [
      { url: "/images/products/prod-detail-price-3.jpeg", alt: "Agric Zyme 3x Product Flyer", isPrimary: true, order: 1 },
      { url: "/images/products/agric-zyme-3x.jpeg", alt: "Agric Zyme 3x Bottle", isPrimary: false, order: 2 },
    ],
    variants: [
      { id: "v-az3-1", name: "100ml Sachet", sku: "ZE-AGR-001-100", size: "100ml", price: 12000, stockQuantity: 400 },
    ],
  },
  {
    id: "prod-ag-zyme",
    name: "AG Zyme Organic Soil Conditioner & Booster",
    slug: "ag-zyme",
    sku: "ZE-AGR-002",
    shortDescription: "Organic soil conditioner and fertilizer booster that makes soil nutrients freely available to crops.",
    description: "AG Zyme is a specialized organic soil conditioner and fertilizer booster engineered to revitalize soil structure, awaken beneficial soil biology, and make vital nutrients readily absorbable by crops. Proven to prevent leaching, restore damaged soils, increase crop yields, and maximize farm profitability.",
    basePrice: 12000,
    compareAtPrice: 14500,
    rating: 4.9,
    reviewCount: 198,
    stockQuantity: 280,
    unit: "100ml Sachet",
    dosageGuide: "Dilute 1 sachet in knapsack sprayer for pre-planting soil conditioning, or mix in 10-20 litres water for foliar and root feeding.",
    uses: "All vegetables (tomatoes, peppers, spinach, lettuce), grains, tubers, and legumes.",
    applicationMethod: "Knapsack sprayer, watering can, or drone application.",
    howToUse: "FOR SOIL CONDITIONING: Dilute 1 sachet in knapsack sprayer, apply to soil before planting. AS A MICRO NUTRIENT: Mix 1 sachet (100mls) in 10-20 litres of water and apply or spray both on leaves and roots around soil. Repeat after two weeks for best results.",
    benefits: [
      "Increases crop yield and harvest quality",
      "Enriches soil nutrients and restores degraded farmland",
      "Prevents fertilizer and nutrient leaching",
      "Maximizes farmer profits",
      "100% natural, safe, and environmentally friendly"
    ],
    packageSizes: "Available in sachets of 100mls",
    howOftenToApply: "Apply every 2 to 4 weeks depending on plant needs and soil condition.",
    seasonalRecommendations: {
      wetSeason: "Apply every 2 to 3 weeks.",
      drySeason: "Apply every 1 to 2 weeks with adequate watering."
    },
    division: { name: "Enzymes Agro", slug: "agro", tagline: "Agriculture Powered by Nature" },
    category: { name: "Organic Liquid Fertilizer", slug: "organic-liquid-fertilizer" },
    images: [
      { url: "/images/products/ag-zyme.jpeg", alt: "AG Zyme Bottle", isPrimary: true, order: 1 },
      { url: "/images/products/prod-detail-price-2.jpeg", alt: "AG Zyme Flyer", isPrimary: false, order: 2 },
    ],
    variants: [
      { id: "v-agz-1", name: "100ml Sachet", sku: "ZE-AGR-002-100", size: "100ml", price: 12000, stockQuantity: 280 },
    ],
  },
  {
    id: "prod-evergreen-zyme",
    name: "Evergreen Zyme Liquid Fertilizer for Tree Crops",
    slug: "evergreen-zyme",
    sku: "ZE-AGR-004",
    shortDescription: "Fortified organic liquid fertilizer for cash crop trees, orchards, horticulture, and commercial plantations.",
    description: "Evergreen Zyme is a fortified organic liquid fertilizer specifically engineered for tree crops, plantations, and horticultural landscapes. It stimulates deep root anchoring, robust wood expansion, rapid leaf canopy photosynthesis, and high-volume fruit bearing for oil palms, coconuts, citrus, cocoa, cashew, rubber, and ornamental turf.",
    basePrice: 12000,
    compareAtPrice: 15000,
    rating: 4.9,
    reviewCount: 142,
    stockQuantity: 210,
    unit: "100ml Sachet",
    dosageGuide: "Dilute 1 sachet (100ml) in 5-20 litres of water. Apply to both leaves and root base.",
    uses: "Cash crop trees (coconut, palm, cocoa, citrus, cashew), horticulture, turf, and commercial plantations.",
    applicationMethod: "Knapsack sprayer, watering can, or drone in large plantations.",
    howToUse: "Dilute 1 sachet (100mls) in 5-20 litres of water and apply both to the leaves and root zone around the base of the tree. Repeat application as needed.",
    benefits: [
      "Accelerates root and canopy growth in tree crops",
      "Increases fruit setting and harvest yield",
      "Conditions orchard soils and locks in nutrients",
      "Prevents leaching during heavy rains",
      "Safe, non-toxic, and environmentally friendly"
    ],
    packageSizes: "Available in sachets of 100mls",
    howOftenToApply: "Apply every 2 to 4 weeks depending on tree age and seasonal moisture.",
    seasonalRecommendations: {
      wetSeason: "Apply every 2 to 3 weeks during active vegetative spurts.",
      drySeason: "Apply every 1 to 2 weeks accompanied by root hydration."
    },
    division: { name: "Enzymes Agro", slug: "agro", tagline: "Agriculture Powered by Nature" },
    category: { name: "Organic Liquid Fertilizer", slug: "organic-liquid-fertilizer" },
    images: [
      { url: "/images/products/prod-detail-price-4.jpeg", alt: "Evergreen Zyme Product Flyer", isPrimary: true, order: 1 },
      { url: "/images/products/evergreen-zyme.jpeg", alt: "Evergreen Zyme Bottle", isPrimary: false, order: 2 },
    ],
    variants: [
      { id: "v-evz-1", name: "100ml Sachet", sku: "ZE-AGR-004-100", size: "100ml", price: 12000, stockQuantity: 210 },
    ],
  },
  {
    id: "prod-poultry-zyme",
    name: "Poultry Zyme Liquid Booster for Birds",
    slug: "poultry-zyme",
    sku: "ZE-LIV-001",
    shortDescription: "Organic liquid poultry supplement fortified with enzymes, designed to enhance feed conversion, health, and weight.",
    description: "Poultry Zyme Liquid is an organic dietary booster formulated with active digestive bio-catalysts for all poultry birds. It dramatically improves Feed Conversion Ratio (FCR), accelerates broiler weight gain, strengthens layer eggshells, minimizes foul ammonia odors in poultry pens, and reduces flock mortality.",
    basePrice: 10000,
    compareAtPrice: 12500,
    rating: 5.0,
    reviewCount: 260,
    stockQuantity: 350,
    unit: "Bottle",
    dosageGuide: "Add 1 ml of Poultry Zyme liquid supplement to each 1 litre of clean drinking water continuously.",
    uses: "All poultry birds: broilers, layers, cockerels, turkeys, ducks, and quails.",
    applicationMethod: "Administered directly into poultry drinkers and drinking water lines continuously.",
    howToUse: "Add 1ml of Poultry Zyme liquid supplement to each litre of clean drinking water continuously throughout the rearing cycle.",
    benefits: [
      "Improves feed digestion and accelerates weight gain",
      "Maximizes egg production and eggshell durability in layers",
      "Reduces pen odor and ammonia levels",
      "Boosts flock immunity and minimizes mortality",
      "Completely organic and free from harmful antibiotics"
    ],
    packageSizes: "Available in standard liquid containers",
    howOftenToApply: "Serve in daily drinking water continuously.",
    seasonalRecommendations: {
      wetSeason: "Continue continuous administration of 1ml per litre.",
      drySeason: "Helps birds withstand heat stress and dehydration; ensure uninterrupted clean water supply."
    },
    division: { name: "Enzymes Agro", slug: "agro", tagline: "Agriculture Powered by Nature" },
    category: { name: "Animal Feed & Supplements", slug: "organic-animal-supplements" },
    images: [
      { url: "/images/products/prod-detail-price-7.jpeg", alt: "Poultry Zyme Product Flyer", isPrimary: true, order: 1 },
      { url: "/images/products/poultry-zyme.jpeg", alt: "Poultry Zyme Bottle", isPrimary: false, order: 2 },
    ],
    variants: [
      { id: "v-pzm-1", name: "Standard Bottle", sku: "ZE-LIV-001-STD", size: "Standard Bottle", price: 10000, stockQuantity: 350 },
    ],
  },
  {
    id: "prod-fish-zyme",
    name: "Fish Zyme Liquid Feed & Pond Conditioner",
    slug: "fish-zyme",
    sku: "ZE-AQU-001",
    shortDescription: "Organic liquid fish booster and pond water conditioner for rapid aquatic growth and clean water.",
    description: "Fish Zyme is an advanced enzyme-driven liquid aquaculture supplement and pond ecological conditioner. It enhances nutrient uptake from fish feed, reduces water fouling by breaking down organic waste, speeds up fingerling to table-size maturation, and prevents aquatic mortality in catfish, tilapia, and other farmed fish.",
    basePrice: 10000,
    compareAtPrice: 13000,
    rating: 4.9,
    reviewCount: 175,
    stockQuantity: 220,
    unit: "Bottle",
    dosageGuide: "Mix into fish feed and apply directly into pond water according to water volume.",
    uses: "Catfish, tilapia, carp, fingerlings, juveniles, and all fresh/brackish aquaculture systems.",
    applicationMethod: "Mix with feed pellets or broadcast evenly across pond water.",
    howToUse: "Incorporate into daily feed preparation or administer into pond water to condition the microbial biome and reduce water toxicity.",
    benefits: [
      "Accelerates fish growth and reduces feed wastage",
      "Purifies pond water by digesting uneaten feed and fish excreta",
      "Reduces water change frequency",
      "Dramatically lowers fingerling mortality rates",
      "100% biological and safe for aquatic environments"
    ],
    packageSizes: "Available in standard liquid containers",
    howOftenToApply: "Administer with daily feed or weekly pond water conditioning.",
    division: { name: "Enzymes Agro", slug: "agro", tagline: "Agriculture Powered by Nature" },
    category: { name: "Animal Feed & Supplements", slug: "organic-animal-supplements" },
    images: [
      { url: "/images/products/prod-detail-price-6.jpeg", alt: "Fish Zyme Product Flyer", isPrimary: true, order: 1 },
      { url: "/images/products/fish-zyme.jpeg", alt: "Fish Zyme Bottle", isPrimary: false, order: 2 },
    ],
    variants: [
      { id: "v-fzm-1", name: "Standard Bottle", sku: "ZE-AQU-001-STD", size: "Standard Bottle", price: 10000, stockQuantity: 220 },
    ],
  },
  {
    id: "prod-livestock-zyme",
    name: "Livestock Zyme Liquid Feed & Supplement",
    slug: "livestock-zyme",
    sku: "ZE-LIV-002",
    shortDescription: "Nutrient absorption enzyme supplement for cows, goats, sheep, pigs, and large animals.",
    description: "Livestock Zyme liquid feed supplement ensures that ruminants and large animals fully digest and absorb all dietary nutrients from forage and feed. It optimizes meat and milk production, promotes healthy weight gain, prevents digestive bloat, and safeguards livestock health naturally.",
    basePrice: 10000,
    compareAtPrice: 12500,
    rating: 4.8,
    reviewCount: 130,
    stockQuantity: 190,
    unit: "Bottle",
    dosageGuide: "Administer into livestock drinking water or mix into prepared feed daily.",
    uses: "All large livestock: Cattle, dairy cows, goats, sheep, pigs, and horses.",
    applicationMethod: "Administered into drinking water troughs or blended into feed rations.",
    howToUse: "Add recommended dosage to livestock drinking water or mix with daily feed to ensure optimal digestive absorption.",
    benefits: [
      "Enhances feed nutrient absorption and assimilation",
      "Boosts milk yield and quality in dairy cattle and goats",
      "Accelerates fattening and weight gain in beef cattle and pigs",
      "Strengthens herd immune vitality and reduces medical costs",
      "Zero synthetic chemicals or harmful hormones"
    ],
    packageSizes: "Available in standard liquid containers",
    howOftenToApply: "Daily in drinking water or feed.",
    division: { name: "Enzymes Agro", slug: "agro", tagline: "Agriculture Powered by Nature" },
    category: { name: "Animal Feed & Supplements", slug: "organic-animal-supplements" },
    images: [
      { url: "/images/products/prod-detail-price-5.jpeg", alt: "Livestock Zyme Product Flyer", isPrimary: true, order: 1 },
      { url: "/images/products/livestock-zyme.jpeg", alt: "Livestock Zyme Bottle", isPrimary: false, order: 2 },
    ],
    variants: [
      { id: "v-lzm-1", name: "Standard Bottle", sku: "ZE-LIV-002-STD", size: "Standard Bottle", price: 10000, stockQuantity: 190 },
    ],
  },
  {
    id: "prod-pesti-zyme",
    name: "Pesti Zyme Organic Multipurpose Pesticide",
    slug: "pesti-zyme",
    sku: "ZE-PROT-001",
    shortDescription: "Natural eco-friendly biological pesticide designed to combat pests while being 100% safe for plants and humans.",
    description: "Pesti Zyme is a natural, eco-friendly enzyme pesticide engineered to combat a wide spectrum of agricultural pests, insects, and fungal threats without toxic chemical poisons. It repels pests naturally while preserving beneficial pollinator insects, ensuring safety for farm workers, children, and livestock.",
    basePrice: 7000,
    compareAtPrice: 9000,
    rating: 4.9,
    reviewCount: 188,
    stockQuantity: 270,
    unit: "100ml Sachet",
    dosageGuide: "Dilute 1 sachet (100ml) in 20 litres of water and spray with knapsack sprayer on affected crops.",
    uses: "All crops: Vegetables, cereals, grains, fruit trees, flowers, and ornamental plants.",
    applicationMethod: "Knapsack sprayer, hand sprayer, or watering can.",
    howToUse: "Dilute 1 sachet which is 100mls in 20 litres of water and spray with knapsack sprayer on affected plants. This will repel and eliminate pests on crops.",
    benefits: [
      "100% organic and biodegradable",
      "Completely safe for farmers, consumers, pets, and beneficial pollinators",
      "Prevents insect resistance development",
      "Leaves zero toxic chemical residues on harvested food",
      "Cost-effective pest protection"
    ],
    packageSizes: "Available in sachets of 100mls",
    howOftenToApply: "Apply every 7 to 14 days depending on pest pressure. In heavy infestations, apply weekly.",
    division: { name: "Enzymes Agro", slug: "agro", tagline: "Agriculture Powered by Nature" },
    category: { name: "Crop Protection", slug: "crop-protection" },
    images: [
      { url: "/images/products/prod-detail-price-8.jpeg", alt: "Pesti Zyme Product Flyer", isPrimary: true, order: 1 },
      { url: "/images/products/pesti-zyme.jpeg", alt: "Pesti Zyme Bottle", isPrimary: false, order: 2 },
    ],
    variants: [
      { id: "v-pzm-s1", name: "100ml Sachet", sku: "ZE-PROT-001-100", size: "100ml", price: 7000, stockQuantity: 270 },
    ],
  },
  {
    id: "prod-urea-zyme",
    name: "Urea Zyme Organic Liquid Urea Fortified with Enzymes",
    slug: "urea-zyme",
    sku: "ZE-FERT-001",
    shortDescription: "Organic nitrogen fertilizer fortified with enzymes and micronutrients for vigorous crop growth.",
    description: "Urea Zyme is a fortified organic liquid urea fertilizer combined with active bio-catalytic enzymes and essential plant micronutrients. It provides rapid nitrogen uptake without the scorching or soil acidification caused by synthetic granular urea. Dramatically accelerates tillering, vegetative growth, and harvest yields.",
    basePrice: 7000,
    compareAtPrice: 9500,
    rating: 4.8,
    reviewCount: 110,
    stockQuantity: 230,
    unit: "100ml Sachet",
    dosageGuide: "Dilute 1 sachet (100ml) in 1 knapsack sprayer (15-20L) and apply to roots and soil around crops.",
    uses: "All crops: cereals (maize, rice, sorghum), tubers (yam, cassava), vegetables, and tree crops.",
    applicationMethod: "Knapsack sprayer, watering can, or foliar spray. Shake well before use.",
    howToUse: "Dilute 1 sachet (100ml) in 1 knapsack sprayer and apply to root zone and surrounding soil. Repeat after two weeks or as desired.",
    benefits: [
      "Accelerates nitrogen uptake without scorching crops",
      "Increases crop yield and leafy vegetative vigor",
      "Enriches soil nutrients and prevents nitrogen leaching",
      "Restores depleted soils and boosts farmer profit",
      "Environmentally safe and 100% biodegradable"
    ],
    packageSizes: "Available in sachets of 100mls",
    howOftenToApply: "Apply every 2 to 4 weeks depending on plant growth stage and soil requirements.",
    seasonalRecommendations: {
      wetSeason: "Apply every 2 to 3 weeks. Soil retains moisture; avoids nutrient run-off.",
      drySeason: "Apply every 1 to 2 weeks with adequate irrigation."
    },
    division: { name: "Enzymes Agro", slug: "agro", tagline: "Agriculture Powered by Nature" },
    category: { name: "Organic Liquid Fertilizer", slug: "organic-liquid-fertilizer" },
    images: [
      { url: "/images/products/prod-detail-price-9.jpeg", alt: "Urea Zyme Product Flyer", isPrimary: true, order: 1 },
      { url: "/images/products/urea-zyme.jpeg", alt: "Urea Zyme Bottle", isPrimary: false, order: 2 },
    ],
    variants: [
      { id: "v-ur-1", name: "100ml Sachet", sku: "ZE-FERT-001-100", size: "100ml", price: 7000, stockQuantity: 230 },
    ],
  },
  {
    id: "prod-npk-zyme",
    name: "NPK Zyme Organic Liquid NPK Fortified with Enzymes",
    slug: "npk-zyme",
    sku: "ZE-FERT-002",
    shortDescription: "Organic liquid fertilizer fortified with balanced macro-nutrients (N-P-K) and bio-enzymes.",
    description: "NPK Zyme is an organic multi-nutrient liquid fertilizer fortified with balanced essential macronutrients (Nitrogen, Phosphorus, Potassium) and bio-active enzymes. Specially formulated to condition soil fertility, stimulate robust root systems, enhance flower and fruit setting, and ensure bumper crop yields.",
    basePrice: 7000,
    compareAtPrice: 9500,
    rating: 4.9,
    reviewCount: 165,
    stockQuantity: 250,
    unit: "100ml Sachet",
    dosageGuide: "Dilute 1 sachet (100ml) in 1 knapsack sprayer (15-20L) and apply to roots and soil around crops.",
    uses: "Suitable for all crops: cereals, tubers, vegetables, legumes, and tree crops.",
    applicationMethod: "Knapsack sprayer, watering can, or foliar application. Shake well before use.",
    howToUse: "Dilute 1 sachet (100ml) in one knapsack sprayer and apply directly to the root zone and soil around crops. Repeat after two weeks.",
    benefits: [
      "Balanced NPK nutrition powered by enzyme catalysts",
      "Increases crop yield and improves harvest quality",
      "Enriches soil nutrients and prevents leaching",
      "Boosts agricultural profitability",
      "Environmentally friendly and organic"
    ],
    packageSizes: "Available in sachets of 100mls",
    howOftenToApply: "Apply every 2 to 4 weeks depending on plant growth stage and soil fertility.",
    seasonalRecommendations: {
      wetSeason: "Apply every 2 to 3 weeks.",
      drySeason: "Apply every 1 to 2 weeks with adequate watering."
    },
    division: { name: "Enzymes Agro", slug: "agro", tagline: "Agriculture Powered by Nature" },
    category: { name: "Organic Liquid Fertilizer", slug: "organic-liquid-fertilizer" },
    images: [
      { url: "/images/products/prod-detail-price-10.jpeg", alt: "NPK Zyme Product Flyer", isPrimary: true, order: 1 },
      { url: "/images/products/npk-zyme.jpeg", alt: "NPK Zyme Bottle", isPrimary: false, order: 2 },
    ],
    variants: [
      { id: "v-npk-1", name: "100ml Sachet", sku: "ZE-FERT-002-100", size: "100ml", price: 7000, stockQuantity: 250 },
    ],
  },
  {
    id: "prod-herbi-zyme",
    name: "Herbi Zyme Organic Weed Control Catalyst",
    slug: "herbi-zyme",
    sku: "ZE-PROT-002",
    shortDescription: "Bio-catalytic weed inhibitor that prevents unwanted weed propagation without soil toxicity.",
    description: "Herbi Zyme provides eco-friendly weed inhibition without hazardous synthetic toxins. Formulated with organic plant-derived enzymes that suppress weed growth while maintaining fertile soil biology and earthworm activity.",
    basePrice: 10000,
    compareAtPrice: 12500,
    rating: 4.7,
    reviewCount: 88,
    stockQuantity: 180,
    unit: "Bottle",
    dosageGuide: "Dilute as recommended and spray on target weed growth before planting or along field ridges.",
    uses: "Farmlands, plantation borders, orchards, and agricultural clearings.",
    applicationMethod: "Knapsack sprayer.",
    benefits: [
      "Inhibits weed competition organically",
      "Leaves zero harmful chemical residues in soil or groundwater",
      "Safe for farm workers and animals",
      "Preserves natural soil microbiome"
    ],
    division: { name: "Enzymes Agro", slug: "agro", tagline: "Agriculture Powered by Nature" },
    category: { name: "Crop Protection", slug: "crop-protection" },
    images: [
      { url: "/images/products/herbi-zyme.jpeg", alt: "Herbi Zyme Bottle", isPrimary: true, order: 1 },
    ],
    variants: [
      { id: "v-hbz-1", name: "Standard Bottle", sku: "ZE-PROT-002-STD", size: "Standard Bottle", price: 10000, stockQuantity: 180 },
    ],
  },
];

export const FALLBACK_DIVISIONS = [
  {
    slug: "agro",
    name: "Zenith Energy Enzymes Agro",
    tagline: "Agriculture Powered by Nature · When Results Matter",
    description: "Providing organic liquid fertilizers (Agric Zyme 3x, AG Zyme, Urea Zyme, NPK Zyme, Evergreen Zyme), biological crop protectors (Pesti Zyme, Herbi Zyme), turnkey farming kits (Coconut Wealth Kit, AG Zyme Home Gardening Kit), and veterinary digestive enzymes (Poultry Zyme, Livestock Zyme, Fish Zyme). Developed to enhance crop maturation, prevent zoonotic ailments, and condition soil without synthetic degradation.",
    image: "/images/products/prod-detail-price-3.jpeg",
  },
  {
    slug: "envirotech",
    name: "Zenith Energy Enzymes EnviroTech",
    tagline: "Environmental & Industrial Ecology",
    description: "High-performance bio-catalytic enzymes engineered to accelerate the natural decomposition of complex hydrocarbons, petroleum sludge, and industrial effluents into environmentally safe byproducts.",
    image: "/images/programs/envirotech-program.svg",
  },
  {
    slug: "nutrition",
    name: "Zenith Energy Enzymes Nutrition",
    tagline: "Cellular Nutrition & Antioxidant Vitality",
    description: "Specialized dietary supplements designed to enhance mitochondrial energy synthesis, protect cardiovascular health, and support healthy cellular longevity.",
    image: "/images/programs/nutrition-program.svg",
  },
  {
    slug: "personal-care",
    name: "Zenith Energy Enzymes Personal Care",
    tagline: "Gentle Pet & Dermal Hygiene",
    description: "Organic pet grooming formulas and eco-conscious hygiene products which naturally eliminate organic odors at the source and support coat luster without harsh chemical residues.",
    image: "/images/programs/personal-care-program.svg",
  },
];
