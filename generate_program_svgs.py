import os
import xml.etree.ElementTree as ET
import xml.sax.saxutils as saxutils

OUTPUT_DIR = "/home/ony/zezymes/apps/web/public/images/programs"
os.makedirs(OUTPUT_DIR, exist_ok=True)

programs = [
    {
        "filename": "agro-program.svg",
        "title": "ENZYMES AGRO PROGRAM",
        "subtitle": "Bio-Catalytic Agriculture & Crop Acceleration",
        "tag": "SUSTAINABLE CROP & SOIL SCIENCE",
        "primary_color": "#003d29",
        "accent_color": "#10b981",
        "light_color": "#d1fae5",
        "bg_gradient_start": "#064e3b",
        "bg_gradient_end": "#022c22",
        "stats": ["+35-50% CROP YIELD", "100% ORGANIC", "ZERO SYNTHETIC TOXINS"],
        "icon_path": "M12 2L9.5 8.5L3 11L8 15.5L6.5 22L12 18.5L17.5 22L16 15.5L21 11L14.5 8.5L12 2Z",
        "division_badge": "AGRO BIOTECHNOLOGY",
        "illustration_type": "agro"
    },
    {
        "filename": "envirotech-program.svg",
        "title": "ENZYMES ENVIROTECH PROGRAM",
        "subtitle": "Hydrocarbon Degradation & Environmental Bioremediation",
        "tag": "CRUDE OIL & INDUSTRIAL RECOVERY",
        "primary_color": "#0c4a6e",
        "accent_color": "#0ea5e9",
        "light_color": "#e0f2fe",
        "bg_gradient_start": "#082f49",
        "bg_gradient_end": "#031926",
        "stats": ["BIO-REMEDIATION SPEED", "NON-TOXIC DISPERSAL", "SOIL & WATER CLEARING"],
        "icon_path": "M12 2L4 9V20C4 20.5523 4.44772 21 5 21H19C19.5523 21 20 20.5523 20 20V9L12 2Z",
        "division_badge": "INDUSTRIAL OILFIELD ECOLOGY",
        "illustration_type": "envirotech"
    },
    {
        "filename": "nutrition-program.svg",
        "title": "ENZYMES NUTRITION PROGRAM",
        "subtitle": "Cellular Longevity & CoQ10 Antioxidant Vitality",
        "tag": "HUMAN BIO-MOLECULAR HEALTH",
        "primary_color": "#881337",
        "accent_color": "#f43f5e",
        "light_color": "#ffe4e6",
        "bg_gradient_start": "#4c0519",
        "bg_gradient_end": "#2e020e",
        "stats": ["MITOCHONDRIAL ATP", "COQ10 PURITY", "HEART & CELLULAR DEFENSE"],
        "icon_path": "M12 21.35L10.55 20.03C5.4 15.36 2 12.28 2 8.5C2 5.42 4.42 3 7.5 3C9.24 3 10.91 3.81 12 5.09C13.09 3.81 14.76 3 16.5 3C19.58 3 22 5.42 22 8.5C22 12.28 18.6 15.36 13.45 20.04L12 21.35Z",
        "division_badge": "CELLULAR VITALITY & CO-ENZYMES",
        "illustration_type": "nutrition"
    },
    {
        "filename": "personal-care-program.svg",
        "title": "ENZYMES PERSONAL & PET CARE",
        "subtitle": "Non-Toxic Pet Grooming & Botanical Dermal Hygiene",
        "tag": "VETERINARY & DERMAL BIOMES",
        "primary_color": "#581c87",
        "accent_color": "#a855f7",
        "light_color": "#f3e8ff",
        "bg_gradient_start": "#3b0764",
        "bg_gradient_end": "#240046",
        "stats": ["ODOR NEUTRALIZING", "FLEA & TICK SHIELD", "100% GENTLE & ECO-SAFE"],
        "icon_path": "M12 3C7 3 3 7 3 12C3 17 7 21 12 21C17 21 21 17 21 12C21 7 17 3 12 3Z",
        "division_badge": "ORGANIC PET & DERMAL CARE",
        "illustration_type": "personal-care"
    }
]

