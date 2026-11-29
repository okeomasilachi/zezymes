---
trigger: always_on
---

# Design Anti-Patterns — Never Use

## 1. No Pill/Badge Overline Labels on Hero or Section Headings

**NEVER** add decorative pill badges, overline labels, or "eye-catcher" tags above headings on any website or project. This includes patterns like:

```jsx
// ❌ NEVER DO THIS
<div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 backdrop-blur-sm px-4 py-1.5 text-sm font-medium text-white/80 tracking-widest uppercase">
  <span className="inline-block w-1.5 h-1.5 rounded-full bg-blue animate-pulse" />
  Company Name or Label
</div>
```

**This covers any variant of:**
- Rounded-full pill with a pulsing dot + company name / label text above an h1 or h2
- Glass-morphism / frosted-glass badge labels above headings
- `tracking-widest uppercase text-sm` decorative overline chips
- Animated dot + category tag combo before hero headings

**Why:** These patterns read as generic, AI-generated filler. They add no informational value and visually dilute the heading. The heading must stand alone and do all the work.

**Instead:** Let the heading and subheadline carry the full weight. If a category label is genuinely needed, use a plain uppercase `<p>` with `text-xs tracking-widest` as a typographic element — no border, no background, no pill.
