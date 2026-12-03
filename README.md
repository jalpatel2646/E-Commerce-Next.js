# The Meridian House — E-Commerce Store

A full-stack Next.js (App Router) e-commerce application with a public **Storefront**, authenticated **Customer Account** portal, and role-protected **Admin Panel**, backed by MongoDB & Mongoose, Auth.js (NextAuth), Zustand, React Hook Form, and Zod.

---

## Features

### Storefront & Customer Side
- **Catalog & Discovery**: Home page with featured products & new arrivals, `/products` with server-side pagination, search, sort, and sidebar filters (category, subcategory, brand, price range), plus nested category routes (`/categories/[...slug]`).
- **Product Details**: Variants, quantity selector, stock status, wishlist toggle, related products (`Suspense`), and verified-buyer reviews (`Suspense`).
- **Cart & Wishlist**: Guest cart persisted in `localStorage` via Zustand; wishlist persisted locally; seamless **cart merge & sync** into MongoDB upon login.
- **Checkout & Orders**: Cash on Delivery (COD) checkout validated with React Hook Form + Zod; server-side price & stock verification; order tracking (`/orders`, `/orders/[id]`) with status timeline, pre-shipping cancellation, and 7-day return requests.
- **Verified Reviews**: Only customers with a `DELIVERED` order for a product can create, edit, or delete their review, automatically recalculating product ratings.

### Admin Panel (`/admin`)
- **Dashboard**: Order status statistics (Total, Pending, In Progress, Delivered, Cancelled/Rejected, Return Requests), Revenue Ledger cards (Today, Yesterday, This Week, Last Week, All-Time Net), recent orders, and low-stock alerts.
- **Orders Management**: Opens on `PENDING` orders by default, status tabs, search, pagination, and controlled status transition buttons.
- **Products Management**: Full CRUD (`/admin/products`, `/new`, `/[id]/edit`) with React Hook Form + Zod, soft-delete archival when linked to existing orders, and on-demand `revalidatePath()` updates.

---

## Tech Stack

- **Framework**: Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS v4
- **Database**: MongoDB with Mongoose (`src/models/*`)
- **Authentication**: NextAuth (Credentials + Google OAuth) with JWT & role-based session callbacks
- **State Management**: Zustand (`persist` middleware)
- **Forms & Validation**: React Hook Form, `@hookform/resolvers`, Zod, Server Actions

---

## Setup & Seed Instructions

1. **Install dependencies**:
   ```bash
   cd frontend
   npm install
   ```

2. **Configure environment variables**:
   Copy `frontend/.env.example` to `frontend/.env.local` and fill in your values:
   - `MONGODB_URI` — MongoDB Atlas or local MongoDB connection string
   - `AUTH_SECRET` — Random secret string for NextAuth JWT signing
   - `NEXTAUTH_URL` — `http://localhost:3000` (or your deployed Vercel URL)
   - `AUTH_GOOGLE_ID` — Google OAuth Client ID (optional for Credentials login)
   - `AUTH_GOOGLE_SECRET` — Google OAuth Client Secret (optional for Credentials login)

3. **Seed the database** (imports products from `backend/data/product.json` and creates test accounts):
   ```bash
   cd frontend
   npm run seed
   ```

4. **Run the development server**:
   ```bash
   cd frontend
   npm run dev
   ```

5. **Deploy on Vercel**:
   - Import the repository in Vercel and set **Root Directory** to `frontend`.
   - Add the environment variables above in Vercel Project Settings.

### Seeded Test Accounts
- **Admin**: `admin@ecommerce.test` / `Admin@123`
- **Customer**: `user@ecommerce.test` / `User@123`

---

## Order Status Transition Table

Enforced on both the server (`src/lib/order-status.ts`) and UI:

| From               | To                 | Allowed Role         | Notes / Rules                     |
| ------------------ | ------------------ | -------------------- | --------------------------------- |
| `PENDING`          | `CONFIRMED`        | `ADMIN`              | Accepts the order                 |
| `PENDING`          | `REJECTED`         | `ADMIN`              | Requires reason; restores stock   |
| `PENDING`          | `CANCELLED`        | `USER` or `ADMIN`    | Requires reason; restores stock   |
| `CONFIRMED`        | `SHIPPED`          | `ADMIN`              | Handed to courier                 |
| `CONFIRMED`        | `REJECTED`         | `ADMIN`              | Requires reason; restores stock   |
| `CONFIRMED`        | `CANCELLED`        | `USER` or `ADMIN`    | Requires reason; restores stock   |
| `SHIPPED`          | `DELIVERED`        | `ADMIN`              | Sets `deliveredAt`, records `SALE`|
| `DELIVERED`        | `RETURN_REQUESTED` | `USER`               | Within 7 days of `deliveredAt`; requires reason |
| `RETURN_REQUESTED` | `RETURNED`         | `ADMIN`              | Restores stock; records `REFUND`  |
| `RETURN_REQUESTED` | `RETURN_REJECTED`  | `ADMIN`              | Requires reason                   |

Terminal statuses: `CANCELLED`, `REJECTED`, `RETURNED`, `RETURN_REJECTED`.

---

## Revenue Rules

Revenue is tracked in the `RevenueEntry` ledger collection:
- **`DELIVERED`** → creates a `SALE` entry with `+order.total`.
- **`RETURNED`** → creates a `REFUND` entry with `-order.total`.
- `PENDING`, `CONFIRMED`, `SHIPPED`, `CANCELLED`, and `REJECTED` orders do not count as revenue (Cash on Delivery).
- Dashboard cards aggregate `RevenueEntry` documents by `createdAt` for **Today**, **Yesterday**, **This Week** (Monday 00:00 → now), and **Last Week** (previous Monday–Sunday) via `src/lib/date-ranges.ts`.

---

## State Management Architecture

- **Why Zustand for Cart & Wishlist**: Cart and wishlist state need to persist in `localStorage` for guest shoppers across refreshes and be readable anywhere in the client UI (e.g., Navbar badge, ProductCard, ProductDetail, `/cart`, `/wishlist`) without prop-drilling or wrapping the tree in React Context state.
- **Why No Custom Context Provider Is Needed**: Zustand stores are module-level hooks (`useCartStore`, `useWishlistStore`), so components subscribe directly to only the slices they need. (`CartSyncProvider` only listens to NextAuth session transitions to sync the cart with MongoDB.)
- **Why Local UI State Stays Local**: Ephemeral UI state such as search bar toggles, mobile drawer open/close, selected variant before adding to cart, and form input errors stay in local component `useState` / React Hook Form.
- **Why Backend Data Is the Source of Truth**: Product catalog, prices, stock, and orders live in MongoDB. For logged-in users, `Cart` in MongoDB is the source of truth: on login, `localStorage` guest items are merged into MongoDB via `PUT /api/cart` (`action: "merge"`), and checkout always reads items, prices, and stock directly from MongoDB on the server. On logout, the local Zustand cart is cleared while the user's database cart remains preserved.