for p in programs:
    filepath = os.path.join(OUTPUT_DIR, p["filename"])
    
    # Common badge escaping
    title_esc = saxutils.escape(p["title"])
    sub_esc = saxutils.escape(p["subtitle"])
    tag_esc = saxutils.escape(p["tag"])
    badge_esc = saxutils.escape(p["division_badge"])
    
    svg = f"""<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 700" width="100%" height="100%">
  <defs>
    <linearGradient id="bgGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="{p['bg_gradient_start']}" />
      <stop offset="100%" stop-color="{p['bg_gradient_end']}" />
    </linearGradient>
    <linearGradient id="accentGrad" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="{p['accent_color']}" />
      <stop offset="100%" stop-color="{p['light_color']}" />
    </linearGradient>
    <radialGradient id="ambientGlow" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="{p['accent_color']}" stop-opacity="0.35" />
      <stop offset="100%" stop-color="{p['bg_gradient_end']}" stop-opacity="0" />
    </radialGradient>
    <filter id="softGlow" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur stdDeviation="24" result="blur" />
      <feComposite in="SourceGraphic" in2="blur" operator="over" />
    </filter>
    <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
      <path d="M 40 0 L 0 0 0 40" fill="none" stroke="rgba(255,255,255,0.04)" stroke-width="1"/>
    </pattern>
  </defs>

  <!-- Background Base -->
  <rect width="1000" height="700" rx="36" fill="url(#bgGrad)" />
  <rect width="1000" height="700" rx="36" fill="url(#grid)" />
  <circle cx="750" cy="350" r="320" fill="url(#ambientGlow)" />
  <circle cx="200" cy="150" r="220" fill="url(#ambientGlow)" />

  <!-- Abstract Bio-Molecular Orbs & Connectors -->
  <g opacity="0.45">
    <circle cx="680" cy="240" r="14" fill="{p['accent_color']}" />
    <circle cx="820" cy="200" r="22" fill="{p['light_color']}" opacity="0.6" />
    <circle cx="880" cy="360" r="16" fill="{p['accent_color']}" />
    <circle cx="760" cy="460" r="28" fill="{p['accent_color']}" opacity="0.3" />
    <circle cx="620" cy="420" r="12" fill="{p['light_color']}" />
    <line x1="680" y1="240" x2="820" y2="200" stroke="{p['accent_color']}" stroke-width="2" stroke-dasharray="4,4" />
    <line x1="820" y1="200" x2="880" y2="360" stroke="{p['accent_color']}" stroke-width="2" stroke-dasharray="4,4" />
    <line x1="880" y1="360" x2="760" y2="460" stroke="{p['accent_color']}" stroke-width="2" stroke-dasharray="4,4" />
    <line x1="760" y1="460" x2="620" y2="420" stroke="{p['accent_color']}" stroke-width="2" stroke-dasharray="4,4" />
    <line x1="620" y1="420" x2="680" y2="240" stroke="{p['accent_color']}" stroke-width="2" stroke-dasharray="4,4" />
  </g>

  <!-- Central Graphic Showcase Emblem -->
  <g transform="translate(680, 310)">
    <!-- Backing Hexagon -->
    <polygon points="0,-160 138,-80 138,80 0,160 -138,80 -138,-80" fill="rgba(255,255,255,0.03)" stroke="{p['accent_color']}" stroke-width="2" stroke-opacity="0.4" />
    <polygon points="0,-130 112,-65 112,65 0,130 -112,65 -112,-65" fill="rgba(0,0,0,0.25)" stroke="rgba(255,255,255,0.1)" stroke-width="1.5" />
    
    <!-- Central Glowing Ring -->
    <circle cx="0" cy="0" r="90" fill="none" stroke="{p['accent_color']}" stroke-width="4" stroke-opacity="0.8" />
    <circle cx="0" cy="0" r="70" fill="rgba(255,255,255,0.06)" />

    <!-- Program Icon Silhouette -->
    <circle cx="0" cy="0" r="44" fill="{p['accent_color']}" opacity="0.9" />
    <g transform="translate(-16, -16) scale(1.35)">
      <path d="{p['icon_path']}" fill="#ffffff" />
    </g>

    <!-- Rotating Indicator Marks -->
    <circle cx="0" cy="-90" r="5" fill="#ffffff" />
    <circle cx="90" cy="0" r="5" fill="{p['accent_color']}" />
    <circle cx="0" cy="90" r="5" fill="#ffffff" />
    <circle cx="-90" cy="0" r="5" fill="{p['accent_color']}" />
  </g>

  <!-- Left Content Presentation Area -->
  <g transform="translate(70, 90)">
    <!-- Pill Badge -->
    <rect width="280" height="34" rx="17" fill="rgba(255,255,255,0.08)" stroke="{p['accent_color']}" stroke-width="1.5" stroke-opacity="0.6" />
    <circle cx="20" cy="17" r="5" fill="{p['accent_color']}" />
    <text x="36" y="22" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif" font-size="11" font-weight="800" fill="{p['light_color']}" letter-spacing="1.5">{badge_esc}</text>

    <!-- Main Title -->
    <text x="0" y="85" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif" font-size="34" font-weight="900" fill="#ffffff" letter-spacing="-0.5">
      {title_esc}
    </text>

    <!-- Subtitle -->
    <text x="0" y="125" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif" font-size="17" font-weight="500" fill="{p['light_color']}" opacity="0.9">
      {sub_esc}
    </text>

    <!-- Tagline description bar -->
    <line x1="0" y1="160" x2="480" y2="160" stroke="rgba(255,255,255,0.12)" stroke-width="1" />

    <!-- 3 Core Stats / Features -->
    <g transform="translate(0, 195)">
      <rect x="0" y="0" width="145" height="74" rx="14" fill="rgba(255,255,255,0.05)" stroke="rgba(255,255,255,0.1)" stroke-width="1" />
      <text x="14" y="26" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif" font-size="9" font-weight="800" fill="{p['accent_color']}" letter-spacing="1">KEY METRIC</text>
      <text x="14" y="52" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif" font-size="13" font-weight="800" fill="#ffffff">{saxutils.escape(p['stats'][0])}</text>

      <rect x="160" y="0" width="145" height="74" rx="14" fill="rgba(255,255,255,0.05)" stroke="rgba(255,255,255,0.1)" stroke-width="1" />
      <text x="174" y="26" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif" font-size="9" font-weight="800" fill="{p['accent_color']}" letter-spacing="1">STANDARDS</text>
      <text x="174" y="52" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif" font-size="13" font-weight="800" fill="#ffffff">{saxutils.escape(p['stats'][1])}</text>

      <rect x="320" y="0" width="170" height="74" rx="14" fill="rgba(255,255,255,0.05)" stroke="rgba(255,255,255,0.1)" stroke-width="1" />
      <text x="334" y="26" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif" font-size="9" font-weight="800" fill="{p['accent_color']}" letter-spacing="1">FORMULATION</text>
      <text x="334" y="52" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif" font-size="13" font-weight="800" fill="#ffffff">{saxutils.escape(p['stats'][2])}</text>
    </g>

    <!-- Official Certification Mark -->
    <g transform="translate(0, 310)">
      <circle cx="16" cy="16" r="14" fill="rgba(255,255,255,0.08)" stroke="{p['accent_color']}" stroke-width="1.5" />
      <path d="M11 16L14 19L21 12" stroke="{p['accent_color']}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="none" />
      <text x="40" y="21" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif" font-size="12" font-weight="700" fill="#ffffff">
        Zenith Energy Enzymes Commercial &amp; Industrial Program
      </text>
    </g>
  </g>

  <!-- Bottom Visual Glow Border -->
  <rect x="0" y="694" width="1000" height="6" fill="url(#accentGrad)" />
</svg>"""

    with open(filepath, "w", encoding="utf-8") as f:
        f.write(svg)
    
    # Validate with ET
    ET.parse(filepath)
    print(f"Generated and validated {filepath}")

print("All program SVGs generated successfully.")
