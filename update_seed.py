import re

with open("packages/database/prisma/seed.ts", "r") as f:
    content = f.read()

# Replace division images
content = content.replace(
    'image: "https://images.unsplash.com/photo-1592982537447-7440770cbfc9?auto=format&fit=crop&w=800&q=80"',
    'image: "/images/products/agric-zyme-3x.svg"'
)
content = content.replace(
    'image: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=800&q=80"',
    'image: "/images/products/envirotech.svg"'
)
content = content.replace(
    'image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&w=800&q=80"',
    'image: "/images/products/life-zyme.svg"'
)
content = content.replace(
    'image: "https://images.unsplash.com/photo-1548767797-d8c844163c4c?auto=format&fit=crop&w=800&q=80"',
    'image: "/images/products/fur-zyme.svg"'
)

# Replace product image URLs
replacements = {
    "photo-1585314062340-f1a5a7c9328d": "/images/products/agric-zyme-3x.svg",
    "photo-1628352081506-83c43123ed6d": "/images/products/agric-zyme-field.svg",
    "photo-1574943320219-553eb213f72d": "/images/products/ag-zyme.svg",
    "photo-1548550023-2bdb3c5beed7": "/images/products/poultry-zyme.svg",
    "photo-1534043464124-3be32fe000c9": "/images/products/fish-zyme.svg",
    "photo-1570042225831-d98fa7577f1e": "/images/products/livestock-zyme.svg",
    "photo-1595974482597-4b8da8879bc5": "/images/products/pesti-zyme.svg",
    "photo-1558904541-efa8c4a08931": "/images/products/evergreen-zyme.svg",
    "photo-1585320806297-9794b3e4eeae": "/images/products/home-garden-kit.svg",
    "photo-1584308666744-24d5c474f2ae": "/images/products/life-zyme.svg",
    "photo-1583511655857-d19b40a7a54e": "/images/products/fur-zyme.svg",
    "photo-1518709268805-4e9042af9f23": "/images/products/envirotech.svg",
}

for k, v in replacements.items():
    pattern = rf'https://images\.unsplash\.com/{k}[^"]+'
    content = re.sub(pattern, v, content)

# Also ensure productImage.deleteMany is called before creating product images
old_loop = """    for (const img of images) {
      await prisma.productImage.create({"""

new_loop = """    await prisma.productImage.deleteMany({
      where: { productId: product.id },
    });
    for (const img of images) {
      await prisma.productImage.create({"""

content = content.replace(old_loop, new_loop)

with open("packages/database/prisma/seed.ts", "w") as f:
    f.write(content)

print("Updated seed.ts with local SVG images!")
