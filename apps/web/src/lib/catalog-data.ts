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
  tagline?: string | null;
  origin?: string | null;
  packageContents?: string[] | null;
  includedSeeds?: string[] | null;
  targetAudience?: string[] | null;
  dosageGuide?: string | null;
  uses?: string | null;
  applicationMethod?: string | null;
  howToUse?: string | null;
  benefits?: string[] | null;
  packageSizes?: string | null;
  howOftenToApply?: string | null;
  seasonalRecommendations?: { wetSeason?: string; drySeason?: string; general?: string } | null;
  division?: { name: string; slug: string; tagline?: string | null } | null;
  category?: { name: string; slug: string } | null;
  images: Array<{ url: string; alt?: string | null; isPrimary?: boolean; order: number }>;
  variants: Array<{ id: string; name: string; sku: string; size?: string | null; price: number; stockQuantity?: number }>;
}

export const FALLBACK_PRODUCTS: ProductItem[] = [
  {
    "id": "prod-01",
    "name": "Coconut Wealth Kit",
    "slug": "coconut-wealth-kit",
    "sku": "ZE-PROD-01",
    "shortDescription": "Create Wealth, Fight Climate Change \u2014 Join the Coconut Revolution. Buy the Coconut Wealth Kit. Plant 4 coconuts in your compound.",
    "description": "A complete, high-yield coconut planting kit designed to turn your compound into a source of generational wealth while supporting environmental sustainability.",
    "basePrice": 38500,
    "compareAtPrice": 48125,
    "rating": 4.9,
    "reviewCount": 117,
    "stockQuantity": 150,
    "unit": "Pack / Bottle",
    "tagline": "Create Wealth, Fight Climate Change \u2014 Join the Coconut Revolution. Buy the Coconut Wealth Kit. Plant 4 coconuts in your compound.",
    "origin": "Made in Nigeria",
    "packageContents": [
      "4 Enzyme-Treated Hybrid Dwarf Coconut Seedlings \u2014 Selected for early fruiting and high productivity.",
      "1 Pack of Evergreen Zyme Organic Liquid Fertilizer \u2014 Specially formulated to support healthy roots, vigorous growth, and productive coconut trees."
    ],
    "includedSeeds": null,
    "targetAudience": [
      "Homeowners and compound farmers",
      "Residential estates",
      "Schools and hotels",
      "Farmers and public or private institutions"
    ],
    "uses": "Planting in compounds, Residential estates, Schools, Hotels, Farms, Public or private institutions looking to generate income, beautify their space, and green the environment",
    "applicationMethod": null,
    "howToUse": null,
    "benefits": [
      "Generational Income: Creates opportunities for long-term food production and commercial returns.",
      "Compound Farming: Grow high-yield coconuts right in your home compound or private space.",
      "Family Nutrition: Enjoy fresh, nutritious coconuts for your family for years to come.",
      "Environmental Greenery: Beautifies and greens your environment while improving air quality.",
      "Climate Action: Actively contributes to fighting climate change and environmental sustainability."
    ],
    "packageSizes": "Kit containing 4 dwarf hybrid coconut seedlings + 1 pack of Evergreen Zyme organic enzyme fertilizer",
    "howOftenToApply": null,
    "seasonalRecommendations": null,
    "division": {
      "name": "Enzymes Agro",
      "slug": "agro",
      "tagline": "Agriculture Powered by Nature"
    },
    "category": {
      "name": "Turnkey Planting Kits",
      "slug": "planting-kits"
    },
    "images": [
      {
        "url": "/images/products/evergreen-zyme.jpeg",
        "alt": "Coconut Wealth Kit with Evergreen Zyme",
        "isPrimary": true,
        "order": 1
      }
    ],
    "variants": [
      {
        "id": "v-coco-1",
        "name": "Standard Kit (4 Seedlings + Evergreen Zyme)",
        "sku": "ZE-COCO-001",
        "size": "4 Seedlings + 1 Pack",
        "price": 38500,
        "stockQuantity": 90
      }
    ]
  },
  {
    "id": "prod-02",
    "name": "AG Zyme Organic Home Gardening Kit, Fertilizer & Planting Seeds Combo",
    "slug": "ag-zyme-home-gardening-kit",
    "sku": "ZE-PROD-02",
    "shortDescription": "AG Zyme 3in1 Soil Conditioner & Growth Enhancer Fortified with Micronutrients \u2014 For Healthy Plants and Bountiful Harvests",
    "description": "AG Zyme is an organic soil conditioner and fertilizer booster. AG Zyme conditions the soil & make the soil nutrient available to crops. It is suitable for all vegetables.",
    "basePrice": 12000,
    "compareAtPrice": 15000,
    "rating": 4.9,
    "reviewCount": 124,
    "stockQuantity": 150,
    "unit": "Pack / Bottle",
    "tagline": "AG Zyme 3in1 Soil Conditioner & Growth Enhancer Fortified with Micronutrients \u2014 For Healthy Plants and Bountiful Harvests",
    "origin": "Made in Nigeria",
    "packageContents": null,
    "includedSeeds": [
      "Vegetable Pepper",
      "Early Sunglow Corn",
      "Vegetable Tomato",
      "Cucumber",
      "Vegetable Okra"
    ],
    "targetAudience": null,
    "uses": "All vegetables: Tomatoes, Pepper, spinach, lettuce etc.",
    "applicationMethod": "AG Zyme can be administered with a knapsack sprayer, a watering can or a drone in very large farms.",
    "howToUse": "FOR SOIL CONDITIONING: Simply dilute 1 sachet in knapsack sparayer then apply to the soil before planting.\n\nAS A MICRO NUTRIENT: Simply Mix 1 sachet (100mls) in 10-20 litres of water and apply or spray both on the leaves and on the root around the soil. For better result, repeat process after two weeks.",
    "benefits": [
      "It increases crop yield",
      "It enriches soil nutrient",
      "It restores damaged soil",
      "It prevents leaching",
      "It increases farmers' profit",
      "It is environmentally friendly"
    ],
    "packageSizes": "100ml sachets",
    "howOftenToApply": "Every 2 to 4 weeks, depending on your plant's needs and soil condition. Follow specific product instructions for best results.",
    "seasonalRecommendations": {
      "wetSeason": "Apply every 2 to 3 weeks. Since the soil retains more moisture, reducing the frequency helps avoid nutrient runoff and over-saturation",
      "drySeason": "Apply every 1 to 2 weeks, as plant may need extra nutrients to cope with the stress from heat and dryness. Ensure adequate watering after each application to help nutrient reach the roots."
    },
    "division": {
      "name": "Enzymes Agro",
      "slug": "agro",
      "tagline": "Agriculture Powered by Nature"
    },
    "category": {
      "name": "Turnkey Planting Kits",
      "slug": "planting-kits"
    },
    "images": [
      {
        "url": "/images/products/ag-zyme.jpeg",
        "alt": "AG Zyme Home Gardening Kit Box with Seeds",
        "isPrimary": true,
        "order": 1
      }
    ],
    "variants": [
      {
        "id": "v-kit-1",
        "name": "Complete Home Gardening Kit",
        "sku": "ZE-KIT-001",
        "size": "Complete Kit",
        "price": 12000,
        "stockQuantity": 150
      }
    ]
  },
  {
    "id": "prod-03",
    "name": "Agric Zyme 3x Organic Liquid Fertilizer, Booster & Pesticide Fortified With Enzymes",
    "slug": "agric-zyme-3x",
    "sku": "ZE-PROD-03",
    "shortDescription": "Organic Liquid Fertilizer With Booster & Pesticide",
    "description": "Organic liquid fertilizer with soil conditioner & pesticide all in one",
    "basePrice": 12000,
    "compareAtPrice": 15000,
    "rating": 4.9,
    "reviewCount": 131,
    "stockQuantity": 150,
    "unit": "Pack / Bottle",
    "tagline": "Organic Liquid Fertilizer With Booster & Pesticide",
    "origin": "Made in Nigeria",
    "packageContents": null,
    "includedSeeds": null,
    "targetAudience": null,
    "uses": "Special blend of organic liquid fertilizer, mixed with organic pesticide, soil conditioner, and fertility booster, Cereals (Maize, Rice, Sorghum, Millet, Wheat), Vegetables (Tomato, Pepper, Okra, Cabbage, Onion, etc.), Cash Crops (Cocoa, Cashew, Oil Palm and all Agricultural Crops) and ornamentals",
    "applicationMethod": "Agric Zyme 3x can be administered with a knapsack sprayer, a watering can or a drone in very large farms.",
    "howToUse": "Simply dilute 1 sachet of Agric Zyme 3X (100mls) into 15-20 litres of water and apply directly to the soil and around the plants or crops. Repeat the application after 2 weeks. Agri Zyme 3X contains both organic liquid fertilizer, booster and pesticide.",
    "benefits": [
      "It enriches soil nutrients",
      "It increases crop yield",
      "It restores damaged soil",
      "It produces healthy crops",
      "It prevents soil leaching",
      "It is non-hazardous",
      "It is environmentally friendly"
    ],
    "packageSizes": "100ml sachets, 1 Litre (10 x 100 ml Sachets)",
    "howOftenToApply": "Every 2 to 4 weeks, depending on your plant's needs and soil condition. Follow specific product instructions for best results.",
    "seasonalRecommendations": {
      "wetSeason": "Apply every 2 to 3 weeks. Since the soil retains more moisture, reducing the frequency helps avoid nutrient runoff and over-saturation",
      "drySeason": "Apply every 1 to 2 weeks, as plant may need extra nutrients to cope with the stress from heat and dryness. Ensure adequate watering after each application to help nutrient reach the roots."
    },
    "division": {
      "name": "Enzymes Agro",
      "slug": "agro",
      "tagline": "Agriculture Powered by Nature"
    },
    "category": {
      "name": "Crop & Weed Protection",
      "slug": "crop-protection"
    },
    "images": [
      {
        "url": "/images/products/agric-zyme-3x.jpeg",
        "alt": "Agric Zyme 3X Organic Liquid Fertilizer",
        "isPrimary": true,
        "order": 1
      }
    ],
    "variants": [
      {
        "id": "v-agr-1",
        "name": "100ml Sachet",
        "sku": "ZE-AGR-100",
        "size": "100ml",
        "price": 1200,
        "stockQuantity": 200
      },
      {
        "id": "v-agr-2",
        "name": "1 Litre Box (10 x 100ml Sachets)",
        "sku": "ZE-AGR-1L",
        "size": "1 Litre",
        "price": 12000,
        "stockQuantity": 150
      }
    ]
  },
  {
    "id": "prod-04",
    "name": "Evergreen Zyme Organic Liquid Fertilizer For Tree Crops & Horticulture",
    "slug": "evergreen-zyme",
    "sku": "ZE-PROD-04",
    "shortDescription": "Organic Liquid Fertilizer for Tree Crops",
    "description": "Fortified organic liquid fertilizer for all cash crop trees, horticulture and landscaping",
    "basePrice": 12000,
    "compareAtPrice": 15000,
    "rating": 4.9,
    "reviewCount": 138,
    "stockQuantity": 150,
    "unit": "Pack / Bottle",
    "tagline": "Organic Liquid Fertilizer for Tree Crops",
    "origin": "Made in Nigeria",
    "packageContents": null,
    "includedSeeds": null,
    "targetAudience": null,
    "uses": "All cash crops (Palm trees, Plantain, Banana, Cocoa, Rubber, Oranges etc.), Horticulture, Landscaping",
    "applicationMethod": "Evergreen zyme can be administered with a knapsack sprayer, a watering can, or drone in large farms.",
    "howToUse": "Dilute 1 sachet (100mls) in 5-20 litres of water and apply both to the leaves, stem and soil around the root of the plant. Application should be done once a month to keep plant green all year round.",
    "benefits": [
      "It increases crop yield",
      "It increases the available nutrient around the crop thereby resulting in faster growth.",
      "It helps to lock in moisture at the root of the plant thereby reducing the impact of drought on the plant.",
      "It produces healthy crops",
      "It reduces cost of water management",
      "It ensures shorter maturity period",
      "It is environmentally friendly"
    ],
    "packageSizes": "100ml sachets, 1 Litre (10 x 100 ml Sachets)",
    "howOftenToApply": "Every 2 to 4 weeks depending on your plant's needs and soil condition (or once a month to keep plants green all year round per usage instructions).",
    "seasonalRecommendations": {
      "wetSeason": "Apply every 2 to 3 weeks. Since the soil retains more moisture, reducing the frequency helps avoid nutrient runoff and over-saturation",
      "drySeason": "Apply every 1 to 2 weeks, as plant may need extra nutrients to cope with the stress from heat and dryness. Ensure adequate watering after each application to help nutrient reach the roots."
    },
    "division": {
      "name": "Enzymes Agro",
      "slug": "agro",
      "tagline": "Agriculture Powered by Nature"
    },
    "category": {
      "name": "Crop & Weed Protection",
      "slug": "crop-protection"
    },
    "images": [
      {
        "url": "/images/products/evergreen-zyme.jpeg",
        "alt": "Evergreen Zyme Organic Liquid Fertilizer",
        "isPrimary": true,
        "order": 1
      }
    ],
    "variants": [
      {
        "id": "v-evergreen-zyme-1",
        "name": "Standard Unit",
        "sku": "ZE-PROD-04-STD",
        "size": "100ml sachets, 1 Litre (10 x 100 ml Sachets)",
        "price": 12000,
        "stockQuantity": 100
      }
    ]
  },
  {
    "id": "prod-05",
    "name": "Livestock Zyme Liquid Feed & Supplement For Livestock Farming",
    "slug": "livestock-zyme",
    "sku": "ZE-PROD-05",
    "shortDescription": "Organic Liquid Supplement \u2014 Livestock Zyme Formula for Healthy Livestock",
    "description": "Livestock Zyme liquid feed ensures the animals will absorb the nutrients from their feed to enable them have enhanced growth and increased milk production.",
    "basePrice": 10000,
    "compareAtPrice": 12500,
    "rating": 4.9,
    "reviewCount": 145,
    "stockQuantity": 150,
    "unit": "Pack / Bottle",
    "tagline": "Organic Liquid Supplement \u2014 Livestock Zyme Formula for Healthy Livestock",
    "origin": "Made in Nigeria",
    "packageContents": null,
    "includedSeeds": null,
    "targetAudience": null,
    "uses": "All large animals \u2014 Cows, Goats, Sheeps, pigs, etc.",
    "applicationMethod": "Livestock zyme is administered into livestock drinking water and served regularly.",
    "howToUse": "Simply add 1 sachet (100mls) of livestock zyme in 10-20 litres of water and feed animals normally.\n\nLivestock Zyme liquid suppliment can be used by all livestock as from 7 days old; younger animals can also benefit, as it is harmless.",
    "benefits": [
      "Increases farmers' profits",
      "Reduces animal grazing stress",
      "Increases animal carcass meat",
      "Enhances growth and increases milk production (noted in description)"
    ],
    "packageSizes": "100ml sachets, 1 Litre (10 x 100 ml Sachets)",
    "howOftenToApply": "Add a sachet (100ml) of livestock zyme liquid suppliment to 10-20 litres of drinking water daily",
    "seasonalRecommendations": {
      "general": "Follow the guidline of adding a sachet (100mls) of livestock Zyme into 10-20 litres of drinking water daily."
    },
    "division": {
      "name": "Enzymes Agro",
      "slug": "agro",
      "tagline": "Agriculture Powered by Nature"
    },
    "category": {
      "name": "Animal Feed & Supplements",
      "slug": "organic-animal-supplements"
    },
    "images": [
      {
        "url": "/images/products/livestock-zyme.jpeg",
        "alt": "Livestock Zyme Liquid Feed & Supplement",
        "isPrimary": true,
        "order": 1
      }
    ],
    "variants": [
      {
        "id": "v-livestock-zyme-1",
        "name": "Standard Unit",
        "sku": "ZE-PROD-05-STD",
        "size": "100ml sachets, 1 Litre (10 x 100 ml Sachets)",
        "price": 10000,
        "stockQuantity": 100
      }
    ]
  },
  {
    "id": "prod-06",
    "name": "Fish Zyme Liquid Feed & Supplement For Fish Farming",
    "slug": "fish-zyme",
    "sku": "ZE-PROD-06",
    "shortDescription": "Organic Liquid Fish Booster And Pond Conditioner",
    "description": "Organic liquid fish booster and pond conditioner for a bumper harvest.",
    "basePrice": 10000,
    "compareAtPrice": 12500,
    "rating": 4.9,
    "reviewCount": 152,
    "stockQuantity": 150,
    "unit": "Pack / Bottle",
    "tagline": "Organic Liquid Fish Booster And Pond Conditioner",
    "origin": "Made in Nigeria",
    "packageContents": null,
    "includedSeeds": null,
    "targetAudience": null,
    "uses": "Fish pond fertilization and curing before introducing fish, Fish pond regular conditioning, Fish feed preparation",
    "applicationMethod": "Water dilution for ponds or direct addition to fish feed.",
    "howToUse": "For small ponds (\u22641,000 fish): Simply dilute 1/4 bottle of Fish-Zyme Formulator into 20 litres of water and apply evenly across the pond.\n\nFor large ponds (>1,000 fish): Use 1/2 bottle in 40 litres of water and apply evenly throughout the pond.\n\nFor pond fertilization: Simply empty 1 bottle into the pond, fill with water, allow it to stand for 72 hours, and then wash. Repeat this process after stocking fish.\n\nFor feed preparation: Add 20 mls to 5 kg of fish feed.",
    "benefits": [
      "Enhanced feed utilization",
      "Accelerated growth rate",
      "Improved immune response",
      "Better water quality due to reduced waste"
    ],
    "packageSizes": "100ml sachets, 1 Litre (10 x 100 ml Sachets)",
    "howOftenToApply": "Apply 1 sachet daily or as required based on fish species, volume and farming goal.",
    "seasonalRecommendations": {
      "general": "More frequent applications are beneficial during peak growth seasons, but can be adjusted based on water temperature and fish metabolism."
    },
    "division": {
      "name": "Enzymes Agro",
      "slug": "agro",
      "tagline": "Agriculture Powered by Nature"
    },
    "category": {
      "name": "Animal Feed & Supplements",
      "slug": "organic-animal-supplements"
    },
    "images": [
      {
        "url": "/images/products/fish-zyme.jpeg",
        "alt": "Fish Zyme Liquid Feed & Supplement",
        "isPrimary": true,
        "order": 1
      }
    ],
    "variants": [
      {
        "id": "v-fish-zyme-1",
        "name": "Standard Unit",
        "sku": "ZE-PROD-06-STD",
        "size": "100ml sachets, 1 Litre (10 x 100 ml Sachets)",
        "price": 10000,
        "stockQuantity": 100
      }
    ]
  },
  {
    "id": "prod-07",
    "name": "Poultry Zyme Liquid Booster For Poultry Birds",
    "slug": "poultry-zyme",
    "sku": "ZE-PROD-07",
    "shortDescription": "Organic Liquid Poultry Supplement \u2014 For Healthy Poultry",
    "description": "Organic liquid poultry supplement fortified with enzy,es, made to enhance feed absorption ratio for poultry birds.",
    "basePrice": 10000,
    "compareAtPrice": 12500,
    "rating": 4.9,
    "reviewCount": 159,
    "stockQuantity": 150,
    "unit": "Pack / Bottle",
    "tagline": "Organic Liquid Poultry Supplement \u2014 For Healthy Poultry",
    "origin": "Made in Nigeria",
    "packageContents": null,
    "includedSeeds": null,
    "targetAudience": null,
    "uses": "All birds, broilers, layers, turkeys etc.",
    "applicationMethod": "Poultry Zyme is adminitered into poultry drinker and serve regulary for all birds",
    "howToUse": "For smal poultry farm: dilute 1 sachet (100mls) in 10-20 litres of water or feed and serve the birds normally in their drinker containers\n\nFor large poultry farm: simply empty 10 sachets of poultry zyme liquid feed into 2,000 litres of water and serve the birds normaly in their drinkers",
    "benefits": [
      "Enhances egg laying ability",
      "Enhances growth due to absorption and assimilation of nutrient from feed",
      "Environmentally friendly",
      "Eliminates poultry odour"
    ],
    "packageSizes": "100ml sachets, 1 Litre (10 x 100 ml Sachets)",
    "howOftenToApply": "Add 1 ml of Poultry Zyme liquid supplement to each litre of drinking water continously",
    "seasonalRecommendations": {
      "general": "Follow the guideline of adding 1ml of poultry Zyme into 1 litre of drinking water continously."
    },
    "division": {
      "name": "Enzymes Agro",
      "slug": "agro",
      "tagline": "Agriculture Powered by Nature"
    },
    "category": {
      "name": "Animal Feed & Supplements",
      "slug": "organic-animal-supplements"
    },
    "images": [
      {
        "url": "/images/products/poultry-zyme.jpeg",
        "alt": "Poultry Zyme Liquid Booster",
        "isPrimary": true,
        "order": 1
      }
    ],
    "variants": [
      {
        "id": "v-poultry-zyme-1",
        "name": "Standard Unit",
        "sku": "ZE-PROD-07-STD",
        "size": "100ml sachets, 1 Litre (10 x 100 ml Sachets)",
        "price": 10000,
        "stockQuantity": 100
      }
    ]
  },
  {
    "id": "prod-08",
    "name": "Pesti Zyme Organic Liquid Multipurpose Pesticide",
    "slug": "pesti-zyme",
    "sku": "ZE-PROD-08",
    "shortDescription": "Organic Insect Zyme For All Crops",
    "description": "Pesti Zyme is a natural eco-friendly pesticide designed to combat a wide range of pests while being safe for plants, humans, and the environment",
    "basePrice": 7000,
    "compareAtPrice": 8750,
    "rating": 4.9,
    "reviewCount": 166,
    "stockQuantity": 150,
    "unit": "Pack / Bottle",
    "tagline": "Organic Insect Zyme For All Crops",
    "origin": "Made in Nigeria",
    "packageContents": null,
    "includedSeeds": null,
    "targetAudience": null,
    "uses": "All crops: Vegetables, cereals, grains, fruit trees, flower etc.",
    "applicationMethod": "Dilute recommended dose in water and apply through knapsack sprayer or watering can.",
    "howToUse": "Dilute 1 sachet which is 100mls in 20 litres of water and spray with knapsack sprayer on affected plant. This will repel all pest on",
    "benefits": [
      "Organic and biodegradable, ensuring safety for plants, humans, pets and beneficial insects.",
      "Helps maintain a healthy ecosystem and reduce pest populations naturally."
    ],
    "packageSizes": "100ml sachets, 1 Litre (10 x 100 ml Sachets)",
    "howOftenToApply": "Every 7 to 14 days, depending on pest severity and environmental conditions. Weekly in cases of heavy infestation; bi-weekly in lighter cases.",
    "seasonalRecommendations": null,
    "division": {
      "name": "Enzymes Agro",
      "slug": "agro",
      "tagline": "Agriculture Powered by Nature"
    },
    "category": {
      "name": "Crop & Weed Protection",
      "slug": "crop-protection"
    },
    "images": [
      {
        "url": "/images/products/pesti-zyme.jpeg",
        "alt": "Pesti Zyme Organic Multipurpose Pesticide",
        "isPrimary": true,
        "order": 1
      }
    ],
    "variants": [
      {
        "id": "v-pesti-zyme-1",
        "name": "Standard Unit",
        "sku": "ZE-PROD-08-STD",
        "size": "100ml sachets, 1 Litre (10 x 100 ml Sachets)",
        "price": 7000,
        "stockQuantity": 100
      }
    ]
  },
  {
    "id": "prod-09",
    "name": "Urea Zyme Organic Liquid Urea Fortified With Enzymes for crop farming",
    "slug": "urea-zyme",
    "sku": "ZE-PROD-09",
    "shortDescription": "Liquid Urea Fertilizer Fortified With Enzymes",
    "description": "Urea Zyme is an organic fertilizer fortified with enzymes and micronutrients.",
    "basePrice": 7000,
    "compareAtPrice": 8750,
    "rating": 4.9,
    "reviewCount": 173,
    "stockQuantity": 150,
    "unit": "Pack / Bottle",
    "tagline": "Liquid Urea Fertilizer Fortified With Enzymes",
    "origin": "Made in Nigeria",
    "packageContents": null,
    "includedSeeds": null,
    "targetAudience": null,
    "uses": "Suitable for all crops: cereals, tubers, vegetables and tree crops",
    "applicationMethod": "Dilute the recommended dose in water, then apply directly to the soil near the root zone or as a foliar spray. Shake well before use",
    "howToUse": "Dilute 1 sachets which is 100 ml in 1 knapsack sprayer and apply to the root and the soil around the crops. Repeat process after two weeks or as desired.",
    "benefits": [
      "It increases crop yield",
      "It enriches soil nutrient",
      "It restores damaged soil",
      "It prevents leaching",
      "It increases farmers' profit",
      "It is environmentally friendly"
    ],
    "packageSizes": "100ml sachets, 1 Litre (10 x 100 ml Sachets)",
    "howOftenToApply": "Every 2 to 4 weeks, depending on your plant's needs and soil condition. Follow specific product instructions for best results.",
    "seasonalRecommendations": {
      "wetSeason": "Apply every 2 to 3 weeks. Since the soil retains more moisture, reducing the frequency helps avoid nutrient runoff and over-saturation",
      "drySeason": "Apply every 1 to 2 weeks, as plant may need extra nutrients to cope with the stress from heat and dryness. Ensure adequate watering after each application to help nutrient reach the roots."
    },
    "division": {
      "name": "Enzymes Agro",
      "slug": "agro",
      "tagline": "Agriculture Powered by Nature"
    },
    "category": {
      "name": "Crop & Weed Protection",
      "slug": "crop-protection"
    },
    "images": [
      {
        "url": "/images/products/urea-zyme.jpeg",
        "alt": "Urea Zyme Organic Liquid Urea",
        "isPrimary": true,
        "order": 1
      }
    ],
    "variants": [
      {
        "id": "v-urea-zyme-1",
        "name": "Standard Unit",
        "sku": "ZE-PROD-09-STD",
        "size": "100ml sachets, 1 Litre (10 x 100 ml Sachets)",
        "price": 7000,
        "stockQuantity": 100
      }
    ]
  },
  {
    "id": "prod-10",
    "name": "NPK Zyme Organic Liquid NPK Zyme Fortified With Enzymes",
    "slug": "npk-zyme",
    "sku": "ZE-PROD-10",
    "shortDescription": "Organic Liquid NPK Fertilizer Fortified With Enzymes",
    "description": "NPK Zyme is an organic fertilizer fortified with essential macronutrients (Nitrogen, Phophosrus, potassium) and enzymes, formulated to improve soil fertility, plant health and enhance nutrient absorption",
    "basePrice": 7000,
    "compareAtPrice": 8750,
    "rating": 4.9,
    "reviewCount": 180,
    "stockQuantity": 150,
    "unit": "Pack / Bottle",
    "tagline": "Organic Liquid NPK Fertilizer Fortified With Enzymes",
    "origin": "Made in Nigeria",
    "packageContents": null,
    "includedSeeds": null,
    "targetAudience": null,
    "uses": "Suitable for all crops: cereals, tubers, vegetables and tree crops",
    "applicationMethod": "Dilute the recommended dose in water, then apply directly to the soil near the root zone or as a foliar spray. Shake well before use",
    "howToUse": "Dilute 1 sachets which is (100mls) in one knapsack sprayer and apply to the root and the soil around the crops. Repeat process after two weeks or as desired.",
    "benefits": [
      "It increases crop yield",
      "It enriches soil nutrient",
      "It restores damaged soil",
      "It prevents leaching",
      "It increases farmers' profit",
      "It is environmentally friendly"
    ],
    "packageSizes": "100ml sachets, 1 Litre (10 x 100 ml Sachets)",
    "howOftenToApply": "Every 2 to 4 weeks, depending on your plant's needs and soil condition. Follow specific product instructions for best results.",
    "seasonalRecommendations": {
      "wetSeason": "Apply every 2 to 3 weeks. Since the soil retains more moisture, reducing the frequency helps avoid nutrient runoff and over-saturation",
      "drySeason": "Apply every 1 to 2 weeks, as plant may need extra nutrients to cope with the stress from heat and dryness. Ensure adequate watering after each application to help nutrient reach the roots."
    },
    "division": {
      "name": "Enzymes Agro",
      "slug": "agro",
      "tagline": "Agriculture Powered by Nature"
    },
    "category": {
      "name": "Crop & Weed Protection",
      "slug": "crop-protection"
    },
    "images": [
      {
        "url": "/images/products/npk-zyme.jpeg",
        "alt": "NPK Zyme Organic Liquid NPK Fertilizer",
        "isPrimary": true,
        "order": 1
      }
    ],
    "variants": [
      {
        "id": "v-npk-zyme-1",
        "name": "Standard Unit",
        "sku": "ZE-PROD-10-STD",
        "size": "100ml sachets, 1 Litre (10 x 100 ml Sachets)",
        "price": 7000,
        "stockQuantity": 100
      }
    ]
  },
  {
    "id": "prod-11",
    "name": "Herbi Zyme Organic Herbicide for Weed Control",
    "slug": "herbi-zyme",
    "sku": "ZE-PROT-002",
    "shortDescription": "Herbi Zyme is an organic herbicide designed to control unwanted vegetation without harming beneficial plants, soil health, or the surrounding environment.",
    "description": "Herbi Zyme is an organic herbicide that is a non-toxic, eco-friendly solution designed to control unwanted vegetation without harming beneficial plants, soil health, or the environment. Formulated with organic enzyme complexes that break down plant cell structures, it controls invasive weeds while preserving grass health and soil microbiome.",
    "basePrice": 10000,
    "compareAtPrice": 12500,
    "rating": 4.8,
    "reviewCount": 94,
    "stockQuantity": 160,
    "unit": "1 Litre (10 x 100ml Sachets)",
    "tagline": "Organic Herbicide for Weed Control \u2014 When Results Matter",
    "origin": "Made in Nigeria",
    "packageContents": [
      "10 Sachets of 100ml Herbi Zyme Organic Herbicide (1 Litre total)",
      "Instruction & Application Protocol Guide"
    ],
    "packageSizes": "100ml sachets, 1 Litre (10 x 100 ml Sachets)",
    "uses": "Vegetable & flower gardens, lawns, driveways & paths, agricultural fields, orchards & vineyards.",
    "targetAudience": [
      "Commercial and smallholder farmers",
      "Landscapers and gardeners",
      "Estate managers and golf course superintendents"
    ],
    "applicationMethod": "Knapsack sprayer, watering can, or tractor-mounted field sprayer.",
    "howToUse": "Shake well before use. Dilute 20-100 litres of water and spray evenly directly onto weeds until fully coated. Reapply as needed, typically every 2-3 weeks or after rainfall to maintain weed control.",
    "benefits": [
      "Eco-friendly weed control without toxic synthetic chemicals",
      "Preserves natural soil microbiome and earthworms",
      "Rapid foliar knockdown action",
      "100% biodegradable and safe for farm workers and animals"
    ],
    "howOftenToApply": "Reapply every 2-3 weeks or as needed after rainfall to maintain weed control.",
    "seasonalRecommendations": {
      "general": "Apply during active weed growth before weeds reach flowering or seed-bearing stage."
    },
    "division": {
      "name": "Enzymes Agro",
      "slug": "agro",
      "tagline": "Agriculture Powered by Nature"
    },
    "category": {
      "name": "Crop & Weed Protection",
      "slug": "crop-protection"
    },
    "images": [
      {
        "url": "/images/products/herbi-zyme.jpeg",
        "alt": "Herbi Zyme Organic Herbicide for Weed Control",
        "isPrimary": true,
        "order": 1
      }
    ],
    "variants": [
      {
        "id": "v-hrb-1",
        "name": "100ml Sachet",
        "sku": "ZE-HRB-100",
        "size": "100ml",
        "price": 1000,
        "stockQuantity": 200
      },
      {
        "id": "v-hrb-2",
        "name": "1 Litre Box (10 x 100ml Sachets)",
        "sku": "ZE-HRB-1L",
        "size": "1 Litre",
        "price": 10000,
        "stockQuantity": 160
      }
    ]
  }
];

