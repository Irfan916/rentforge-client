# RentForge — Equipment Rental Platform (Client)

**Rent the gear. Skip the purchase.**

RentForge is an equipment rental marketplace for Bangladesh. Customers rent
construction, photography, vehicle, agriculture, electronics and event
equipment from trusted owners; owners list their gear and earn from it; admins
approve listings and oversee the platform. Payments are handled securely
through Stripe Checkout.

## Live URL

**https://rentforge-client.vercel.app**

Server API: https://rentforge-server-zq02.onrender.com

## Features

- **Three roles** — Customer, Owner and Admin, with role-guarded dashboards
  and server-side permission checks on every API route.
- **Authentication** — BetterAuth email/password (uppercase + lowercase +
  minimum 6 characters) with Customer/Owner role selection at registration,
  plus optional Google sign-in. Nobody can self-register as Admin.
- **Equipment catalogue** — server-side search (name/location), category,
  rental-type, price-range and availability filters, price/newest sorting,
  and pagination.
- **Approval workflow** — owner listings start as `pending`; only
  admin-approved equipment appears publicly.
- **Booking + Stripe payment** — booking modal with live price calculation,
  Stripe Checkout redirect, and an idempotent payment-success verification
  page. If Stripe is not configured, the booking is still saved as pending.
- **Favorites** — customers save equipment from the details page and manage
  it in their dashboard.
- **Dashboards** — customer rentals/favorites, owner equipment management
  (add/edit/delete, imgbb image upload) and rentals, admin user role
  management, equipment moderation and platform rentals.
- **Analytics** — Recharts monthly earnings (owner) and bookings/revenue
  (admin) charts with stat cards.
- **Home page** — Framer Motion animated hero with live stats, featured
  equipment (limit 6), categories, why-choose-us, how-it-works, reviews,
  recently added equipment and trusted owners.
- **Design** — charcoal/slate + amber industrial theme with hazard-stripe
  accents, Barlow / Barlow Condensed typography, BDT (৳) pricing, dark/light
  toggle persisted in localStorage, fully responsive, equal-height cards.
- Loading, error and 404 pages; toast notifications throughout.

## Tech Stack

- **Next.js 16** (App Router, Server Actions) + **React 19** + **TypeScript**
- **Tailwind CSS 4** + **DaisyUI 5** (custom `rentforge` / `rentforge-dark` themes)
- **BetterAuth** (MongoDB adapter + JWT/JWKS plugin) for authentication
- **MongoDB** (native driver) for auth data
- **Framer Motion** for animations, **Recharts** for analytics charts
- **React Icons**, **React Toastify**, **next-themes**
- Express + MongoDB API (separate `rentforge-server` repo), Stripe Checkout,
  imgbb image uploads

### NPM packages

`next`, `react`, `react-dom`, `better-auth`, `mongodb`, `framer-motion`,
`react-icons`, `react-toastify`, `recharts`, `next-themes`, `server-only`;
dev: `tailwindcss`, `@tailwindcss/turbopack`, `daisyui`, `typescript`,
`eslint`, `eslint-config-next`, `@types/node`, `@types/react`,
`@types/react-dom`.

## Getting Started

```bash
npm install
cp .env.example .env.local   # fill in the values below
npm run dev                  # http://localhost:3000
```

The Express API (`rentforge-server`) must be running (default
`http://localhost:5000`) for catalogue/booking data; pages degrade gracefully
with empty states if it is unreachable.

### Environment variables

| Variable | Purpose |
| --- | --- |
| `MONGODB_URI` | MongoDB connection string (BetterAuth users/sessions) |
| `BETTER_AUTH_SECRET` | Secret used to sign auth tokens |
| `BETTER_AUTH_URL` | Public URL of this client (JWT issuer/audience) |
| `API_URL` | Express API base URL (server-only) |
| `GOOGLE_CLIENT_ID` / `GOOGLE_CLIENT_SECRET` | Google OAuth (optional) |
| `NEXT_PUBLIC_GOOGLE_ENABLED` | Set to `true` to show the Google button |
| `NEXT_PUBLIC_IMGBB_API_KEY` | imgbb uploads for equipment photos (optional) |

## Demo Accounts

| Role     | Email                    | Password       |
| -------- | ------------------------ | -------------- |
| Admin    | `admin@rentforge.demo`    | `Admin@123`    |
| Owner    | `owner@rentforge.demo`    | `Owner@123`    |
| Customer | `customer@rentforge.demo` | `Customer@123` |

## Stripe Test Payment

Use the Stripe test card at checkout:

- Card: `4242 4242 4242 4242`
- Expiry: any future date · CVC: any 3 digits · ZIP: any value

## Screenshots

See the live site above — home page, equipment catalogue, booking flow and
the three role dashboards are all available with the demo accounts.

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Production build |
| `npm start` | Start the production server |
| `npm run lint` | Run ESLint |
