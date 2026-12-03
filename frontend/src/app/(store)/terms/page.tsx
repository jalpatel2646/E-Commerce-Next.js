import type { Metadata } from "next";
import Container from "@/components/ui/Container";

export const metadata: Metadata = {
  title: "Terms & Conditions",
};

export default function TermsPage() {
  return (
    <Container className="py-14">
      <div className="mx-auto max-w-3xl space-y-6">
        <h1 className="text-3xl font-bold tracking-tight">Terms & Conditions</h1>
        <section className="space-y-2 text-sm leading-7 text-[var(--muted)]">
          <h2 className="text-base font-semibold text-[var(--foreground)]">
            1. Orders & Cash on Delivery
          </h2>
          <p>
            All orders placed on Ecommerce Store are processed with Cash on Delivery
            (COD). Order totals, including applicable shipping fees (free above â‚¹999,
            otherwise â‚¹49), are calculated on the server at checkout.
          </p>
        </section>
        <section className="space-y-2 text-sm leading-7 text-[var(--muted)]">
          <h2 className="text-base font-semibold text-[var(--foreground)]">
            2. Cancellations
          </h2>
          <p>
            You may cancel an order while its status is Pending or Confirmed. Once an
            order has been shipped, it can no longer be cancelled.
          </p>
        </section>
        <section className="space-y-2 text-sm leading-7 text-[var(--muted)]">
          <h2 className="text-base font-semibold text-[var(--foreground)]">
            3. Returns
          </h2>
          <p>
            Return requests may be submitted within 7 days of delivery from your Order
            Details page. Approved returns restore item stock and refund the order
            total.
          </p>
        </section>
      </div>
    </Container>
  );
}
