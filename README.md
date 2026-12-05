# The Meridian House — Full-Stack E-Commerce Store

A full-stack Next.js (App Router) e-commerce platform with a public **Storefront**, authenticated **Customer Account** portal, and role-protected **Admin Console**, built with MongoDB & Mongoose, Auth.js (NextAuth), Zustand, React Hook Form, and Zod.

---

## Implemented Features

### Storefront (`/`, `/products`, `/categories`, `/inspect`, `/cart`)
- **Editorial Home & Curated Catalog**: Featured pieces, new arrivals, and a 137-item catalog mixed across curated labels (`Veirdo`, `Powerlook`, `The Bear House`, `Snitch`, `Blue Island`, `Bonkers Corner`, `SASSAFRAS`) and categories (`shirting`, `outerwear`, `knitwear`, `tailoring`, `womenswear`, `accessories`).
- **Product Discovery & Filtering (`/products`)**: Server-side pagination with classic windowed controls, search, sorting (newest, price low-to-high, price high-to-low, rating), and sidebar filters for category, subcategory, brand, and price range.
- **Department & Subcategory Browsing (`/categories`, `/categories/[...slug]`)**: Dynamic ISR pages for browsing any department or nested subcategory (e.g., `/categories/shirting/shirts`, `/categories/accessories/chains`).
- **Atelier Inspection Room (`/inspect`)**: Interactive garment inspection studio with zoom loupe, multi-angle gallery switching, live stock indicators, and quick size/variant selection.
- **Product Details (`/products/[id]`)**: SSG (`generateStaticParams`) + ISR (`60s`), multi-image gallery, size/variant selector, quantity selector, out-of-stock guards, wishlist toggle, related products, and verified-buyer reviews.
- **Cart (`/cart`)**: Guest cart persisted in `localStorage` via Zustand (`persist`), live navbar item badge, quantity controls, item subtotals, shipping calculation, and automatic MongoDB cart merge upon login (`PUT /api/cart`).
- **Informational Pages**: `/about`, `/contact`, and `/terms`.

### Customer Account (`/account`, `/orders`, `/wishlist`, `/checkout`)
- **Authentication (`/login`, `/register`)**: Auth.js with Credentials (bcrypt-hashed passwords) and Google OAuth, JWT session callbacks carrying `id` and `role`, and layout-level route protection.
- **Client Profile (`/account`)**: Account overview displaying member details, role badge, order count, wishlist link, and verified review count.
- **Wishlist (`/wishlist`)**: Persistent saved-pieces gallery with quick add/remove toggles.
- **Cash on Delivery Checkout (`/checkout`)**: React Hook Form + Zod address validation; server-side `placeOrder` action reads the database cart, verifies active status and stock, computes totals on the server, creates a `PENDING` order, decrements product stock, clears carts, and redirects to `/orders/[id]/success`.
- **Order Tracking & Self-Service (`/orders`, `/orders/[id]`)**: Status filtering, detailed order view with `statusHistory` timeline, pre-shipping order cancellation (`PENDING` / `CONFIRMED`), and 7-day post-delivery return requests (`DELIVERED`).
- **Verified Buyer Reviews**: Only customers with a `DELIVERED` order for a product can create, edit, or delete their review (one review per user per product), automatically recalculating product `rating` and `numReviews`.

### Admin Console (`/admin`)
- **Dashboard (`/admin`)**: Server-side MongoDB aggregation (`countDocuments`, `$match`, `$group`) for order status counts (Total, Pending, In Progress, Delivered, Cancelled/Rejected, Return Requests), **Revenue Ledger** cards (**Today**, **Yesterday**, **This Week**, **Last Week**, **All-Time Net**), recent orders, and low-stock alerts.
- **Orders Management (`/admin/orders`, `/admin/orders/[id]`)**: Opens on `PENDING` orders by default, status tabs, search by order number or customer email, pagination, and controlled action buttons showing only valid next transitions.
- **Products Management (`/admin/products`, `/new`, `/[id]/edit`)**: Search, category filters, pagination, React Hook Form + Zod create/edit forms, soft-delete archival (`isActive: false`) to preserve order history, and on-demand `revalidatePath()` updates.
- **Users & Reviews (`/admin/users`, `/admin/reviews`)**: Customer directory with order counts and moderation controls for removing reviews with automatic rating recalculation.

### Backend Architecture & APIs
- **Route Handlers**: `/api/auth/[...nextauth]`, `/api/products`, `/api/products/[id]`, `/api/products/[id]/reviews`, `/api/cart`, `/api/orders`, `/api/orders/[id]`, and `/api/admin/stats`.
- **Shared Service & Action Layer**: Business logic in `backend/services/` (`product.service.ts`, `order.service.ts`, `cart.service.ts`, `review.service.ts`, `stats.service.ts`) and Server Actions in `backend/actions/` enforcing authentication, role checks, ownership, and Zod validation on every mutation.
- **Mongoose Models**: `User`, `Product`, `Cart`, `Order`, `Review`, and `RevenueEntry` in `backend/models/` with cached database connections (`backend/lib/mongodb.ts`).

