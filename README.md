# 🍔 Foodie — Food Delivery UI

A fast, responsive food-discovery and ordering interface built with **React 19**, **Vite**, and **Tailwind CSS v4**. It pulls live restaurant and menu data from Swiggy, manages a persistent cart with React Context, and ships with polished loading, empty, offline, and error states.

🔗 **Live demo:** https://food-villa-green.vercel.app/

---

## 📸 Screenshots

### Home — browse restaurants
![Foodie home page showing restaurant cards](docs/screenshots/01-home.png)

### Restaurant menu — add dishes to cart
![Restaurant menu page with dishes and add buttons](docs/screenshots/02-restaurant-menu.png)

### Cart — quantities and bill details
![Cart page with items, quantity controls and bill details](docs/screenshots/03-cart.png)

### InstaMart — everyday essentials
![InstaMart page with grocery products](docs/screenshots/04-instamart.png)

### About & Contact
![About page with mission and feature cards](docs/screenshots/05-about.png)
![Contact page with support options and form](docs/screenshots/06-contact.png)

### Mobile
<p align="center">
  <img src="docs/screenshots/07-home-mobile.png" alt="Home page on mobile" width="390">
  <img src="docs/screenshots/08-mobile-menu.png" alt="Mobile navigation menu open" width="390">
</p>

---

## ✨ Features

- **Live restaurant data** — real restaurants, ratings, cuisines, delivery times and offers from Swiggy's public web APIs.
- **Real menus** — dynamic `/restaurant/:id` pages with categories, dish descriptions, prices and images.
- **Global cart** — Context API state shared by menu, navbar and cart; add, increment, decrement and remove items.
- **Persistent cart** — saved to `localStorage`, with defensive parsing so corrupted data never breaks the app.
- **Live search** — filter restaurants by name, cuisine or locality as you type, with a clear action.
- **Thoughtful states** — custom shimmer skeletons for home/menu/about, plus empty cart, offline, error + retry and 404 pages.
- **Responsive design** — sticky glassmorphism navbar, grid layouts for desktop/tablet/mobile, and a dedicated mobile menu.
- **Code splitting** — InstaMart is lazy-loaded with `React.lazy` + `Suspense`.
- **Custom hooks** — `useRestaurant(id)` for menu fetching/cleanup and `useStatus()` for online/offline detection.

---

## 🛠️ Tech stack

| Area | Technology |
| --- | --- |
| UI | React 19, React Router 7 |
| Build | Vite 7 |
| Styling | Tailwind CSS v4 (`@tailwindcss/vite`) |
| Data | Axios, Swiggy public APIs |
| State | React Context + hooks |
| Linting | ESLint 9 (`eslint-plugin-react-hooks`, `react-refresh`) |
| Deployment | Vercel (SPA rewrite + API proxy) |

---

## 📂 Project structure

```
src/
├── App.jsx                 # Routes, providers, lazy loading, 404
├── components/
│   ├── Card.jsx            # Restaurant card
│   ├── Footer.jsx
│   ├── Layout.jsx          # Shared navbar + outlet + footer
│   ├── Navbar.jsx          # Nav, cart badge, mobile menu
│   └── ShimmerUI.jsx       # Home / About / Menu skeletons
├── pages/
│   ├── Home.jsx            # Listing + live search
│   ├── RestaurantMenu.jsx  # Dynamic menu + add-to-cart
│   ├── Cart.jsx            # Quantities + bill
│   ├── InstaMart.jsx       # Lazy-loaded essentials store
│   ├── About.jsx           # Nested route parent
│   ├── Profile.jsx         # /about/profile
│   ├── Contact.jsx
├── utils/
│   ├── cartStore.js        # Context definition + safe localStorage helpers
│   ├── CartContext.jsx     # CartProvider
│   ├── useCart.js          # useCart() hook
│   ├── useRestaurant.jsx   # Menu fetching hook
│   ├── useStatus.jsx       # Online/offline hook
│   └── swiggy.js           # API constants, image URL & price helpers
└── index.css / App.css     # Tailwind entry + base styles

vercel.json                 # SPA rewrite + /swiggy proxy for production
vite.config.js               # Dev/preview proxy with browser User-Agent
docs/screenshots/            # Screenshots used in this README
```

---

## 🚀 Getting started

### Prerequisites

- Node.js 18+ and npm

### Install & run

```bash
git clone https://github.com/abhijeetxrao/foodVilla.git
cd foodVilla
npm install
npm run dev
```

Open http://localhost:5173.

### Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the Vite dev server |
| `npm run build` | Production build into `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint |

---

## 🧠 How it works

### API access

Swiggy's web APIs don't send CORS headers, so requests go through a same-origin path:

- **Development / preview:** Vite proxies `/swiggy/*` to `https://www.swiggy.com`, setting a browser `User-Agent` (Swiggy rejects requests without one).
- **Production:** `vercel.json` rewrites `/swiggy/*` to the upstream API before the SPA catch-all rewrite.

The app uses a fixed location (`lat=28.5131443`, `lng=77.479608`) for consistent demo data.

### Data flow

1. `Home` fetches the restaurant listing, flattens only the `restaurants` widgets and deduplicates by restaurant ID (banner widgets are ignored).
2. `useRestaurant(id)` fetches the menu, merges top-level and nested categories, and normalizes item data.
3. `CartProvider` exposes cart actions via `useCart()`; prices are stored in paise and formatted at render time.

### Robustness

- Fetch failures surface a retry button instead of an endless shimmer.
- Missing images fall back to placeholders; ratings and prices handle missing values.
- Decrementing the last unit removes the item, and the navbar badge shows the total quantity.

---

## ⚙️ Deployment

Any static host works as long as it:

1. Serves `index.html` for client-side routes (SPA fallback), and
2. Proxies `/swiggy/*` to `https://www.swiggy.com`.

`vercel.json` already handles both for Vercel. For other hosts, replicate those two rules.

---

## 🙌 Credits

Restaurant and food imagery comes from Swiggy's public assets. Built as a learning project for React, routing, Context API and Vite.
