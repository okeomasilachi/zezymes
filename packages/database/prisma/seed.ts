import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  console.log("🌱 Starting database seeding...");

  // 1. Divisions
  const agro = await prisma.productDivision.upsert({
    where: { slug: "agro" },
    update: {},
    create: {
      name: "Enzymes Agro",
      slug: "agro",
      description: "Organic liquid fertilizers, soil rejuvenators, and livestock bio-enzymes for sustainable agriculture.",
      image: "/images/programs/agro-program.jpg",
      order: 1,
    },
  });

  const envirotech = await prisma.productDivision.upsert({
    where: { slug: "envirotech" },
    update: {},
    create: {
      name: "Enzymes EnviroTech",
      slug: "envirotech",
      description: "Industrial biotechnology for crude oil spill remediation, hydrocarbon sludge degradation, and wastewater treatment.",
      image: "/images/programs/envirotech-program.jpg",
      order: 2,
    },
  });

  const nutrition = await prisma.productDivision.upsert({
    where: { slug: "nutrition" },
    update: {},
    create: {
      name: "Enzymes Nutrition",
      slug: "nutrition",
      description: "Cellular nutrition, antioxidant enzyme formulations, and vitality boosters for optimal well-being.",
      image: "/images/programs/nutrition-program.jpg",
      order: 3,
    },
  });

  const personalCare = await prisma.productDivision.upsert({
    where: { slug: "personal-care" },
    update: {},
    create: {
      name: "Enzymes Personal Care",
      slug: "personal-care",
      description: "Gentle, non-toxic enzyme washes, pet coat revitalizers, and eco-friendly dermal hygiene products.",
      image: "/images/programs/personal-care-program.jpg",
      order: 4,
    },
  });

  // 2. Categories
  const catSoil = await prisma.productCategory.upsert({
    where: { slug: "organic-liquid-fertilizer" },
    update: {},
    create: {
      divisionId: agro.id,
      name: "Organic Liquid Fertilizer",
      slug: "organic-liquid-fertilizer",
      description: "High-yield bio-catalytic soil conditioners and foliar sprays.",
      order: 1,
    },
  });

  const catLivestock = await prisma.productCategory.upsert({
    where: { slug: "organic-animal-supplements" },
    update: {},
    create: {
      divisionId: agro.id,
      name: "Organic Animal Supplement",
      slug: "organic-animal-supplements",
      description: "Feed enzymes for poultry, livestock, and aquaculture.",
      order: 2,
    },
  });

  const catCropProtect = await prisma.productCategory.upsert({
    where: { slug: "crop-protection" },
    update: {},
    create: {
      divisionId: agro.id,
      name: "Organic Crop Protection",
      slug: "crop-protection",
      description: "Bio-organic pest barriers and vegetative enhancers.",
      order: 3,
    },
  });

  const catIndustrial = await prisma.productCategory.upsert({
    where: { slug: "industrial-remediation" },
    update: {},
    create: {
      divisionId: envirotech.id,
      name: "Oilfield & Sludge Remediation",
      slug: "industrial-remediation",
      description: "Hydrocarbon biocatalysts and effluent bioremediation.",
      order: 4,
    },
  });

  const catHumanHealth = await prisma.productCategory.upsert({
    where: { slug: "wellness-supplements" },
    update: {},
    create: {
      divisionId: nutrition.id,
      name: "Wellness Supplements",
      slug: "wellness-supplements",
      description: "Co-enzyme cellular antioxidants and natural vitality.",
      order: 5,
    },
  });

  const catPet = await prisma.productCategory.upsert({
    where: { slug: "pet-care" },
    update: {},
    create: {
      divisionId: personalCare.id,
      name: "Pet & Animal Hygiene",
      slug: "pet-care",
      description: "Organic enzyme shampoos and natural coat maintenance.",
      order: 6,
    },
  });

  // 3. Products
  const productsData = [
    {
      divisionId: agro.id,
      categoryId: catSoil.id,
      name: "Agric Zyme 3x Liquid Fertilizer",
      slug: "agric-zyme-3x-liquid-fertilizer",
      sku: "ZE-AGR-001",
      shortDescription: "High-potency organic liquid fertilizer and soil rejuvenator for bumper crop harvests.",
      description: "Agric Zyme 3x is a premium bio-catalytic organic liquid fertilizer engineered to optimize nutrient absorption, stimulate rapid root elongation, and restore depleted soil microbiology. Formulated with pure biological enzymes, it improves crop maturation speed and enhances plant resilience against drought and environmental stress.",
      basePrice: 18500,
      compareAtPrice: 22000,
      isFeatured: true,
      rating: 4.9,
      reviewCount: 148,
      stockQuantity: 250,
      unit: "Bottle",
      dosageGuide: "Dilute 100ml in 16-20 litres of water for foliar spray every 14 days during active growth.",
      images: [
        { url: "/images/products/agric-zyme-3x.jpeg", alt: "Agric Zyme 3x Bottle", isPrimary: true, order: 1 },
        { url: "/images/features/field-advisory.jpg", alt: "Foliar application on healthy crops", isPrimary: false, order: 2 },
        { url: "https://images.unsplash.com/photo-1592982537447-7440770cbfc9?auto=format&fit=crop&w=800&q=80", alt: "Bountiful harvest results", isPrimary: false, order: 3 },
      ],
      variants: [
        { name: "600 ml Bottle", sku: "ZE-AGR-001-600", size: "600ml", price: 12500, compareAtPrice: 15000, stockQuantity: 120 },
        { name: "1 Litre Bottle", sku: "ZE-AGR-001-1L", size: "1 Litre", price: 18500, compareAtPrice: 22000, stockQuantity: 95 },
        { name: "5 Litres Economy Pack", sku: "ZE-AGR-001-5L", size: "5 Litres", price: 85000, compareAtPrice: 95000, stockQuantity: 35 },
      ],
    },
    {
      divisionId: agro.id,
      categoryId: catSoil.id,
      name: "AG-ZYME Crop & Soil Rejuvenator",
      slug: "ag-zyme-crop-soil-rejuvenator",
      sku: "ZE-AGR-002",
      shortDescription: "Broad-spectrum vegetative catalyst for grain, tuber, and orchard productivity.",
      description: "AG-ZYME is a trusted multi-purpose organic enzyme formula designed to revitalize tired soils and accelerate vegetative photosynthesis. Excellent for maize, rice, cassava, yams, and commercial vegetables.",
      basePrice: 16000,
      compareAtPrice: 19000,
      isFeatured: true,
      rating: 4.8,
      reviewCount: 92,
      stockQuantity: 180,
      unit: "Bottle",
      dosageGuide: "Apply 50ml per knapsack sprayer across the planting bed prior to and during tillering.",
      images: [
        { url: "/images/products/ag-zyme.jpeg", alt: "AG Zyme Crop Pack", isPrimary: true, order: 1 },
      ],
      variants: [
        { name: "1 Litre Standard", sku: "ZE-AGR-002-1L", size: "1 Litre", price: 16000, stockQuantity: 110 },
        { name: "4 Litres Farm Pack", sku: "ZE-AGR-002-4L", size: "4 Litres", price: 58000, stockQuantity: 40 },
      ],
    },
    {
      divisionId: agro.id,
      categoryId: catLivestock.id,
      name: "Poultry Zyme Feed & Water Supplement",
      slug: "poultry-zyme-feed-water-supplement",
      sku: "ZE-LIV-001",
      shortDescription: "Bio-enzyme immune fortifier and digestion enhancer for broilers, layers, and turkeys.",
      description: "Poultry Zyme is formulated to support optimal avian gut microflora, maximize feed conversion efficiency (FCR), and reinforce natural resistance against flock sickness and mortality. Farmers observe faster weight gain in broilers and improved eggshell consistency in layers.",
      basePrice: 15000,
      compareAtPrice: 17500,
      isFeatured: true,
      rating: 5.0,
      reviewCount: 164,
      stockQuantity: 300,
      unit: "Bottle",
      dosageGuide: "Add 10ml into 20 litres of clean drinking water, or mix 250ml per 100kg of prepared poultry feed.",
      images: [
        { url: "/images/products/poultry-zyme.jpeg", alt: "Poultry Zyme", isPrimary: true, order: 1 },
      ],
      variants: [
        { name: "1 Litre Bottle", sku: "ZE-LIV-001-1L", size: "1 Litre", price: 15000, stockQuantity: 180 },
        { name: "5 Litres Commercial Gallon", sku: "ZE-LIV-001-5L", size: "5 Litres", price: 68000, stockQuantity: 50 },
      ],
    },
    {
      divisionId: agro.id,
      categoryId: catLivestock.id,
      name: "Fish Zyme Aquaculture Growth Catalyst",
      slug: "fish-zyme-aquaculture-growth-catalyst",
      sku: "ZE-LIV-002",
      shortDescription: "Organic aquaculture feed supplement and water bioremediator for catfish and tilapia.",
      description: "Fish Zyme accelerates protein breakdown and nutrient assimilation in fish feeds, cutting culture duration by up to 25%. Concurrently breaks down organic bottom sludge in ponds, drastically lowering ammonia build-up and water cloudiness.",
      basePrice: 14500,
      compareAtPrice: 17000,
      isFeatured: true,
      rating: 4.9,
      reviewCount: 110,
      stockQuantity: 210,
      unit: "Bottle",
      dosageGuide: "Coat fish pellets with 10ml Fish Zyme per 1kg of feed; allow to air dry for 10 minutes before feeding.",
      images: [
        { url: "/images/products/fish-zyme.jpeg", alt: "Fish Zyme Aquaculture", isPrimary: true, order: 1 },
      ],
      variants: [
        { name: "1 Litre Standard", sku: "ZE-LIV-002-1L", size: "1 Litre", price: 14500, stockQuantity: 150 },
        { name: "5 Litres Pond Master", sku: "ZE-LIV-002-5L", size: "5 Litres", price: 65000, stockQuantity: 35 },
      ],
    },
    {
      divisionId: agro.id,
      categoryId: catLivestock.id,
      name: "Livestock Zyme Ruminant & Swine Tonic",
      slug: "livestock-zyme-ruminant-swine-tonic",
      sku: "ZE-LIV-003",
      shortDescription: "Comprehensive veterinary enzyme tonic for cattle, sheep, goats, and swine.",
      description: "Formulated to prevent common zoonotic metabolic conditions, improve roughage digestability in ruminants, and promote lean muscle accretion and daily milk yield.",
      basePrice: 17000,
      compareAtPrice: 20000,
      isFeatured: false,
      rating: 4.8,
      reviewCount: 78,
      stockQuantity: 140,
      unit: "Bottle",
      dosageGuide: "Administer in morning drinking troughs at 20ml per 50 litres of clean water.",
      images: [
        { url: "/images/products/livestock-zyme.jpeg", alt: "Livestock Zyme", isPrimary: true, order: 1 },
      ],
      variants: [
        { name: "1 Litre", sku: "ZE-LIV-003-1L", size: "1 Litre", price: 17000, stockQuantity: 80 },
        { name: "5 Litres Herd Size", sku: "ZE-LIV-003-5L", size: "5 Litres", price: 76000, stockQuantity: 25 },
      ],
    },
    {
      divisionId: agro.id,
      categoryId: catCropProtect.id,
      name: "Pesti Zyme Organic Bio-Insecticide",
      slug: "pesti-zyme-organic-bio-insecticide",
      sku: "ZE-AGR-003",
      shortDescription: "Non-hazardous biological enzyme barrier against destructive plant insects and pests.",
      description: "Pesti Zyme leverages natural enzyme action to compromise insect exoskeletons and egg clusters without releasing harmful synthetic residue into the food chain or water tables. Safe for beneficial pollinators when used as directed.",
      basePrice: 19000,
      compareAtPrice: 23000,
      isFeatured: true,
      rating: 4.9,
      reviewCount: 88,
      stockQuantity: 160,
      unit: "Bottle",
      dosageGuide: "Dilute 80ml in 16 litres of water. Spray under leaves during cool morning or late afternoon hours.",
      images: [
        { url: "/images/products/pesti-zyme.jpeg", alt: "Pesti Zyme", isPrimary: true, order: 1 },
      ],
      variants: [
        { name: "1 Litre Bottle", sku: "ZE-AGR-003-1L", size: "1 Litre", price: 19000, stockQuantity: 90 },
      ],
    },
    {
      divisionId: agro.id,
      categoryId: catSoil.id,
      name: "Evergreen Zyme Pasture & Turf Booster",
      slug: "evergreen-zyme-pasture-turf-booster",
      sku: "ZE-AGR-004",
      shortDescription: "Revitalizing enzyme formulation for perennial pastures, lawns, and sports turf.",
      description: "Designed for commercial ranches, golf courses, and green spaces. Promotes rapid chlorophyll synthesis, deep root anchoring, and rapid recovery following intensive grazing or drought periods.",
      basePrice: 16500,
      compareAtPrice: 19500,
      isFeatured: false,
      rating: 4.7,
      reviewCount: 45,
      stockQuantity: 120,
      unit: "Bottle",
      dosageGuide: "Apply 2 litres per hectare diluted in adequate irrigation volume.",
      images: [
        { url: "/images/products/evergreen-zyme.jpeg", alt: "Evergreen Zyme", isPrimary: true, order: 1 },
      ],
      variants: [
        { name: "1 Litre", sku: "ZE-AGR-004-1L", size: "1 Litre", price: 16500, stockQuantity: 80 },
        { name: "5 Litres", sku: "ZE-AGR-004-5L", size: "5 Litres", price: 74000, stockQuantity: 30 },
      ],
    },
    {
      divisionId: agro.id,
      categoryId: catSoil.id,
      name: "AG Zyme Home Gardening Turnkey Kit",
      slug: "ag-zyme-home-gardening-turnkey-kit",
      sku: "ZE-AGR-005",
      shortDescription: "Complete backyard and container farming enzyme pack for fresh domestic produce.",
      description: "Everything a family needs for year-round fresh vegetables, herbs, and container fruits. Includes 500ml Agric Zyme 3x, 250ml Pesti Zyme, measuring cup, and an illustrated urban grower's calendar.",
      basePrice: 22000,
      compareAtPrice: 26000,
      isFeatured: true,
      rating: 5.0,
      reviewCount: 130,
      stockQuantity: 95,
      unit: "Boxed Kit",
      dosageGuide: "Follow the enclosed easy step-by-step watering guide.",
      images: [
        { url: "/images/programs/agro-program.jpg", alt: "Home Gardening Kit", isPrimary: true, order: 1 },
      ],
      variants: [
        { name: "Standard Urban Pack", sku: "ZE-AGR-005-STD", size: "Standard Kit", price: 22000, stockQuantity: 95 },
      ],
    },
    {
      divisionId: nutrition.id,
      categoryId: catHumanHealth.id,
      name: "Life Zyme CoQ10 Dietary Formulation",
      slug: "life-zyme-coq10-dietary-formulation",
      sku: "ZE-NUT-001",
      shortDescription: "High-absorption cellular antioxidant and co-enzyme formulation for cardiovascular vitality.",
      description: "Life Zyme CoQ10 provides vital cellular bio-energetics to support mitochondrial function, heart health, and systemic endurance. Backed by extensive biochemical enzyme research.",
      basePrice: 25000,
      compareAtPrice: 30000,
      isFeatured: true,
      rating: 4.9,
      reviewCount: 64,
      stockQuantity: 150,
      unit: "Bottle",
      dosageGuide: "Take 1 softgel daily with meals or as advised by a qualified wellness professional.",
      images: [
        { url: "/images/programs/nutrition-program.jpg", alt: "Life Zyme CoQ10", isPrimary: true, order: 1 },
      ],
      variants: [
        { name: "60 Capsules Bottle", sku: "ZE-NUT-001-60", size: "60 Caps", price: 25000, stockQuantity: 150 },
      ],
    },
    {
      divisionId: personalCare.id,
      categoryId: catPet.id,
      name: "Fur Zyme Natural Pet Conditioning Shampoo",
      slug: "fur-zyme-natural-pet-conditioning-shampoo",
      sku: "ZE-PET-001",
      shortDescription: "Non-toxic, odor-eliminating enzyme pet wash with natural flea and tick deterrence.",
      description: "Fur Zyme cleans deep down to the pet's skin without harsh sulfates or synthetic fragrances. Biological enzymes actively consume odor-causing bacteria and soothe irritated skin, leaving the coat lustrous and naturally protected.",
      basePrice: 8500,
      compareAtPrice: 10500,
      isFeatured: false,
      rating: 4.8,
      reviewCount: 52,
      stockQuantity: 110,
      unit: "Bottle",
      dosageGuide: "Massage into wet coat, leave for 3-5 minutes for enzyme action, then rinse thoroughly.",
      images: [
        { url: "/images/programs/personal-care-program.jpg", alt: "Fur Zyme Pet Shampoo", isPrimary: true, order: 1 },
      ],
      variants: [
        { name: "500 ml Bottle", sku: "ZE-PET-001-500", size: "500ml", price: 8500, stockQuantity: 110 },
      ],
    },
    {
      divisionId: envirotech.id,
      categoryId: catIndustrial.id,
      name: "Enviro-Tech Hydrocarbon Bio-Catalyst",
      slug: "enviro-tech-hydrocarbon-bio-catalyst",
      sku: "ZE-ENV-001",
      shortDescription: "Heavy-duty industrial enzymatic solution for oilfield remediation and sludge processing.",
      description: "Specially formulated for energy operators, oilfield service companies, and environmental containment specialists. Rapidly accelerates the natural biodegradation of crude fractions, aliphatic and aromatic hydrocarbons into harmless water and carbon dioxide.",
      basePrice: 145000,
      compareAtPrice: 165000,
      isFeatured: false,
      rating: 5.0,
      reviewCount: 22,
      stockQuantity: 40,
      unit: "Drum",
      dosageGuide: "Consult Zenith Technical Field Engineers for site-specific treatment protocols.",
      images: [
        { url: "/images/programs/envirotech-program.jpg", alt: "EnviroTech Drum", isPrimary: true, order: 1 },
      ],
      variants: [
        { name: "25 Litres Industrial Keg", sku: "ZE-ENV-001-25L", size: "25L", price: 145000, stockQuantity: 25 },
        { name: "200 Litres Steel Drum", sku: "ZE-ENV-001-200L", size: "200L", price: 980000, stockQuantity: 15 },
      ],
    },
  ];

  for (const p of productsData) {
    const { images, variants, ...prodFields } = p;
    const product = await prisma.product.upsert({
      where: { slug: prodFields.slug },
      update: {},
      create: prodFields,
    });

    await prisma.productImage.deleteMany({
      where: { productId: product.id },
    });
    for (const img of images) {
      await prisma.productImage.create({
        data: {
          productId: product.id,
          url: img.url,
          alt: img.alt,
          isPrimary: img.isPrimary,
          order: img.order,
        },
      });
    }

    for (const v of variants) {
      await prisma.productVariant.upsert({
        where: { sku: v.sku },
        update: {},
        create: {
          productId: product.id,
          name: v.name,
          sku: v.sku,
          size: v.size,
          price: v.price,
          compareAtPrice: v.compareAtPrice,
          stockQuantity: v.stockQuantity,
        },
      });
    }
  }

  // 4. Coupons
  await prisma.coupon.upsert({
    where: { code: "ZENITH10" },
    update: {},
    create: {
      code: "ZENITH10",
      discountType: "PERCENTAGE",
      discountValue: 10,
      minOrderValue: 20000,
      maxUses: 500,
      isActive: true,
    },
  });

  await prisma.coupon.upsert({
    where: { code: "FREEABUJA" },
    update: {},
    create: {
      code: "FREEABUJA",
      discountType: "FIXED",
      discountValue: 3500,
      minOrderValue: 30000,
      maxUses: 1000,
      isActive: true,
    },
  });

  // 5. Configurable Site Settings
  const defaultSettings = [
    { key: "company_name", value: "Zenith Energy Enzymes Inc.", description: "Official corporate name" },
    { key: "phone_primary", value: "+234 803 349 2090", description: "Customer care telephone" },
    { key: "email_support", value: "support@zenithenergyenzyme.com", description: "Customer support email" },
    { key: "office_address", value: "KM 37 Abuja–Keffi Expressway, Angwan Tofa, Karu, Nasarawa State, Nigeria", description: "Headquarters address" },
    { key: "announcement_text", value: "Free Delivery within Abuja on orders above ₦30,000 | Get 10% Off with code ZENITH10", description: "Top notification bar copy" },
    { key: "announcement_enabled", value: "true", description: "Display announcement bar" },
    { key: "delivery_abuja_fee", value: "0", description: "Abuja local delivery fee" },
    { key: "delivery_standard_fee", value: "3500", description: "Nationwide standard delivery fee" },
    { key: "delivery_express_fee", value: "6500", description: "Express expedited courier delivery fee" },
    { key: "free_delivery_threshold", value: "30000", description: "Minimum order value for free delivery" },
  ];

  for (const s of defaultSettings) {
    await prisma.siteSetting.upsert({
      where: { key: s.key },
      update: {},
      create: s,
    });
  }

  // 6. Educational Blog Articles
  const blogArticles = [
    {
      title: "Optimizing Fish Growth & Maximizing Aquaculture Yields with Digestive Enzymes",
      slug: "optimizing-fish-growth-aquaculture-enzymes",
      excerpt: "How biological enzymes revolutionize feed conversion, cut pond water cloudiness, and safeguard fingerling survival.",
      category: "Aquaculture",
      readingTime: "4 min read",
      coverImage: "/images/products/fish-zyme.jpeg",
      content: "Aquaculture productivity depends directly on protein conversion efficiency. When fish consume pellet feed enriched with bio-catalytic enzymes, digestive enzymes pre-breakdown complex starches and dense proteins, allowing near 90% nutrient uptake. Concurrently, unabsorbed feed excreted into the pond water is digested on the pond bottom, eliminating dangerous ammonia spikes.",
    },
    {
      title: "Protecting Poultry Flocks Naturally: The Role of Gut Microflora in Disease Prevention",
      slug: "protecting-poultry-flocks-gut-microflora",
      excerpt: "Strengthening avian immunity against seasonal outbreaks without over-reliance on synthetic antibiotics.",
      category: "Poultry",
      readingTime: "5 min read",
      coverImage: "/images/products/poultry-zyme.jpeg",
      content: "Commercial broiler and layer management demands consistent biosecurity. Organic feed enzymes actively maintain intestinal pH balance and stimulate gut-associated lymphoid tissues (GALT). By fortifying the bird's natural mucosal barrier, farms experience up to 70% decrease in seasonal mortality while maintaining uniform growth trajectories.",
    },
    {
      title: "Preventing Zoonotic Livestock Diseases & Enhancing Ruminant Feed Digestion",
      slug: "preventing-zoonotic-livestock-diseases",
      excerpt: "Practical biological approaches to cattle, goat, and swine nutrition in tropical climates.",
      category: "Livestock",
      readingTime: "6 min read",
      coverImage: "/images/products/livestock-zyme.jpeg",
      content: "Ruminant digestive systems require efficient cellulose decomposition. Supplemental cellulase and phytase enzymes enable cattle to extract maximum caloric value from dry-season forage and crop residues, preventing metabolic acidosis and drastically boosting daily weight gain.",
    },
  ];

  for (const b of blogArticles) {
    await prisma.blogPost.upsert({
      where: { slug: b.slug },
      update: {},
      create: b,
    });
  }

  // 7. Seed Admin User
  await prisma.user.upsert({
    where: { email: "admin@zenithenergyenzyme.com" },
    update: {},
    create: {
      name: "Zenith Admin",
      email: "admin@zenithenergyenzyme.com",
      role: "SUPER_ADMIN",
      emailVerified: true,
    },
  });

  console.log("✅ Database successfully seeded with verified Zenith Energy Enzymes data!");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
