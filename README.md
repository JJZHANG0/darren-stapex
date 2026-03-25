# STAPEX — Legal Motorcycle Aesthetics

> A premium, cinematic brand website for STAPEX — a brand selling **legal riding identity + aesthetics + lifestyle**.

---

## 🏍️ Brand Concept

**STAPEX** is not an e-bike brand. It sells:
- Legal Motorcycle Aesthetics
- Urban riding identity
- A lifestyle for those who refuse to compromise

Design inspiration: Apple × Ferrari × Ducati

---

## 🗂️ Page Structure

| Page | File | Description |
|------|------|-------------|
| Home | `index.html` | Hero, Value, Features, Lineup, Lifestyle, CTA |
| Product | `product.html` | Apple-style product storytelling for STAPEX Core |
| Design | `design.html` | Philosophy: Legal Motorcycle Aesthetics |
| About | `about.html` | Brand story, philosophy, vision |
| Community | `community.html` | Riders, gallery, events, testimonials |
| Book a Ride | `buy.html` | Interactive booking/order form |

---

## ✅ Completed Features

### Global
- [x] Custom animated cursor (desktop)
- [x] Smooth page transitions (fade)
- [x] Responsive navigation with mobile hamburger menu
- [x] Scroll-triggered reveal animations (fade, slide, scale)
- [x] Parallax support via `data-parallax`
- [x] Animated number counters
- [x] Noise film overlay texture
- [x] Full footer with sitemap

### Home (`index.html`)
- [x] Fullscreen hero with particle canvas + grid background
- [x] Animated hero title with staggered entrance
- [x] Value statement section
- [x] 3-feature cards (Legal / Aesthetics / Smart)
- [x] Product lineup cards (Lite / Core / Pro) with tilt effect
- [x] Lifestyle visual grid with CSS cinematic atmospheres
- [x] Final CTA with city listing

### Product (`product.html`)
- [x] Model switcher (Lite / Core / Pro) sidebar
- [x] Hero with animated orbital product visual canvas
- [x] Value statement section
- [x] Design language panels (3 animated canvases)
- [x] Legal compliance section with badge
- [x] Riding experience stats + animated progress bars
- [x] Smart features grid
- [x] Full model comparison table
- [x] Technical specs grid
- [x] Product CTA

### Design (`design.html`)
- [x] Cinematic hero with animated background canvas
- [x] Concept section
- [x] Problem → Solution narrative
- [x] Design Language: Frame / Proportion / Light / Structure
- [x] Each section has a live animated canvas illustration
- [x] Closing quote with CTA

### About (`about.html`)
- [x] Bold typographic hero
- [x] "Why We Exist" founding story
- [x] "What We Do" with animated road canvas
- [x] 3 Philosophy principles
- [x] Vision section with pulsing rings canvas
- [x] Typographic closing statement

### Community (`community.html`)
- [x] Animated city night ride hero canvas
- [x] Live rider count indicator
- [x] Large manifesto typography
- [x] Rider gallery (masonry 2-row grid) with hover effects
- [x] Events listing
- [x] Auto-scrolling testimonial ticker
- [x] Join CTA

### Buy / Test Ride (`buy.html`)
- [x] Hero section
- [x] Step-by-step form: Model → City → Intent → Details
- [x] Real-time booking summary sidebar
- [x] Interactive radio cards (model, city, intent)
- [x] Form validation
- [x] Success state after submission
- [x] Trust badges

---

## 🎨 Design System

### Colors
- Background: `#000000` / `#080808` / `#0f0f0f`
- Text: `#ffffff` (primary), `#888888` (secondary)
- Accent: `#0a84ff` (electric blue)

### Typography
- Primary: Space Grotesk (Google Fonts)
- Secondary: Inter
- Weights: 300 (light), 400, 600, 700, 800 (hero)

### Animations
- Scroll reveal: `.reveal`, `.reveal-left`, `.reveal-right`, `.reveal-scale`
- Delay classes: `.delay-1` through `.delay-6`
- All major sections use Canvas API for live animated backgrounds

---

## 📁 File Structure

```
index.html              ← Home page
product.html            ← Product page (STAPEX Core)
design.html             ← Design philosophy
about.html              ← About the brand
community.html          ← Community & events
buy.html                ← Book a test ride / order

css/
  global.css            ← Navigation, buttons, animations, footer
  home.css              ← Home page styles
  product.css           ← Product page styles
  design.css            ← Design page styles
  about.css             ← About page styles
  community.css         ← Community page styles
  buy.css               ← Buy/form page styles

js/
  global.js             ← Cursor, Nav, ScrollReveal, Parallax, Counter
  home.js               ← Hero particle canvas, card tilt
  product.js            ← Product visual, design canvases, model switcher
  design.js             ← Hero + 4 design language canvases
  about.js              ← Hero, What, Vision canvases
  community.js          ← Night city canvas, gallery effects
  buy.js                ← Hero canvas, form interaction
```

---

## 🚀 Deployment

To publish this website, use the **Publish tab** in the editor. All assets are self-contained with CDN dependencies (Google Fonts, Font Awesome).

---

## 🔮 Recommended Next Steps

1. **Add real product photography** — Replace CSS gradient backgrounds with actual STAPEX product photos
2. **Add video** — Replace hero canvas with a cinematic brand video (`<video autoplay muted loop playsinline>`)
3. **Backend/form integration** — Connect booking form to a real booking system or CRM
4. **Internationalization** — Add Chinese language toggle
5. **Analytics** — Add tracking for scroll depth and CTA clicks
6. **Color customization** — Add per-model accent colors (blue/red/gold for Lite/Core/Pro)
