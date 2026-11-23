import os
import xml.sax.saxutils as saxutils

def make_product_svg(title, subtitle, badge, color_primary, color_secondary, volume="1 LITRE", bottle_type="bottle"):
    # Convert to uppercase FIRST, then escape XML special characters so &amp; stays lowercase!
    title_esc = saxutils.escape(title)
    subtitle_esc = saxutils.escape(subtitle.upper())
    badge_esc = saxutils.escape(badge)
    volume_esc = saxutils.escape(volume)

    svg = f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 800" width="800" height="800">
  <defs>
    <linearGradient id="bgGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#F9FAFB"/>
      <stop offset="100%" stop-color="#F1F5F9"/>
    </linearGradient>
    <linearGradient id="bottleGrad" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="{color_primary}"/>
      <stop offset="35%" stop-color="{color_secondary}"/>
      <stop offset="70%" stop-color="{color_primary}"/>
      <stop offset="100%" stop-color="#021f14"/>
    </linearGradient>
    <linearGradient id="capGrad" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#f8fafc"/>
      <stop offset="50%" stop-color="#ffffff"/>
      <stop offset="100%" stop-color="#cbd5e1"/>
    </linearGradient>
    <linearGradient id="labelGrad" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#ffffff"/>
      <stop offset="100%" stop-color="#fdfbf7"/>
    </linearGradient>
    <filter id="shadow" x="-10%" y="-10%" width="120%" height="130%">
      <feDropShadow dx="0" dy="25" stdDeviation="20" flood-opacity="0.15" flood-color="#002b1d"/>
    </filter>
  </defs>

  <!-- Background Base -->
  <rect width="800" height="800" rx="32" fill="url(#bgGrad)"/>
  
  <!-- Subtle circular backdrop glow -->
  <circle cx="400" cy="440" r="260" fill="{color_secondary}" opacity="0.08"/>
  <ellipse cx="400" cy="690" rx="200" ry="24" fill="#64748b" opacity="0.12"/>

  <!-- Bottle Container with Shadow -->
  <g filter="url(#shadow)">
    <!-- Cap -->
    <rect x="360" y="140" width="80" height="50" rx="6" fill="url(#capGrad)" stroke="#94a3b8" stroke-width="1.5"/>
    <line x1="375" y1="140" x2="375" y2="190" stroke="#cbd5e1" stroke-width="2"/>
    <line x1="390" y1="140" x2="390" y2="190" stroke="#cbd5e1" stroke-width="2"/>
    <line x1="405" y1="140" x2="405" y2="190" stroke="#cbd5e1" stroke-width="2"/>
    <line x1="425" y1="140" x2="425" y2="190" stroke="#cbd5e1" stroke-width="2"/>
    <rect x="350" y="190" width="100" height="15" rx="3" fill="#e2e8f0"/>

    <!-- Neck -->
    <path d="M360 205 L360 250 Q360 300 280 340 L280 650 Q280 670 300 670 L500 670 Q520 670 520 650 L520 340 Q440 300 440 250 L440 205 Z" 
          fill="url(#bottleGrad)" stroke="#0f172a" stroke-width="1.5"/>

    <!-- Bottle Specular Highlight -->
    <path d="M300 350 L300 650" stroke="#ffffff" stroke-width="8" opacity="0.25" stroke-linecap="round"/>
    <path d="M315 355 L315 645" stroke="#ffffff" stroke-width="3" opacity="0.15" stroke-linecap="round"/>

    <!-- Main Label -->
    <rect x="295" y="360" width="210" height="260" rx="8" fill="url(#labelGrad)" stroke="#d4af37" stroke-width="1.5"/>
    
    <!-- Gold Top Header on Label -->
    <rect x="295" y="360" width="210" height="38" rx="8" fill="#003d29"/>
    <text x="400" y="384" font-family="system-ui, sans-serif" font-size="11" font-weight="800" fill="#fef08a" text-anchor="middle" letter-spacing="1.5">ZENITH ENERGY ENZYMES</text>

    <!-- Brand Emblem Icon -->
    <circle cx="400" cy="425" r="16" fill="#003d29"/>
    <path d="M395 430 Q400 415 405 430 Q400 423 395 430 Z" fill="#34d399"/>
    
    <!-- Title -->
    <text x="400" y="465" font-family="system-ui, sans-serif" font-size="16" font-weight="900" fill="#0f172a" text-anchor="middle" letter-spacing="0.5">{title_esc}</text>
    
    <!-- Gold Accent Line -->
    <line x1="330" y1="475" x2="470" y2="475" stroke="#d4af37" stroke-width="1.5"/>
    
    <!-- Subtitle / Formulation -->
    <text x="400" y="495" font-family="system-ui, sans-serif" font-size="9" font-weight="700" fill="#047857" text-anchor="middle" letter-spacing="0.5">{subtitle_esc}</text>
    
    <!-- Badge Pill -->
    <rect x="330" y="515" width="140" height="22" rx="11" fill="#ecfdf5" stroke="#10b981" stroke-width="1"/>
    <text x="400" y="530" font-family="system-ui, sans-serif" font-size="8.5" font-weight="800" fill="#065f46" text-anchor="middle">{badge_esc}</text>

    <!-- Certified Seal text -->
    <text x="400" y="565" font-family="system-ui, sans-serif" font-size="7.5" font-weight="600" fill="#64748b" text-anchor="middle">100% ORGANIC BIO-CATALYST</text>
    <text x="400" y="580" font-family="system-ui, sans-serif" font-size="7" font-weight="500" fill="#94a3b8" text-anchor="middle">NON-TOXIC · ECO-CONSCIOUS · EST. 2003</text>

    <!-- Volume Bottom Bar -->
    <rect x="295" y="598" width="210" height="22" rx="0" fill="#003d29"/>
    <text x="400" y="613" font-family="system-ui, sans-serif" font-size="9" font-weight="800" fill="#ffffff" text-anchor="middle" letter-spacing="1">{volume_esc}</text>
  </g>