---

## Tech Stack

- **Framework**: Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS v4
- **Database**: MongoDB with Mongoose (`backend/models/*`)
- **Authentication**: NextAuth (Credentials + Google OAuth) with JWT & role-based session callbacks
- **State Management**: Zustand (`persist` middleware)
- **Forms & Validation**: React Hook Form, `@hookform/resolvers`, Zod, Server Actions

---

## Screenshots

### Storefront Home
![Storefront Home](docs/screenshots/storefront-home.png)

### Storefront Catalog & Filters (`/products`)
![Storefront Catalog](docs/screenshots/storefront-products.png)

### Atelier Inspection Room (`/inspect`)
![Atelier Inspection Room](docs/screenshots/storefront-inspect.png)

### Admin Console Dashboard (`/admin`)
![Admin Dashboard](docs/screenshots/admin-dashboard.png)

---

## Test Accounts

- **Admin**: `admin@ecommerce.test` / `Admin@123`
- **Customer**: `user@ecommerce.test` / `User@123`

---

## Order Status Transition Table

Enforced on both the server (`backend/lib/order-status.ts`) and UI:

| From               | To                 | Allowed Role      | Notes / Rules                                   |
| ------------------ | ------------------ | ----------------- | ----------------------------------------------- |
| `PENDING`          | `CONFIRMED`        | `ADMIN`           | Accepts the order                               |
| `PENDING`          | `REJECTED`         | `ADMIN`           | Requires reason; restores stock                 |
| `PENDING`          | `CANCELLED`        | `USER` or `ADMIN` | Requires reason; restores stock                 |
| `CONFIRMED`        | `SHIPPED`          | `ADMIN`           | Handed to courier                               |
| `CONFIRMED`        | `REJECTED`         | `ADMIN`           | Requires reason; restores stock                 |
| `CONFIRMED`        | `CANCELLED`        | `USER` or `ADMIN` | Requires reason; restores stock                 |
| `SHIPPED`          | `DELIVERED`        | `ADMIN`           | Sets `deliveredAt`, records `SALE`              |
| `DELIVERED`        | `RETURN_REQUESTED` | `USER`            | Within 7 days of `deliveredAt`; requires reason |
| `RETURN_REQUESTED` | `RETURNED`         | `ADMIN`           | Restores stock; records `REFUND`                |
| `RETURN_REQUESTED` | `RETURN_REJECTED`  | `ADMIN`           | Requires reason                                 |

Terminal statuses: `CANCELLED`, `REJECTED`, `RETURNED`, `RETURN_REJECTED`.

---

## Revenue Rules

Revenue is tracked in the `RevenueEntry` ledger collection:
- **`DELIVERED`** → creates a `SALE` entry with `+order.total`.
- **`RETURNED`** → creates a `REFUND` entry with `-order.total`.
- `PENDING`, `CONFIRMED`, `SHIPPED`, `CANCELLED`, and `REJECTED` orders do not count as revenue (Cash on Delivery).
- Dashboard cards aggregate `RevenueEntry` documents by `createdAt` for **Today**, **Yesterday**, **This Week** (Monday 00:00 → now), and **Last Week** (previous Monday–Sunday) via `backend/lib/date-ranges.ts`.

---

## State Management Architecture

- **Why Zustand for Cart & Wishlist**: Cart and wishlist state need to persist in `localStorage` for guest shoppers across refreshes and be readable anywhere in the client UI (e.g., Navbar badge, `ProductCard`, `ProductDetailClient`, `/cart`, `/wishlist`) without prop-drilling or wrapping the tree in React Context state.
- **Why No Custom Context Provider Is Needed**: Zustand stores are module-level hooks (`useCartStore`, `useWishlistStore`), so components subscribe directly to only the slices they need. (`CartSyncProvider` only listens to NextAuth session transitions to sync the cart with MongoDB.)
- **Why Local UI State Stays Local**: Ephemeral UI state such as search bar toggles, mobile drawer open/close, selected variant before adding to cart, and form input errors stay in local component `useState` / React Hook Form.
- **Why Backend Data Is the Source of Truth**: Product catalog, prices, stock, and orders live in MongoDB. For logged-in users, `Cart` in MongoDB is the source of truth: on login, `localStorage` guest items are merged into MongoDB via `PUT /api/cart` (`action: "merge"`), and checkout always reads items, prices, and stock directly from MongoDB on the server. On logout, the local Zustand cart is cleared while the user's database cart remains preserved.
