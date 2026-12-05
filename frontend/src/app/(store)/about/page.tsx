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
          Our Craft Ledger
        </p>
        <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
          Luxury tailoring &amp; noble natural fibers.
        </h1>
        <p className="text-base leading-7 text-[var(--muted)]">
          The Meridian House is a luxury clothing atelier dedicated to quiet
          permanence—crafting bespoke coats, Scottish cashmere knitwear, Como
          silk shirting, and structured wool tailoring backed by transparent
          Cash on Delivery service and a 7-day return window.
        </p>
        <div className="grid gap-6 pt-4 sm:grid-cols-3">
          <div className="rounded-lg border border-[var(--border)] bg-white p-5">
            <h2 className="font-semibold">Noble Fibers</h2>
            <p className="mt-2 text-sm text-[var(--muted)]">
              Mongolian cashmere, Sea Island cotton, Como silk, and English barathea wool.
            </p>
          </div>
          <div className="rounded-lg border border-[var(--border)] bg-white p-5">
            <h2 className="font-semibold">Atelier Construction</h2>
            <p className="mt-2 text-sm text-[var(--muted)]">
              Single-needle seams, horn buttons, and hand-finished lapels.
            </p>
          </div>
          <div className="rounded-lg border border-[var(--border)] bg-white p-5">
            <h2 className="font-semibold">Private Client Care</h2>
            <p className="mt-2 text-sm text-[var(--muted)]">
              Insured garment delivery and 7-day effortless returns from your account.
            </p>
          </div>
        </div>
      </div>
    </Container>
  );
}
