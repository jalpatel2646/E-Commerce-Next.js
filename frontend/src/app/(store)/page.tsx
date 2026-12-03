import Link from "next/link";
import {
  Shirt,
  Headphones,
  Watch,
  Lamp,
  Truck,
  ShieldCheck,
  RotateCcw,
  ChevronRight,
} from "lucide-react";
import Container from "@/components/ui/Container";
import ProductCard from "@/components/store/ProductCard";
import { getFeaturedProducts, getNewArrivals } from "@/backend/services/product.service";

export const revalidate = 60;

const categories = [
  {
    name: "Fashion",
    slug: "fashion",
    description: "Tailored garments for daily wear",
    Icon: Shirt,
  },
  {
    name: "Electronics",
    slug: "electronics",
    description: "Precision audio and mobile tools",
    Icon: Headphones,
  },
  {
    name: "Accessories",
    slug: "accessories",
    description: "Timepieces and leather goods",
    Icon: Watch,
  },
  {
    name: "Lifestyle",
    slug: "lifestyle",
    description: "Objects for a calm living space",
    Icon: Lamp,
  },
];

export default async function HomePage() {
  const [featured, newArrivals] = await Promise.all([
    getFeaturedProducts(4).catch(() => []),
    getNewArrivals(4).catch(() => []),
  ]);

  return (
    <div>
      {/* Hero Section */}
      <section className="border-b border-[var(--border)] bg-[var(--background)]">
        <Container className="py-12 sm:py-16 lg:py-20">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--primary)]">
                Autumn â€” Winter Edition
              </p>

              <h1 className="mt-4 text-4xl font-semibold leading-[1.08] tracking-tight sm:text-5xl lg:text-[52px]">
                Objects of quiet permanence for daily ritual.
              </h1>

              <p className="mt-5 max-w-prose text-base leading-7 text-[var(--muted)]">
                Curated garments, acoustic instruments, and home objects selected
                for enduring craft, honest materials, and quiet utility.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  href="/products"
                  className="inline-flex items-center justify-center rounded-md bg-[var(--primary)] px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[var(--primary-hover)]"
                >
                  Shop Collection â†’
                </Link>

                <Link
                  href="/categories"
                  className="inline-flex items-center justify-center rounded-md border border-[var(--border)] bg-white px-6 py-2.5 text-sm font-semibold text-[var(--foreground)] transition-colors hover:bg-[var(--secondary)]"
                >
                  Browse Categories
                </Link>
              </div>
            </div>

            {/* Hero Image Frame */}
            <div className="relative lg:col-span-7">
              <div className="rounded-lg border border-[var(--border)] bg-white p-2">
                <div className="aspect-[4/3] overflow-hidden rounded-md bg-[var(--secondary)]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="https://images.unsplash.com/photo-1441986300917-64674bd600d8"
                    alt="Atelier Vesper curated garments and essentials"
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>

              <div className="mt-4 rounded-lg border border-[var(--border)] bg-white p-4 lg:absolute lg:bottom-6 lg:left-6 lg:mt-0 lg:max-w-xs">
                <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--primary)]">
                  Curated Study No. 04
                </p>
                <p className="mt-1 font-editorial text-lg font-semibold text-[var(--foreground)]">
                  The Heritage Linen &amp; Leather Edit
                </p>
                <p className="mt-0.5 tabular-nums text-xs text-[var(--muted)]">
                  Starting from â‚¹1,799
                </p>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Browse by Category */}
      <section className="border-b border-[var(--border)] bg-[var(--secondary)] py-12 lg:py-16">
        <Container>
          <div className="mb-8 flex items-end justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--primary)]">
                Departments
              </p>
              <h2 className="mt-1 text-3xl font-semibold tracking-tight sm:text-4xl">
                Browse by Category
              </h2>
            </div>

            <Link
              href="/categories"
              className="hidden text-sm font-semibold text-[var(--primary)] hover:underline sm:block"
            >
              View all departments â†’
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {categories.map(({ name, slug, description, Icon }) => (
              <Link
                href={`/categories/${slug}`}
                key={name}
                className="group flex items-center justify-between gap-4 rounded-lg border border-[var(--border)] bg-white p-5 transition-colors hover:border-[var(--border-strong)]"
              >
                <div className="flex items-center gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-md border border-[var(--border)] bg-[var(--secondary)] text-[var(--foreground)] transition-colors group-hover:border-[var(--primary)] group-hover:text-[var(--primary)]">
                    <Icon size={20} strokeWidth={1.5} />
                  </div>
                  <div>
                    <h3 className="font-editorial text-xl font-semibold text-[var(--foreground)]">
                      {name}
                    </h3>
                    <p className="text-xs text-[var(--muted)]">{description}</p>
                  </div>
                </div>
                <ChevronRight
                  size={16}
                  strokeWidth={1.5}
                  className="shrink-0 text-[var(--muted)] transition-colors group-hover:text-[var(--primary)]"
                />
              </Link>
            ))}
          </div>
        </Container>
      </section>

      {/* Featured Products */}
      {featured.length > 0 && (
        <section className="border-b border-[var(--border)] bg-[var(--background)] py-12 lg:py-16">
          <Container>
            <div className="mb-8 flex items-end justify-between gap-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--primary)]">
                  Signature Selection
                </p>
                <h2 className="mt-1 text-3xl font-semibold tracking-tight sm:text-4xl">
                  Featured Products
                </h2>
              </div>
              <Link
                href="/products?sort=rating"
                className="text-sm font-semibold text-[var(--primary)] hover:underline"
              >
                View All â†’
              </Link>
            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {featured.map((product) => (
                <ProductCard key={product._id} product={product} />
              ))}
            </div>
          </Container>
        </section>
      )}

      {/* New Arrivals */}
      {newArrivals.length > 0 && (
        <section className="border-b border-[var(--border)] bg-[var(--background)] py-12 lg:py-16">
          <Container>
            <div className="mb-8 flex items-end justify-between gap-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--primary)]">
                  Latest Additions
                </p>
                <h2 className="mt-1 text-3xl font-semibold tracking-tight sm:text-4xl">
                  New Arrivals
                </h2>
              </div>
              <Link
                href="/products?sort=newest"
                className="text-sm font-semibold text-[var(--primary)] hover:underline"
              >
                Shop Newest â†’
              </Link>
            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {newArrivals.map((product) => (
                <ProductCard key={product._id} product={product} />
              ))}
            </div>
          </Container>
        </section>
      )}

      {/* Philosophy Banner */}
      <section className="bg-[#1c1917] py-16 text-[#faf8f5] lg:py-20">
        <Container>
          <div className="mx-auto flex max-w-4xl flex-col items-center text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#d0c8bc]">
              Our Philosophy
            </p>

            <h2 className="mt-4 text-3xl font-semibold leading-tight sm:text-4xl lg:text-5xl">
              Crafted in small batches, designed to age with grace rather than
              expire with the season.
            </h2>

            <p className="mt-5 max-w-xl text-sm leading-7 text-[#d0c8bc]">
              Every object in our archive is chosen for material longevity,
              balanced proportion, and straightforward value.
            </p>

            <div className="mt-8">
              <Link
                href="/about"
                className="inline-flex items-center justify-center rounded-md border border-[#d0c8bc]/50 px-6 py-2.5 text-sm font-semibold text-[#faf8f5] transition-colors hover:bg-white/10"
              >
                Read Our Craft Ledger
              </Link>
            </div>
          </div>
        </Container>
      </section>

      {/* Assurance Strip */}
      <section className="border-b border-[var(--border)] bg-[var(--secondary)] py-10">
        <Container>
          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            <div className="flex items-start gap-4 rounded-lg border border-[var(--border)] bg-white p-5">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-[var(--border)] bg-[var(--secondary)] text-[var(--primary)]">
                <Truck size={18} strokeWidth={1.5} />
              </div>
              <div>
                <h3 className="text-sm font-semibold text-[var(--foreground)]">
                  Complimentary Shipping
                </h3>
                <p className="mt-1 text-xs text-[var(--muted)]">
                  Free delivery on all orders above â‚¹999 across India.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4 rounded-lg border border-[var(--border)] bg-white p-5">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-[var(--border)] bg-[var(--secondary)] text-[var(--primary)]">
                <ShieldCheck size={18} strokeWidth={1.5} />
              </div>
              <div>
                <h3 className="text-sm font-semibold text-[var(--foreground)]">
                  Cash on Delivery
                </h3>
                <p className="mt-1 text-xs text-[var(--muted)]">
                  Pay conveniently upon doorstep arrival with order tracking.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4 rounded-lg border border-[var(--border)] bg-white p-5">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-[var(--border)] bg-[var(--secondary)] text-[var(--primary)]">
                <RotateCcw size={18} strokeWidth={1.5} />
              </div>
              <div>
                <h3 className="text-sm font-semibold text-[var(--foreground)]">
                  7-Day Easy Returns
                </h3>
                <p className="mt-1 text-xs text-[var(--muted)]">
                  Request a return directly from your account within 7 days.
                </p>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
