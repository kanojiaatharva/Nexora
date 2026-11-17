# NEXORA — Luxury Futuristic Digital Experience

> **"IMAGINE BEYOND LIMITS."**  
> Where imagination meets the extraordinary. Discover a new dimension of digital experiences, visual innovation and interactive technology.

---

## Overview

**NEXORA** is a luxury digital brand and creative technology experience engineered with modern React, TypeScript, Tailwind CSS, Framer Motion, and React Three Fiber. It combines editorial sophistication, high-contrast typography, and multi-layered glassmorphism with GPU-budgeted 3D WebGL rendering.

---

## Architectural Dimensions

### 1. Pattern & Layout
- **Full-Width Hero (90–100vh):** Editorial headline, supporting copy, dual magnetic CTAs, procedural 3D holographic centerpiece, and subtle scroll indicator.
- **Three-Column Feature Grid:** Exactly three equal pillars on desktop (`IMMERSIVE EXPERIENCES`, `CREATIVE TECHNOLOGY`, `INTERACTIVE FUTURES`) with custom geometric visual illustrations and tactile 3D card tilt.
- **Social Proof Testimonial Carousel:** Frosted glass carousel with manual previous/next controls, pagination indicators, touch/swipe support, and transparent sample perspective disclosure. Zero auto-rotation.
- **Final CTA & Private Inquiry:** Master closing section featuring interactive consultation modal with accessible validation.
- **Persistent Sticky CTA:** Floating glass capsule on desktop; full-width safe-area bottom bar on mobile.

### 2. Design System & Theme (60–30–10 Rule)
- **60% Dominant (Canvas):** Deep Charcoal `#141218`, Warm Dark Canvas `#1B1820`, Smoked Plum `#302936`.
- **30% Secondary (Surfaces):** Warm Translucent Glass `rgba(255, 255, 255, 0.06)`, Glass Border `rgba(255, 255, 255, 0.12)`.
- **10% Accent:** Champagne Gold `#C6A36A` (`hover: #D8B982`).
- **Typography:**
  - **Headings:** *Playfair Display* (Editorial luxury headlines).
  - **Body & UI:** *Montserrat* (Geometric clarity and legibility).
  - **Accents:** *Cormorant Garamond* (Selected italic highlights).
- **Accessibility:** WCAG AAA compliant text contrast (14.2:1 primary, 7.4:1 secondary), full keyboard navigation, and `prefers-reduced-motion` compliance.

### 3. Engineering & Performance
- **Asynchronous Chunk Splitting:** 3D WebGL engine (`three`, `@react-three/fiber`, `@react-three/drei`) is lazily evaluated via `React.lazy` and `<Suspense>`, keeping the initial HTML/CSS bundle under 55 kB for instant First Contentful Paint (FCP).
- **Procedural 3D Centerpiece:** Procedural icosahedron with physical transmission material, dual orbital gold rings, and constellation particles. Clamped DPR (`[1, 1.5]`) and offscreen pause via `IntersectionObserver` (`frameloop="never"` when offscreen).
- **Engine Territoriality:** Framer Motion owns UI gestures and transitions; React Three Fiber owns the 3D canvas; CSS GPU keyframes own ambient pulses and glows.

---

## Development & Build

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Run production build & type check
npm run build

# Preview production build
npm run preview
```
