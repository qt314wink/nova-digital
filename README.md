# Nova Digital

**Creator:** Jennipher Troup · [jennipher@melodicbloom.com](mailto:jennipher@melodicbloom.com)  
Philadelphia, PA · (609) 416-1625

**Live:** [kimi-mu.vercel.app](https://kimi-mu.vercel.app)

> A full-stack digital agency platform with multi-industry demo verticals, blog CMS, e-commerce cart, events system, and Supabase backend — built in React 19 + TypeScript + Vite.

---

## What It Is

Nova Digital is a production-grade creative agency web platform. It demonstrates the full surface area of a modern TypeScript/React application: routing, state management via Context API, animated page transitions, SEO via react-helmet-async, drag-and-drop interfaces, Google Maps integration, Supabase auth/data layer, and a shopping cart with checkout flow.

The platform ships six distinct industry demo pages, each a fully designed vertical — finance, wellness, gaming, sustainability, music, and healthcare — showing range across client types and aesthetic registers.

---

## Pages & Routes

| Route | Page | Description |
|-------|------|-------------|
| `/` | **Home** | Hero, services overview, featured work |
| `/about` | **About** | Studio story, values, mission |
| `/services` | **Services** | Full service offering breakdown |
| `/showcase` | **Showcase** | Portfolio gallery |
| `/store` | **Store** | Product listings with cart integration |
| `/checkout` | **Checkout** | Cart review + order flow |
| `/blog` | **Blog** | Article index |
| `/blog/:slug` | **Blog Post** | Individual article view |
| `/blog/dashboard` | **Blog Dashboard** | CMS-style content management view |
| `/events` | **Events** | Event listings |
| `/events/:id` | **Event Detail** | Individual event page |
| `/team` | **Team** | Team member profiles |
| `/careers` | **Careers** | Open positions |
| `/contact` | **Contact** | Contact form |

### Industry Demo Verticals

| Route | Demo | Vertical |
|-------|------|----------|
| `/demo/meridian` | **Meridian Finance** | Fintech / wealth management |
| `/demo/aura` | **Aura Wellness** | Health & wellness platform |
| `/demo/pixel` | **Pixel Games** | Gaming / interactive entertainment |
| `/demo/greenleaf` | **Green Leaf** | Sustainability / eco brand |
| `/demo/soundwave` | **SoundWave** | Music / audio platform |
| `/demo/medconnect` | **MedConnect** | Healthcare / telemedicine |

---

## Tech Stack

| Layer | Technology |
|-------|------------|
| Framework | React 19 + TypeScript 6 |
| Build | Vite 8 |
| Routing | React Router DOM v7 |
| Animation | Framer Motion 12 + GSAP 3 |
| Styling | Tailwind CSS v4 |
| State | React Context API (`CartContext`) |
| Backend | Supabase (auth + database) |
| Drag & Drop | dnd-kit (core + sortable) |
| Maps | @react-google-maps/api |
| SEO | react-helmet-async |
| Icons | lucide-react |
| Dates | date-fns |
| Utilities | clsx, tailwind-merge, canvas-confetti |
| Deployment | Vercel |

---

## Architecture

```
nova-digital/
├── src/
│   ├── pages/
│   │   ├── Home.tsx, About.tsx, Services.tsx, Showcase.tsx
│   │   ├── Store.tsx, Checkout.tsx
│   │   ├── Blog.tsx, BlogPost.tsx, BlogDashboard.tsx
│   │   ├── Events.tsx, EventDetail.tsx
│   │   ├── Team.tsx, Careers.tsx, Contact.tsx
│   │   ├── NotFound.tsx
│   │   └── demos/
│   │       ├── MeridianFinance.tsx
│   │       ├── AuraWellness.tsx
│   │       ├── PixelGames.tsx
│   │       ├── GreenLeaf.tsx
│   │       ├── SoundWave.tsx
│   │       └── MedConnect.tsx
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Navigation.tsx
│   │   │   ├── Footer.tsx
│   │   │   ├── ScrollProgress.tsx
│   │   │   └── CartDrawer.tsx
│   │   ├── ExitIntentPopup.tsx
│   │   └── GuidedTour.tsx
│   ├── context/
│   │   └── CartContext.tsx
│   ├── hooks/
│   ├── lib/
│   ├── types/
│   └── App.tsx           ← Routes + AnimatePresence page transitions
├── public/
└── index.html
```

---

## Key Features

**Animated Page Transitions** — Every route change wraps in `AnimatePresence` + `motion.div` with opacity/y easing, giving the app a fluid, app-like feel without any jarring hard cuts.

**Cart System** — A `CartContext` provider wraps the full app, with a slide-out `CartDrawer` accessible from any page and a dedicated `/checkout` flow.

**Exit Intent Popup** — Detects cursor leaving the viewport and triggers a conversion-optimized modal.

**Guided Tour** — An onboarding walkthrough component for first-time visitors.

**Scroll Progress Bar** — Ambient reading progress indicator in the navigation layer.

**Supabase Integration** — Backend data layer for dynamic content, with `@supabase/supabase-js` v2 wired in.

---

## Quick Start

```bash
git clone https://github.com/qt314wink/nova-digital
cd nova-digital
npm install
npm run dev
```

Build for production:

```bash
npm run build
```

Deploy to Vercel:

```bash
npx vercel --prod
```

---

## Related Projects

| Project | Repo | Live |
|---------|------|------|
| Melodyfire | [melodyfire](https://github.com/qt314wink/melodyfire) | Netlify |
| Mochi UI | [mochi-ui](https://github.com/qt314wink/mochi-ui) | — |
| Morphism UI Playground | [morphism-nextjs](https://github.com/qt314wink/morphism-nextjs) | [vercel](https://morphism-nextjs.vercel.app) |
| ChromaFlora | [chromaflora-sitezip](https://github.com/qt314wink/chromaflora-sitezip) | [replit](https://replit.com/@qt314wink/chromaflora-sitezip) |

---

MIT © 2026 Jennipher Troup