export const FALLBACK_DIVISIONS = [
  {
    slug: "agro",
    name: "Zenith Energy Enzymes Agro",
    tagline: "Agriculture Powered by Nature · When Results Matter",
    description: "Providing organic liquid fertilizers (Agric Zyme 3x, AG Zyme, Urea Zyme, NPK Zyme, Evergreen Zyme), biological crop protectors (Pesti Zyme, Herbi Zyme), turnkey farming kits (Coconut Wealth Kit, AG Zyme Home Gardening Kit), and veterinary digestive supplements (Poultry Zyme, Livestock Zyme, Fish Zyme). Engineered to double yields and condition soil naturally.",
    image: "/images/products/agric-zyme-3x.jpeg",
  },
  {
    slug: "envirotech",
    name: "Zenith Energy Enzymes EnviroTech",
    tagline: "Environmental & Industrial Ecology",
    description: "High-performance bio-catalytic enzymes engineered to accelerate the natural decomposition of complex hydrocarbons, petroleum sludge, and industrial effluents into environmentally safe byproducts.",
    image: "/images/programs/envirotech-program.jpg",
  },
  {
    slug: "nutrition",
    name: "Zenith Energy Enzymes Nutrition",
    tagline: "Cellular Nutrition & Antioxidant Vitality",
    description: "Specialized dietary supplements designed to enhance mitochondrial energy synthesis, protect cardiovascular health, and support healthy cellular longevity.",
    image: "/images/programs/nutrition-program.jpg",
  },
  {
    slug: "personal-care",
    name: "Zenith Energy Enzymes Personal Care",
    tagline: "Gentle Pet & Dermal Hygiene",
    description: "Organic pet grooming formulas and eco-conscious hygiene products which naturally eliminate organic odors at the source and support coat luster without harsh chemical residues.",
    image: "/images/programs/personal-care-program.jpg",
  },
];
