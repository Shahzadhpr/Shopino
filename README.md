<div align="center">

<img src="public/assets/icon/shopino-icon.svg" width="72" alt="Shopino logo" />

# 🛍️ Shopino

A modern, fully responsive multi-vendor online shop (Persian, RTL) — buyers, sellers and admin in one marketplace.

### 🌐 Live site: [shahzadhpr.github.io/Shopino](https://shahzadhpr.github.io/Shopino/)

[![React](https://img.shields.io/badge/React-19-61dafb?style=flat-square&logo=react&logoColor=black)](https://react.dev)
[![Vite](https://img.shields.io/badge/Vite-8-646cff?style=flat-square&logo=vite&logoColor=white)](https://vite.dev)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-38bdf8?style=flat-square&logo=tailwindcss&logoColor=white)](https://tailwindcss.com)
[![Tests](https://img.shields.io/badge/tests-111_passing-brightgreen?style=flat-square)](https://github.com/Shahzadhpr/Shopino)

</div>

&nbsp;

## 💡 About

Buyers compare prices from several sellers for the same product, sellers run their own shop panel, and an admin oversees the marketplace. Shopino ships as a self-contained demo with rich sample data — every section works out of the box, and the service layer is ready to connect to a real backend.

&nbsp;

## 🔑 Demo accounts

Sign in with a phone number and the code **`1111`**:

| Role | Phone | Panel |
| --- | --- | --- |
| 🛡️ Admin | `09120000001` | [`/admin`](https://shahzadhpr.github.io/Shopino/admin) |
| 🏪 Seller | `09120000002` | [`/seller`](https://shahzadhpr.github.io/Shopino/seller) |
| 🙋 Buyer | `09120000003` | [`/account`](https://shahzadhpr.github.io/Shopino/account) |

&nbsp;

## ✨ Features

- 🏠 **Storefront** — hero slider, mega menu with a complete category tree, amazing offers, newest products, brands, magazine, FAQ
- 🔍 **Listing & search** — filters by category, price, brand and availability, with sorting
- 📦 **Product page** — gallery, multi-seller offers (price/stock per seller), specifications, comments with star rating, similar products
- 🛒 **Cart & checkout** — guest cart merged on login, invoice with tax, store/user map
- 🙋 **Buyer panel** — orders, addresses, profile, support tickets with chat
- 🏪 **Seller panel** — application with document submission, products, orders, income, tickets
- 🛠️ **Admin panel** — dashboard, products/categories/users, seller-request review with documents, article management, ticket replies
- 📰 **Content** — blog with related articles, contact, about, privacy, terms, branded 404

&nbsp;

## 📚 Libraries

| Library | Purpose |
| --- | --- |
| `react` / `react-dom` | Component-based UI |
| `react-router` | Routing, lazy pages, role-protected panels |
| `tailwindcss` | Custom Shopino design system (Vazirmatn font) |
| `swiper` | Hero slider and product rails |
| `leaflet` + `react-leaflet` | Store/user location maps |
| `sonner` | Custom-styled toasts |
| `zod` | Form validation schemas |
| `axios` | Backend-ready HTTP layer with interceptors |
| `react-icons`, `clsx` | Icons and conditional class names |
| `vite`, `vitest`, `oxlint` | Build, 111 unit tests, linting |

&nbsp;

## 🚀 Getting started

```bash
git clone https://github.com/Shahzadhpr/Shopino.git
cd Shopino
npm install
npm run dev      # http://localhost:5173
npm test         # unit tests
npm run build    # production build
```

&nbsp;

## 🗂️ Project structure

```text
src/
  Components/   Reusable UI components
  Context/      App-wide providers (auth, cart)
  Pages/        Route pages
  Validators/   Zod schemas and validators
  services/     Data layer (sample-data backed, backend-ready)
  lib/          Utilities
  data/         Sample catalog, categories, sellers, articles
```

Business logic lives in services and hooks, separated from UI — connecting a real API only touches the service layer.

&nbsp;

## 🔒 Security & performance

- No `dangerouslySetInnerHTML` or `eval`; user content is rendered as text
- OTP auth with countdown/resend, role-based route protection, safe redirect (no open redirect)
- Zod validation on every form; external links use `noreferrer`
- Route-level code splitting, lazy sections, skeleton loaders, optimized images

&nbsp;

## 💬 Feedback

Suggestions and bug reports are welcome via [GitHub Issues](https://github.com/Shahzadhpr/Shopino/issues/new). If you like the project, a ⭐ star helps a lot.

&nbsp;

### 📬 Contact

<div align="left">
  <a href="https://www.linkedin.com/in/shahzadhassanpour" target="_blank" style="display: inline-block; margin-right: 10px; vertical-align: middle;">
    <img src="https://upload.wikimedia.org/wikipedia/commons/c/ca/LinkedIn_logo_initials.png" height="35" width="35" alt="LinkedIn"/>
  </a>
  <a href="https://t.me/Shahzad_hpr" target="_blank" style="display: inline-block; margin-right: 10px; vertical-align: middle;">
    <img src="https://upload.wikimedia.org/wikipedia/commons/8/82/Telegram_logo.svg" height="35" width="35" alt="Telegram"/>
  </a>
  <a href="mailto:hprshahzad29@gmail.com" target="_blank" style="display: inline-block; margin-right: 10px; vertical-align: middle;">
    <img src="https://upload.wikimedia.org/wikipedia/commons/4/4e/Gmail_Icon.png" height="35" width="35" alt="Email"/>
  </a>
</div>

&nbsp;

## 📄 License

See [LICENSE](LICENSE).
