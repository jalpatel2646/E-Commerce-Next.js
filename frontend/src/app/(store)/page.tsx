import Link from "next/link";
import {
  Shirt,
  Layers,
  Feather,
  Scissors,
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
    name: "Outerwear",
    slug: "outerwear",
    description: "Cashmere coats & structured blazers",
    Icon: Layers,
  },
  {
    name: "Knitwear",
    slug: "knitwear",
    description: "Scottish cashmere & fine merino",
    Icon: Feather,
  },
  {
    name: "Shirting",
    slug: "shirting",
    description: "Como silk & Irish linen",
    Icon: Shirt,
  },
  {
    name: "Tailoring",
    slug: "tailoring",
    description: "Bespoke trousers & evening silhouettes",
    Icon: Scissors,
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
                Autumn — Winter Sartorial Edit
              </p>

              <h1 className="mt-4 text-4xl font-semibold leading-[1.08] tracking-tight sm:text-5xl lg:text-[52px]">
                Tailored garments of quiet permanence.
              </h1>

              <p className="mt-5 max-w-prose text-base leading-7 text-[var(--muted)]">
                Bespoke outerwear, Scottish cashmere knitwear, and Como silk
                shirting crafted in limited runs for enduring wardrobe elegance.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  href="/products"
                  className="inline-flex items-center justify-center rounded-md bg-[var(--primary)] px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[var(--primary-hover)]"
                >
                  Shop Collection →
                </Link>

                <Link
                  href="/categories"
                  className="inline-flex items-center justify-center rounded-md border border-[var(--border)] bg-white px-6 py-2.5 text-sm font-semibold text-[var(--foreground)] transition-colors hover:bg-[var(--secondary)]"
                >
                  Browse Departments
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
                    alt="The Meridian House luxury tailoring and garments"
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>

              <div className="mt-4 rounded-lg border border-[var(--border)] bg-white p-4 lg:absolute lg:bottom-6 lg:left-6 lg:mt-0 lg:max-w-xs">
                <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--primary)]">
                  Atelier Study No. 04
                </p>
                <p className="mt-1 font-editorial text-lg font-semibold text-[var(--foreground)]">
                  The Cashmere &amp; Mulberry Silk Edit
                </p>
                <p className="mt-0.5 tabular-nums text-xs text-[var(--muted)]">
                  Pieces from ₹12,900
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
                Wardrobe Departments
              </p>
              <h2 className="mt-1 text-3xl font-semibold tracking-tight sm:text-4xl">
                Shop by Category
              </h2>
            </div>

            <Link
              href="/categories"
              className="hidden text-sm font-semibold text-[var(--primary)] hover:underline sm:block"
            >
              View all departments →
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
                  Signature Tailoring
                </p>
                <h2 className="mt-1 text-3xl font-semibold tracking-tight sm:text-4xl">
                  Featured Garments
                </h2>
              </div>
              <Link
                href="/products?sort=rating"
                className="text-sm font-semibold text-[var(--primary)] hover:underline"
              >
                View All →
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
                  Latest Releases
                </p>
                <h2 className="mt-1 text-3xl font-semibold tracking-tight sm:text-4xl">
                  New Arrivals
                </h2>
              </div>
              <Link
                href="/products?sort=newest"
                className="text-sm font-semibold text-[var(--primary)] hover:underline"
              >
                Shop Newest →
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
              Our House Standard
            </p>

            <h2 className="mt-4 text-3xl font-semibold leading-tight sm:text-4xl lg:text-5xl">
              Cut from noble natural fibers, tailored to age with grace rather
              than expire with the season.
            </h2>

            <p className="mt-5 max-w-xl text-sm leading-7 text-[#d0c8bc]">
              Every garment in our house archive is constructed from traceable
              cashmere, mulberry silk, and virgin wool with hand-finished seams.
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
                  Complimentary Garment Courier
                </h3>
                <p className="mt-1 text-xs text-[var(--muted)]">
                  Insured delivery in breathable garment bags on orders above ₹999.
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
                  Pay conveniently upon doorstep arrival with full order tracking.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4 rounded-lg border border-[var(--border)] bg-white p-5">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-[var(--border)] bg-[var(--secondary)] text-[var(--primary)]">
                <RotateCcw size={18} strokeWidth={1.5} />
              </div>
              <div>
                <h3 className="text-sm font-semibold text-[var(--foreground)]">
                  7-Day Atelier Returns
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
