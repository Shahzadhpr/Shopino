<div align="center">

<img src="public/assets/icon/shopino-icon.svg" width="84" alt="Shopino logo" />

# Shopino

### A modern multi-vendor online shop — buyers, sellers and admin in one marketplace

[![Live Demo](https://img.shields.io/badge/🌐_Live_Demo-Open_Shopino-0f766e?style=for-the-badge)](https://shahzadhpr.github.io/Shopino/)
[![React](https://img.shields.io/badge/React-19-61dafb?style=for-the-badge&logo=react&logoColor=black)](https://react.dev)
[![Vite](https://img.shields.io/badge/Vite-8-646cff?style=for-the-badge&logo=vite&logoColor=white)](https://vite.dev)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-38bdf8?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com)

[![Tests](https://img.shields.io/badge/tests-111_passing-brightgreen)](https://github.com/Shahzadhpr/Shopino)
[![Responsive](https://img.shields.io/badge/responsive-mobile_·_tablet_·_desktop-blue)](#-features)
[![RTL](https://img.shields.io/badge/Persian-RTL-0f766e)](#-features)
[![License](https://img.shields.io/badge/license-see_LICENSE-lightgrey)](LICENSE)

**[▶ Try the live demo](https://shahzadhpr.github.io/Shopino/)** · [Demo accounts](#-demo-accounts) · [Features](#-features) · [Getting started](#-getting-started) · [Feedback](#-suggestions--feedback)

<img src="public/assets/static/banner/banner1.png" width="100%" alt="Shopino storefront banner" />

</div>

---

## ✨ What is Shopino?

Shopino is a fully responsive, Persian (RTL) **multi-vendor e-commerce front-end**. Buyers compare prices from several sellers for the same product, sellers run their own shop panel, and an admin oversees the whole marketplace. It ships as a self-contained demo product with rich sample data — every section is visible and works out of the box, with a clean service layer ready to plug into a real backend.

## 🔑 Demo accounts

Sign in with a phone number and the one-time code **`1111`**:

| Role | Phone | Panel | What you can do |
| --- | --- | --- | --- |
| 🛡️ Admin | `09120000001` | [`/admin`](https://shahzadhpr.github.io/Shopino/admin) | Dashboard, products, categories, users, seller requests, articles, tickets |
| 🏪 Seller | `09120000002` | [`/seller`](https://shahzadhpr.github.io/Shopino/seller) | Products, orders, income, support tickets |
| 🛒 Buyer | `09120000003` | [`/account`](https://shahzadhpr.github.io/Shopino/account) | Orders, addresses, profile, support tickets |

## 🧩 Features

| Area | Highlights |
| --- | --- |
| 🏠 **Storefront** | Hero slider · mega menu with complete category tree (main → sub → leaf) · amazing offers · newest products with auto-scroll · shop picks · brands · magazine · FAQ accordion · trust bar |
| 🔎 **Listing & search** | Filters (category, price, brand, availability, sort) · search · equal-size category boxes |
| 📦 **Product page** | Gallery · multi-seller offers sidebar (price/stock per seller) · specifications · comments with star rating · similar-products rail |
| 🛒 **Cart & checkout** | Guest cart · merge on login · invoice with tax · themed store/user map (Leaflet) |
| 📰 **Content** | Blog/magazine with related articles · contact · about · privacy · terms · branded 404 |
| 👤 **Buyer panel** | Orders · addresses · profile · support tickets with chat thread |
| 🏪 **Seller panel** | Application with document submission · product management · orders · income · tickets |
| 🛡️ **Admin panel** | Statistics dashboard · best-selling & needs-attention · products/categories/users · seller-request review with documents · article management · ticket replies |
| 🎨 **Experience** | Welcome splash · branded loading & skeletons · back-to-top · custom toasts · scroll-to-top on route change · fully responsive in one shared container |

## 🛠️ Tech stack

- **React 19** + **Vite 8** — fast dev server and optimized production build
- **Tailwind CSS 4** — custom Shopino teal/coral design system, Vazirmatn font
- **React Router** · **Swiper** · **Leaflet / React Leaflet** · **Sonner** · **Zod** · **Axios** · **React Icons** · **clsx**
- **Vitest** (111 unit tests) · **oxlint**
- Deployed to **GitHub Pages** via GitHub Actions on every push

### Libraries used — and why

| Library | Purpose in Shopino |
| --- | --- |
| `react` / `react-dom` | Component-based UI for storefront and all three panels |
| `react-router` | Routing, lazy route loading, role-protected panel routes |
| `tailwindcss` + `@tailwindcss/vite` | Utility styling and the custom Shopino design system |
| `swiper` | Hero slider, product rails, similar-products auto-scroll |
| `leaflet` + `react-leaflet` | Themed store/user location maps |
| `sonner` | Custom-styled success/error/loading toasts |
| `zod` | Form validation schemas (auth, contact, product, articles) |
| `axios` | HTTP layer ready for a real backend: credentials, timeout, interceptors |
| `react-icons` | Consistent icon set across shop and panels |
| `clsx` | Conditional class names for reusable components |
| `vite` + `@vitejs/plugin-react` | Dev server, code splitting, production build |
| `vitest` | 111 unit tests: validators, cart, filters, safe redirect |
| `oxlint` | Fast linting, zero errors

## 🚀 Getting started

```bash
git clone https://github.com/Shahzadhpr/Shopino.git
cd Shopino
npm install
npm run dev        # http://localhost:5173
```

Then sign in with any [demo account](#-demo-accounts) above — code `1111`.

## 📜 Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the dev server |
| `npm test` | Run the unit test suite (111 tests) |
| `npm run lint` | Lint with oxlint |
| `npm run build` | Production build |
| `npm run preview` | Preview the production build |

## 🗂️ Project structure

```text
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

Business logic lives in services/hooks, separated from UI — components are reusable in other projects, and swapping the sample data for a real API only touches the service layer.

## 🔒 Security

- No `dangerouslySetInnerHTML`, no `eval` — user content is always rendered as text
- OTP auth with countdown/resend, role-based route protection, forbidden page
- Safe redirect after login (no open-redirect), payment-URL allowlist
- Zod validation schemas + global validator on every form
- External links use `noreferrer`; strict referrer policy; validated local-storage reads
- Axios instance with credentials, timeout, error normalization and response interceptor

## ⚡ Performance

- Route-level code splitting and lazy home sections
- Optimized images with correct aspect ratios and alt text
- Small gzip bundles; skeleton loaders instead of blank screens

## 🗺️ Roadmap

- [ ] Connect the service layer to a real backend API
- [ ] Online payment gateway integration
- [ ] Seller settlement reports and export
- [ ] PWA / installable app shell
- [ ] English (LTR) language switch

## 💬 Suggestions & feedback

Your ideas make Shopino better! 🙌

- 💡 **Have a suggestion or feature idea?** [Open an issue](https://github.com/Shahzadhpr/Shopino/issues/new) and tell us what you'd love to see.
- 🐛 **Found a bug?** [Report it here](https://github.com/Shahzadhpr/Shopino/issues/new) — steps to reproduce help a lot.
- 🤝 **Want to contribute?** Fork the repo, create a branch, and open a pull request. Small, focused changes with a clear description are very welcome.
- ⭐ **Like the project?** Give it a **star** on GitHub — it really helps and motivates future updates!

## 👨‍💻 Developer

**Shahzad Hassanpour** — [GitHub](https://github.com/Shahzadhpr) · [LinkedIn](https://www.linkedin.com/in/hassanpourshahzad/)

## 📄 License

See [LICENSE](LICENSE).

<div align="center">

⭐ **If Shopino helped or inspired you, please star the repo!** ⭐

</div>
