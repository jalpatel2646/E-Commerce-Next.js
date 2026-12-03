import type { Metadata } from "next";
import Container from "@/components/ui/Container";

export const metadata: Metadata = {
  title: "About Us",
};

export default function AboutPage() {
  return (
    <Container className="py-14">
      <div className="mx-auto max-w-3xl space-y-6">
        <p className="text-xs font-semibold uppercase tracking-widest text-[var(--primary)]">
          Our Story
        </p>
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
          Thoughtfully curated everyday essentials.
        </h1>
        <p className="text-base leading-7 text-[var(--muted)]">
          The Meridian House brings together modern fashion, reliable electronics,
          minimalist accessories, and warm lifestyle pieces—all backed by
          transparent pricing, Cash on Delivery convenience, and a 7-day easy
          return policy.
        </p>
        <div className="grid gap-6 pt-4 sm:grid-cols-3">
          <div className="rounded-xl border border-[var(--border)] bg-white p-5">
            <h2 className="font-semibold">Quality First</h2>
            <p className="mt-2 text-sm text-[var(--muted)]">
              Every product is vetted for durability and everyday utility.
            </p>
          </div>
          <div className="rounded-xl border border-[var(--border)] bg-white p-5">
            <h2 className="font-semibold">Fast Dispatch</h2>
            <p className="mt-2 text-sm text-[var(--muted)]">
              Orders are confirmed and dispatched promptly with clear status tracking.
            </p>
          </div>
          <div className="rounded-xl border border-[var(--border)] bg-white p-5">
            <h2 className="font-semibold">Customer Support</h2>
            <p className="mt-2 text-sm text-[var(--muted)]">
              Hassle-free cancellations before shipping and 7-day returns after delivery.
            </p>
          </div>
        </div>
      </div>
    </Container>
  );
}
