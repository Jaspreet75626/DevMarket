# DevMarket — Developer Tools Marketplace

A modern, production-quality SaaS product marketplace built with React.
Designed to showcase real startup-level frontend engineering.

---

## Project Idea

**DevMarket** is a curated marketplace where developers discover, compare,
and save developer tools (SaaS products). Think ProductHunt meets an AppStore,
but exclusively for dev tools — CI/CD platforms, AI/ML tooling, databases,
design systems, and more.

---

## Folder Structure

```
devmarket/
├── index.html          # Single-file app (production-ready HTML + React)
├── README.md           # This file
└── src/                # Source files for modular build (reference)
    ├── data/
    │   └── products.js # All product data & category/sort constants
    ├── hooks/
    │   └── index.js    # useProducts, useWishlist, useModal, useToast
    └── components/     # (would be split here in a Vite project)
```

---

## How the App Works

### Components

| Component        | Responsibility                                       |
|-----------------|------------------------------------------------------|
| `<App>`         | Root: state orchestration, wires all pieces together |
| `<Nav>`         | Sticky header with logo + wishlist counter           |
| `<Hero>`        | Marketing section with animated stats                |
| `<Toolbar>`     | Search input, category chips, sort dropdown          |
| `<ProductCard>` | Individual product card with price, rating, wishlist |
| `<ProductModal>`| Full-screen detail modal with CTA buttons            |
| `<SkeletonCard>`| Shimmer placeholder shown during initial load        |
| `<ToastContainer>` | Stack of temporary notification toasts           |

### Custom Hooks

| Hook            | What it does                                          |
|----------------|-------------------------------------------------------|
| `useProducts`  | Filters + sorts products from a single `useMemo`      |
| `useWishlist`  | Toggles IDs, syncs to `localStorage` via `useEffect` |
| `useToast`     | Queues timed notifications, auto-dismisses after 2.5s |
| `useLoading`   | Simulates a 1.2s async fetch with a boolean flag      |

### Data Flow

```
PRODUCTS array (static)
       ↓
  useProducts() ← search, category, sort state
       ↓
  filtered products array
       ↓
  <ProductCard> list (or skeleton / empty state)
       ↓
  click → <ProductModal>
       ↓
  wishlist toggle → useWishlist → localStorage
```

---

## Features

- **Search** — Real-time filtering across name, tagline, and tags
- **Category Filters** — 7 chip filters (All, AI/ML, DevOps, Design, etc.)
- **Sort** — Featured / Price asc-desc / Top Rated / Newest
- **Wishlist** — Heart toggle, persisted to localStorage
- **Product Modal** — Full detail popup with stats, description, CTA
- **Skeleton Loading** — Shimmer cards simulate async data fetch
- **Empty State** — Friendly message + reset button when no results
- **Toast Notifications** — Brief pop-up confirmations for actions
- **Keyboard Support** — Escape key closes the modal
- **Responsive** — Works across 320px phone → 1440px desktop

---

## Steps to Run

### Option A — Just open the file (zero setup)
```bash
open devmarket/index.html
# or drag-and-drop index.html into any browser
```

### Option B — Local dev server (recommended)
```bash
cd devmarket
npx serve .
# Open http://localhost:3000
```

### Option C — Vite project (for modular src/ structure)
```bash
npm create vite@latest devmarket -- --template react
cd devmarket
npm install
# Copy src/ files across
npm run dev
```

---

## Design Decisions

- **Syne** (display) + **DM Sans** (body) + **DM Mono** (code/labels)
  → Sharp editorial feel, non-generic, highly legible
- **#080a0f** near-black background → deep, professional, reduces eye strain
- **#00ff88** neon green accent → memorable, high contrast, tech-forward
- Card hover lifts + coloured top-edge glow (per-product accent colour)
- Backdrop-blur sticky nav → modern SaaS standard
- CSS custom properties for every token → easy theming
- `useMemo` for filtered list → zero unnecessary re-renders
- `useCallback` for event handlers → stable references for card list

---

## Suggestions for Improvements

### Near-term
- [ ] Add pagination or infinite scroll (virtual list for 1000+ items)
- [ ] Persist search/filter state in URL params (shareable links)
- [ ] Add a "Compare" mode (select 2-3 tools side-by-side)
- [ ] Keyboard navigation within the grid (arrow keys)

### Medium-term
- [ ] Real backend (Supabase / PlanetScale) with actual product data
- [ ] User accounts with saved wishlists synced to cloud
- [ ] Reviews & ratings submission
- [ ] Tool submission flow with moderation queue

### Advanced
- [ ] AI-powered "find me a tool that does X" search (vector embeddings)
- [ ] Weekly newsletter digest of new additions
- [ ] Browser extension to surface DevMarket listings on relevant pages
- [ ] Affiliate/partner integration for monetisation
