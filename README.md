<div align="center">

<img src="public/favicon.svg" width="64" alt="Havenly logo" />

# Havenly

**A 3D, nature-inspired real estate website. Homes in harmony with nature.**

React · Three.js · Framer Motion · Tailwind CSS

![Havenly preview](public/thumbnail.png)

</div>

---

## Overview

Havenly is a premium real estate frontend built as a portfolio project. It is a fictional agency that sells villas, cabins and lake houses that sit well in their landscape. The goal was a site that feels calm and high-end, with interactive 3D in every major section and scroll-driven motion throughout, while staying fast and fully responsive on mobile.

Every 3D scene is **built in code from Three.js primitives and a custom GLSL shader**. There are no downloaded 3D models, so the scenes load instantly and stay small.

> This is a **frontend-only** build. All data is local (JSON-style JS files), and auth and favourites use `localStorage`. It is structured so a real backend or CMS can be plugged in later.

---

## Highlights

| | |
|---|---|
| **Scroll-driven 3D hero** | A floating island with a modern villa. The camera dollies in as you scroll, and the scene reacts to the mouse. |
| **3D region map** | An animated city grid with clickable pins that filter homes by region. |
| **Topographic terrain** | A live terrain mesh with contour lines, rendered by a custom simplex-noise vertex and fragment shader. |
| **3D property viewer** | An orbit, zoom and auto-rotate model on each property page. |
| **Motion design** | Split-text reveals, scroll-lit paragraphs, a pinned horizontal gallery, stacking cards, velocity marquee, tilt and spotlight cards, magnetic buttons, count-ups and smooth scrolling. |
| **Real UI components** | Custom dropdowns with keyboard support, dual-range price slider, steppers, chips, tabs, accordion, modal, side and bottom drawers, lightbox and toasts. |
| **Responsive** | Mobile-first layouts, a full-screen mobile menu, a bottom-sheet filter drawer and lighter 3D settings on phones. |

---

## Pages

| Route | What it does |
|---|---|
| `/` | Home: 3D hero with search, featured listings, collections, 3D region map, terrain section, process, testimonials, advisors, journal and a 3D CTA |
| `/properties` | Listings with keyword search, region, type, price range, beds/baths, Eco filter, sorting, grid/list view and pagination. Filters sync to the URL so results are shareable |
| `/properties/:id` | Property detail: photo gallery and lightbox, 3D model tab, specs, amenities, Eco Index breakdown, mortgage calculator with donut chart, and a tour-booking form |
| `/agents` | Advisor directory with search, region filter and a profile modal with contact form |
| `/about` | Story, animated stats, values, scroll-progress timeline and team |
| `/journal`, `/journal/:slug` | Blog list with category filter, and an article page with a parallax cover |
| `/contact` | Validated contact form (chips, dropdowns, consent), office cards and FAQ accordion |
| `/favorites` | Saved homes, persisted in the browser |
| `/showcase` | A 1600×1000 composition used to generate the portfolio thumbnail |
| `*` | 3D 404 page |

Also included: a sign-in and sign-up modal with validation, a scroll progress bar, a hide-on-scroll navbar and page transitions.

---

## Tech stack

| Layer | Tools |
|---|---|
| Framework | **React 19**, **Vite 8**, **React Router 7** |
| 3D | **Three.js**, **@react-three/fiber**, **@react-three/drei**, custom **GLSL** shaders |
| Animation | **Framer Motion**, **Lenis** (smooth scroll) |
| Styling | **Tailwind CSS v4** with a custom design-token theme |
| Icons and fonts | Lucide React, Fraunces (display), Albert Sans (body) |
| Images | Unsplash |

**Design tokens:** forest green `#0d2419`, `#1d4630` · sand `#faf6ee`, `#e8dcc4` · clay accent `#c08a5b`

---

## Project structure

```
src/
├── components/
│   ├── three/        # Villa.jsx (procedural house, island, trees), Scenes.jsx (hero, city, terrain, orb, rings, model viewer)
│   ├── ui/           # Motion.jsx (animations), Controls.jsx (form controls), Overlays.jsx (modal, drawer, toasts)
│   ├── layout/       # Navbar, mobile menu, footer, auth modal, page header
│   └── PropertyCard.jsx
├── pages/            # One file per route
├── data/             # properties, agents, posts, FAQs (swap for an API later)
├── context/          # App state: favourites, user, toasts
└── hooks/            # useInView, useIsMobile, useLockScroll, ...
```

---

## Getting started

```bash
git clone <this-repo-url>
cd havenly
npm install
npm run dev        # http://localhost:5173
npm run build      # production build → dist/
npm run preview    # preview the production build
```

**Deploy:** ready for Vercel (`vercel.json`) and Netlify (`public/_redirects`). Both include SPA rewrites.

---

## Performance notes

- Pages are code-split with `React.lazy`.
- 3D canvases mount only when near the viewport and **pause rendering when off-screen**.
- Device pixel ratio is capped, and mobile uses fewer particles, lower mesh detail and no shadows.
- Honors `prefers-reduced-motion`.

---

## Scope and roadmap

**In scope (done):** complete, responsive frontend with interactive 3D, search and filtering, forms with validation, and local state for favourites and auth.

**Next steps, if a client needs them:**
- Backend and CMS for listings, agents and blog (e.g. Node/Express or Supabase, Sanity)
- Real authentication and user dashboard
- Booking and enquiry emails, CRM integration
- Interactive maps (Mapbox), real GLTF models or 3D tours of each home
- Admin panel for agents to add listings
- SEO (SSR with Next.js) and analytics

---

<div align="center">

Designed and developed by **Khizar Amin**, portfolio project.
Images from [Unsplash](https://unsplash.com). Havenly is a fictional brand.

</div>
