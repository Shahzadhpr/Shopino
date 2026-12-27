# Shopino — Multi-Vendor Online Shop

**Live demo:** https://shahzadhpr.github.io/Shopino/

Shopino is a modern, fully responsive, Persian (RTL) multi-vendor e-commerce
front-end. Buyers compare prices from several sellers for the same product,
sellers run their own shop panel, and an admin oversees the whole marketplace.
It ships as a self-contained demo product with rich sample data — every section
is visible and works locally, with a clean service layer ready to plug into a
real backend.

![Stack](https://img.shields.io/badge/React-19-61dafb) ![Vite](https://img.shields.io/badge/Vite-8-646cff) ![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-38bdf8) ![Tests](https://img.shields.io/badge/tests-111%20passing-brightgreen)

## Demo accounts

Sign in with a phone number and the one-time code **`1111`**:

| Role   | Phone         | Panel      |
| ------ | ------------- | ---------- |
| Admin  | `09120000001` | `/admin`   |
| Seller | `09120000002` | `/seller`  |
| Buyer  | `09120000003` | `/account` |

## Features

### Storefront
- Modern minimal home page: hero slider, mega menu with a complete category
  tree (main → sub → leaf), amazing offers, newest products with auto-scroll,
  shop picks, brands, magazine, FAQ accordion and trust bar
- Product listing with filters (category, price, brand, availability, sort),
  search, and equal-size category boxes
- Product page: gallery, multi-seller offers sidebar (price/stock per seller),
  specifications, user comments with star rating, similar products rail
- Cart and checkout with guest cart, login merge, invoice with tax, and a
  themed store/user map (Leaflet)
- Blog/magazine with related articles, contact, about, privacy, terms and a
  branded 404 page
- Welcome splash, modern branded loading states and skeleton loaders,
  back-to-top button, custom toasts, scroll-to-top on route change

### Buyer panel (`/account`)
- Orders, addresses, profile, and support tickets with a chat thread to admin

### Seller panel (`/seller`)
- Seller application with document submission, product management, orders,
  income, and support tickets

### Admin panel (`/admin`)
- Dashboard with statistics, best-selling and needs-attention sections
- Product, category (nested tree + filters editor) and user management
- Seller-application review: open each request, inspect submitted documents,
  then approve or reject
- Magazine article management (`/admin/articles`) — the storefront magazine
  and related articles read from this source
- Support tickets from buyers and sellers with chat replies

### Engineering
- Component-based, reusable UI primitives; business logic separated from UI
  in services/hooks
- OTP authentication with countdown/resend, role-based route protection,
  forbidden page, safe redirect (no open-redirect)
- Zod validation schemas and a global validator; Axios instance with
  credentials, timeout, error normalization and response interceptor
- Security: no `dangerouslySetInnerHTML`/`eval`, external links use
  `noreferrer`, strict referrer policy, payment-URL allowlist, validated
  local storage reads
- Performance: route-level code splitting, lazy sections, optimized images,
  small gzip bundles
- Fully responsive (mobile / tablet / desktop) with a single shared container

## Tech stack

- **React 19** + **Vite 8**
- **Tailwind CSS 4** (custom Shopino teal/coral design system, Vazirmatn font)
- **React Router**, **Swiper**, **Leaflet / React Leaflet**, **Sonner**,
  **Zod**, **Axios**, **React Icons**, **clsx**
- **Vitest** for unit tests, **oxlint** for linting
- Deployed to **GitHub Pages** via GitHub Actions on every push

## Getting started

```bash
git clone https://github.com/Shahzadhpr/Shopino.git
cd Shopino
npm install
npm run dev        # http://localhost:5173
```

## Scripts

```bash
npm run dev        # start the dev server
npm test           # run the unit test suite (111 tests)
npm run lint       # lint with oxlint
npm run build      # production build
npm run preview    # preview the production build
```

## Project structure

```
src/
  Components/   Reusable UI: common, home, panels, product, auth
  Context/      App-wide providers (auth, cart)
  Pages/        Route pages: home, product, cart, blog, panels, legal
  Validators/   Zod schemas and form validators
  services/     Data layer (sample-data backed, backend-ready)
  lib/          Utilities: formatting, safe redirect, maps, filters
  data/         Sample catalog, categories, sellers, articles
  styles/       Global styles and fonts
```

## Developer

**Shahzad Hassanpour** — [GitHub](https://github.com/Shahzadhpr) ·
[LinkedIn](https://www.linkedin.com/in/hassanpourshahzad/)

## License

See [LICENSE](LICENSE).
