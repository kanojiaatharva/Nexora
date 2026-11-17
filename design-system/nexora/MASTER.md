# NEXORA — Design System Master File (Global Source of Truth)

> **LOGIC:** This document is the strict design and engineering standard for NEXORA.
> It defines all tokens, components, visual hierarchies, and accessibility requirements.
> Supersedes all prior generic SaaS guidelines.

---

**Project:** NEXORA  
**Design Direction:** Luxury Futuristic Glassmorphism & High-End Editorial  
**Brand Philosophy:** "Where imagination meets the extraordinary."  
**Last Updated:** November 2026  

---

## 1. Color System (60–30–10 Rule)

### 60% — Dominant (Canvas & Base)
- **Deep Charcoal:** `#141218` (`--color-background`)
- **Warm Dark Canvas:** `#1B1820` (`--color-surface`)
- **Smoked Plum Elevated:** `#302936` (`--color-surface-elevated`)

### 30% — Secondary (Translucent & Glass Layers)
- **Translucent Warm Glass:** `rgba(255, 255, 255, 0.06)` (`--color-glass`)
- **Glass Border Subtle:** `rgba(255, 255, 255, 0.12)` (`--color-glass-border`)
- **Glass Border Active / Highlight:** `rgba(198, 163, 106, 0.35)` (`--color-glass-border-accent`)
- **Deep Smoked Plum Glass:** `rgba(48, 41, 54, 0.65)` (`--color-glass-dark`)

### 10% — Accent (Champagne Gold)
- **Champagne Gold:** `#C6A36A` (`--color-primary`)
- **Champagne Gold Hover:** `#D8B982` (`--color-primary-hover`)
- **Champagne Gold Muted / Subtle:** `rgba(198, 163, 106, 0.15)` (`--color-primary-subtle`)

### Supporting Typography Colors
- **Warm Ivory (Headings / Body Primary):** `#F3EEE7` (`--color-text-primary`) — Contrast against `#141218` is **14.2:1** (WCAG AAA)
- **Muted Warm Grey (Secondary / Meta):** `#B8B0AA` (`--color-text-secondary`) — Contrast against `#141218` is **7.4:1** (WCAG AAA)
- **Faint Editorial Grey (Captions / Borders):** `#7A736E` (`--color-text-muted`)

### Functional / Semantic Indicators
- **Success:** `#3FAF82` (`--color-success`)
- **Error:** `#D96B70` (`--color-error`)
- **Warning:** `#D8A65D` (`--color-warning`)

---

## 2. Typography System

| Role | Font Family | Weights | Character & Usage |
| :--- | :--- | :--- | :--- |
| **Headings & Editorial Titles** | `Playfair Display`, serif | 400, 600, 700 | Majestic editorial luxury, high contrast, distinctive character |
| **Body, Navigation, Buttons** | `Montserrat`, sans-serif | 300, 400, 500, 600, 700 | Highly readable geometric clarity, clean numerals, elegant modernism |
| **Editorial Accents & Italic Highlighting** | `Cormorant Garamond`, serif | 400, 600 (italic) | Reserved exclusively for poetic editorial phrases, accents, quotes |

### Type Scale (Fluid via clamp)
- **Hero Title:** `clamp(2.75rem, 6vw + 1rem, 5.5rem)` (`tracking-tight`, line-height `1.08`)
- **Section Heading (H2):** `clamp(2rem, 4vw + 0.5rem, 3.25rem)` (`tracking-tight`, line-height `1.15`)
- **Feature Title (H3):** `clamp(1.25rem, 2vw + 0.25rem, 1.75rem)` (`tracking-normal`, line-height `1.25`)
- **Editorial Subtitle / Lead:** `clamp(1.05rem, 1.5vw, 1.25rem)` (`tracking-wide`, line-height `1.6`)
- **Body Text:** `1rem` / `16px` (`tracking-normal`, line-height `1.65`)
- **Micro-copy & Badges:** `0.75rem` / `12px` (`uppercase tracking-[0.2em] font-semibold`)

---

## 3. Glassmorphism & Depth Hierarchy

```css
/* Glass Hierarchy Tokens */
:root {
  --glass-blur: 12px;
  --glass-blur-heavy: 24px;
  --glass-saturate: 180%;
  
  --radius-card: 20px;
  --radius-button: 12px;
  --radius-pill: 9999px;

  --shadow-glass-sm: 0 4px 16px rgba(0, 0, 0, 0.25);
  --shadow-glass-md: 0 8px 32px rgba(0, 0, 0, 0.35);
  --shadow-glass-lg: 0 20px 50px rgba(0, 0, 0, 0.5);
  --shadow-gold-glow: 0 0 25px rgba(198, 163, 106, 0.2);
}
```

### Depth Levels:
1. **Level 0 (Environment Canvas):** Deep Charcoal `#141218` with soft ambient radial gradients in champagne (`rgba(198,163,106,0.04)`) and smoked plum (`rgba(48,41,54,0.4)`).
2. **Level 1 (Secondary Background Glass):** Low-opacity glass panels (`rgba(255, 255, 255, 0.03)` with `backdrop-blur-md`).
3. **Level 2 (Interactive Feature Cards):** Primary glass panels (`rgba(255, 255, 255, 0.06)` with `backdrop-blur-xl`, `border-white/10`, and `hover:border-champagne/30`).
4. **Level 3 (Floating Nav & Floating Capsule):** High-blur floating glass (`rgba(27, 24, 32, 0.75)` with `backdrop-blur-2xl` and subtle gold rim highlight).
5. **Fallback:** Opaque/semi-opaque `background: #1B1820` with `border: 1px solid rgba(255,255,255,0.12)` when `backdrop-filter` is unsupported.

---

## 4. Interaction & Motion Rules

### Buttons:
- **Default:** Transition 200ms `cubic-bezier(0.4, 0, 0.2, 1)`.
- **Hover:** `translateY(-2px)`, scale `1.02`, box-shadow `--shadow-gold-glow`.
- **Active:** `scale(0.98)`, `translateY(0)`.
- **CTA Ripple & Glow:** Subtle animated gold sheen on primary CTAs.

### Feature Cards:
- **Hover:** `translateY(-4px)`, shadow lift, max 2.5° 3D perspective tilt, smooth border highlight transition from `rgba(255,255,255,0.1)` to `rgba(198,163,106,0.3)`.

### Carousel Interaction:
- Strictly **manual** controls (left/right arrows + pagination dots).
- **No auto-rotation** (respecting user control and cognitive focus).
- Keyboard accessible (`ArrowLeft`, `ArrowRight`). Touch swipe enabled.

### 3D Centerpiece Performance:
- Clamped DPR (`1.0` - `1.5`).
- Pause WebGL loop when hero is out of viewport (`IntersectionObserver`).
- Procedural holographic geometry with low draw calls.
- Hardware-accelerated CSS/Canvas fallback for mobile or reduced-power modes.

---

## 5. Strict Anti-Patterns (Enforced)
- ❌ No neon gamer cyber colors (cyan/magenta matrix clash).
- ❌ No generic AI SaaS templates or repetitive card rows.
- ❌ No emojis as UI icons (strictly clean Lucide SVG icons).
- ❌ No fake customer identities or fabricated corporate logos.
- ❌ No auto-rotating carousels.
- ❌ No layout-shifting hover scales.
- ❌ Respect `prefers-reduced-motion` across all components.
