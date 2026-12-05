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
import { Magnetic, ParallaxFrame, Reveal } from "@/components/motion/LusionMotion";
import { getFeaturedProducts, getNewArrivals } from "@/backend/services/product.service";

export const revalidate = 60;

const categories = [
  {
    name: "Shirting",
    slug: "shirting",
    description: "Pure linen, structured cotton & printed shirts",
    Icon: Shirt,
  },
  {
    name: "Womenswear",
    slug: "womenswear",
    description: "Velvet dresses, co-ords, kurtas & tops",
    Icon: Feather,
  },
  {
    name: "Outerwear",
    slug: "outerwear",
    description: "Harrington jackets, overshirts & bombers",
    Icon: Layers,
  },
  {
    name: "Tailoring",
    slug: "tailoring",
    description: "Corduroy trousers, linen pants & denim",
    Icon: Scissors,
  },
];

export default async function HomePage() {
  const [featured, newArrivals] = await Promise.all([
    getFeaturedProducts(4).catch(() => []),
    getNewArrivals(4).catch(() => []),
  ]);

  return (
    <div className="overflow-x-clip">
      {/* Hero Section */}
      <section className="border-b border-[var(--border)] bg-[var(--background)]">
        <Container className="py-12 sm:py-16 lg:py-20">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-5">
              <div className="lusion-hero-mask">
                <p
                  className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--primary)]"
                  style={{ animationDelay: "60ms" }}
                >
                  The Seasonal Sartorial Archive
                </p>
              </div>

              <div className="lusion-hero-mask mt-4">
                <h1
                  className="text-4xl font-semibold leading-[1.08] tracking-tight sm:text-5xl lg:text-[52px]"
                  style={{ animationDelay: "140ms" }}
                >
                  Tailored garments of quiet permanence.
                </h1>
              </div>

              <p
                className="lusion-hero-fade mt-5 max-w-prose text-base leading-7 text-[var(--muted)]"
                style={{ animationDelay: "260ms" }}
              >
                Breathable linen shirting, structured tailoring, evening velvet,
                and everyday streetwear—curated from India&apos;s finest contemporary
                clothing houses.
              </p>

              <div
                className="lusion-hero-fade mt-8 flex flex-wrap gap-3"
                style={{ animationDelay: "360ms" }}
              >
                <Magnetic>
                  <Link
                    href="/products"
                    data-cursor="explore"
                    className="inline-flex items-center justify-center rounded-md bg-[var(--primary)] px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[var(--primary-hover)]"
                  >
                    Shop Collection →
                  </Link>
                </Magnetic>

                <Magnetic strength={0.16}>
                  <Link
                    href="/categories"
                    className="inline-flex items-center justify-center rounded-md border border-[var(--border)] bg-white px-6 py-2.5 text-sm font-semibold text-[var(--foreground)] transition-colors hover:bg-[var(--secondary)]"
                  >
                    Browse Departments
                  </Link>
                </Magnetic>
              </div>
            </div>

            {/* Hero Image Frame */}
            <ParallaxFrame className="relative lg:col-span-7" speed={0.05}>
              <div className="rounded-lg border border-[var(--border)] bg-white p-2">
                <div className="aspect-[4/3] overflow-hidden rounded-md bg-[var(--secondary)]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="https://images.unsplash.com/photo-1441986300917-64674bd600d8"
                    alt="The Meridian House luxury tailoring and garments"
                    className="lusion-hero-image h-full w-full object-cover"
                  />
                </div>
              </div>

              <div
                className="lusion-hero-fade mt-4 rounded-lg border border-[var(--border)] bg-white p-4 shadow-sm lg:absolute lg:bottom-6 lg:left-6 lg:mt-0 lg:max-w-xs"
                style={{ animationDelay: "420ms" }}
              >
                <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--primary)]">
                  Atelier Study No. 04
                </p>
                <p className="mt-1 font-editorial text-lg font-semibold text-[var(--foreground)]">
                  The Linen, Corduroy &amp; Evening Edit
                </p>
                <p className="mt-0.5 tabular-nums text-xs text-[var(--muted)]">
                  Curated pieces from ₹449
                </p>
              </div>
            </ParallaxFrame>
          </div>
        </Container>
      </section>

      {/* Editorial Marquee Ribbon */}
      <div className="overflow-hidden border-b border-[var(--border)] bg-[#1c1917] py-3 text-[#faf8f5]">
        <div className="lusion-marquee-track text-[11px] font-medium uppercase tracking-[0.22em]">
          {[0, 1].map((dup) => (
            <div key={dup} className="flex shrink-0 items-center gap-8 pr-8">
              <span>The Meridian House</span>
              <span className="text-[var(--primary)]">◆</span>
              <span>Sartorial Archive</span>
              <span className="text-[var(--primary)]">◆</span>
              <span>Powerlook</span>
              <span className="text-[var(--primary)]">◆</span>
              <span>The Bear House</span>
              <span className="text-[var(--primary)]">◆</span>
              <span>Snitch</span>
              <span className="text-[var(--primary)]">◆</span>
              <span>Blue Island</span>
              <span className="text-[var(--primary)]">◆</span>
              <span>Bonkers Corner</span>
              <span className="text-[var(--primary)]">◆</span>
              <span>SASSAFRAS</span>
              <span className="text-[var(--primary)]">◆</span>
              <span>Veirdo</span>
              <span className="text-[var(--primary)]">◆</span>
            </div>
          ))}
        </div>
      </div>

      {/* Browse by Category */}
      <section className="border-b border-[var(--border)] bg-[var(--secondary)] py-12 lg:py-16">
        <Container>
          <Reveal>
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
          </Reveal>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {categories.map(({ name, slug, description, Icon }, idx) => (
              <Reveal key={name} delay={idx * 70}>
                <Link
                  href={`/categories/${slug}`}
                  data-cursor="explore"
                  className="group flex h-full items-center justify-between gap-4 rounded-lg border border-[var(--border)] bg-white p-5 transition-[border-color,transform,box-shadow] duration-500 ease-[cubic-bezier(0.19,1,0.22,1)] hover:-translate-y-1 hover:border-[var(--border-strong)] hover:shadow-[0_12px_28px_-14px_rgba(28,25,23,0.14)]"
                >
                  <div className="flex items-center gap-4">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-md border border-[var(--border)] bg-[var(--secondary)] text-[var(--foreground)] transition-colors duration-300 group-hover:border-[var(--primary)] group-hover:text-[var(--primary)]">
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
                    className="shrink-0 text-[var(--muted)] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:text-[var(--primary)]"
                  />
                </Link>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* Featured Products */}
      {featured.length > 0 && (
        <section className="border-b border-[var(--border)] bg-[var(--background)] py-12 lg:py-16">
          <Container>
            <Reveal>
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
            </Reveal>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {featured.map((product, idx) => (
                <Reveal key={product._id} delay={idx * 80} scale>
                  <ProductCard product={product} />
                </Reveal>
              ))}
            </div>
          </Container>
        </section>
      )}

      {/* New Arrivals */}
      {newArrivals.length > 0 && (
        <section className="border-b border-[var(--border)] bg-[var(--background)] py-12 lg:py-16">
          <Container>
            <Reveal>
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
            </Reveal>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {newArrivals.map((product, idx) => (
                <Reveal key={product._id} delay={idx * 80} scale>
                  <ProductCard product={product} />
                </Reveal>
              ))}
            </div>
          </Container>
        </section>
      )}

      {/* Philosophy Banner */}
      <section className="bg-[#1c1917] py-16 text-[#faf8f5] lg:py-20">
        <Container>
          <Reveal>
            <div className="mx-auto flex max-w-4xl flex-col items-center text-center">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#d0c8bc]">
                Our House Standard
              </p>

              <h2 className="mt-4 text-3xl font-semibold leading-tight sm:text-4xl lg:text-5xl">
                Cut from breathable natural cottons, crisp linens, and rich
                velvets—made to wear with ease across every season.
              </h2>

              <p className="mt-5 max-w-xl text-sm leading-7 text-[#d0c8bc]">
                Every garment in our house archive is inspected for weave,
                proportion, and lasting comfort across menswear, womenswear, and
                tailored essentials.
              </p>

              <div className="mt-8">
                <Magnetic>
                  <Link
                    href="/about"
                    data-cursor="explore"
                    className="inline-flex items-center justify-center rounded-md border border-[#d0c8bc]/50 px-6 py-2.5 text-sm font-semibold text-[#faf8f5] transition-colors hover:bg-white/10"
                  >
                    Read Our Craft Ledger
                  </Link>
                </Magnetic>
              </div>
            </div>
          </Reveal>
        </Container>
      </section>

      {/* Assurance Strip */}
      <section className="border-b border-[var(--border)] bg-[var(--secondary)] py-10">
        <Container>
          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            <Reveal delay={0}>
              <div className="flex h-full items-start gap-4 rounded-lg border border-[var(--border)] bg-white p-5 transition-transform duration-500 ease-[cubic-bezier(0.19,1,0.22,1)] hover:-translate-y-0.5">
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
            </Reveal>

            <Reveal delay={80}>
              <div className="flex h-full items-start gap-4 rounded-lg border border-[var(--border)] bg-white p-5 transition-transform duration-500 ease-[cubic-bezier(0.19,1,0.22,1)] hover:-translate-y-0.5">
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
            </Reveal>

            <Reveal delay={160}>
              <div className="flex h-full items-start gap-4 rounded-lg border border-[var(--border)] bg-white p-5 transition-transform duration-500 ease-[cubic-bezier(0.19,1,0.22,1)] hover:-translate-y-0.5">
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
            </Reveal>
          </div>
        </Container>
      </section>
    </div>
  );
}