</svg>'''
    return svg

products = [
    ("agric-zyme-3x.svg", "AGRIC ZYME 3X", "Liquid Fertilizer & Rejuvenator", "ORGANIC SOIL CATALYST", "#003d29", "#047857", "1 LITRE / 33.8 FL OZ"),
    ("agric-zyme-field.svg", "AGRIC ZYME 3X", "Commercial Farm Pack", "HIGH YIELD FORMULA", "#003d29", "#059669", "4 LITRES / 1.05 GAL"),
    ("ag-zyme.svg", "AG-ZYME", "Crop Nutrient Booster", "FOLIAR BIO-ACTIVATOR", "#064e3b", "#10b981", "1 LITRE BOTTLE"),
    ("poultry-zyme.svg", "POULTRY ZYME", "Digestive Enzyme Tonic", "BROILER & LAYER VITALITY", "#003d29", "#15803d", "1 LITRE FORMULA"),
    ("fish-zyme.svg", "FISH ZYME", "Aquaculture Catalyst", "RAPID FINGERLING GROWTH", "#0c4a6e", "#0284c7", "1 LITRE TONIC"),
    ("livestock-zyme.svg", "LIVESTOCK ZYME", "Ruminant Bio-Enhancer", "CATTLE, GOATS & SHEEP", "#78350f", "#b45309", "1 LITRE PACK"),
    ("pesti-zyme.svg", "PESTI ZYME", "Botanical Bio-Defense", "ORGANIC PEST BARRIER", "#14532d", "#16a34a", "1 LITRE SPRAY"),
    ("fur-zyme.svg", "FUR ZYME", "Natural Pet Care Shampoo", "ODOR CONTROL & COAT CARE", "#1e1b4b", "#4338ca", "500 ML BOTTLE"),
    ("life-zyme.svg", "LIFE ZYME", "Cellular Nutrition & CoQ10", "CARDIOVASCULAR HEALTH", "#831843", "#db2777", "60 CAPSULES"),
    ("envirotech.svg", "ENVIROTECH ZYME", "Hydrocarbon Remediation", "OILFIELD SLUDGE REMOVAL", "#1c1917", "#44403c", "200 LITRE DRUM"),
    ("evergreen-zyme.svg", "EVERGREEN ZYME", "Horticultural Tonic", "GARDEN & LAWN VITALITY", "#064e3b", "#059669", "1 LITRE BOTTLE"),
    ("home-garden-kit.svg", "ZENITH GARDEN KIT", "Complete Home Grower", "ALL-IN-ONE ORGANIC PACK", "#003d29", "#10b981", "3-PIECE SYSTEM"),
]

for filename, title, subtitle, badge, c1, c2, vol in products:
    filepath = os.path.join("apps/web/public/images/products", filename)
    with open(filepath, "w") as f:
        f.write(make_product_svg(title, subtitle, badge, c1, c2, vol))
    print(f"Generated {filepath}")

# Generate Category SVGs
def make_category_svg(name, icon_text, bg_color, accent_color):
    name_esc = saxutils.escape(name)
    return f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300" width="400" height="300">
  <defs>
    <linearGradient id="catGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="{bg_color}"/>
      <stop offset="100%" stop-color="{accent_color}"/>
    </linearGradient>
  </defs>
  <rect width="400" height="300" rx="16" fill="url(#catGrad)"/>
  <circle cx="200" cy="130" r="60" fill="#ffffff" opacity="0.15"/>
  <text x="200" y="145" font-family="system-ui, sans-serif" font-size="44" text-anchor="middle">{icon_text}</text>
  <text x="200" y="230" font-family="system-ui, sans-serif" font-size="18" font-weight="800" fill="#ffffff" text-anchor="middle" letter-spacing="0.5">{name_esc}</text>
</svg>'''

cats = [
    ("agro.svg", "Organic Fertilizer", "🌱", "#003d29", "#047857"),
    ("poultry.svg", "Poultry & Livestock", "🐓", "#064e3b", "#059669"),
    ("fish.svg", "Aquaculture Fish Zyme", "🐟", "#075985", "#0284c7"),
    ("oilfield.svg", "EnviroTech Remediation", "🛢️", "#1e293b", "#334155"),
    ("pet.svg", "Pet Coat Care", "🐾", "#312e81", "#4f46e5"),
    ("wellness.svg", "Cellular Nutrition", "💊", "#831843", "#be185d"),
]

for filename, name, icon, bg, acc in cats:
    filepath = os.path.join("apps/web/public/images/categories", filename)
    with open(filepath, "w") as f:
        f.write(make_category_svg(name, icon, bg, acc))
    print(f"Generated {filepath}")
