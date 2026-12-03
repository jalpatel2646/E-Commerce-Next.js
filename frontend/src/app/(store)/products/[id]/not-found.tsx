import type { Metadata } from "next";
import Container from "@/components/ui/Container";

export const metadata: Metadata = {
  title: "Contact Us",
};

export default function ContactPage() {
  return (
    <Container className="py-14">
      <div className="mx-auto max-w-2xl space-y-6">
        <p className="text-xs font-semibold uppercase tracking-widest text-[var(--primary)]">
          Get in Touch
        </p>
        <h1 className="text-3xl font-bold tracking-tight">Contact Us</h1>
        <p className="text-sm leading-7 text-[var(--muted)]">
          Have a question about your order, delivery, or returns? Reach out to our
          support team using the details below.
        </p>
        <div className="space-y-4 rounded-xl border border-[var(--border)] bg-white p-6 text-sm">
          <div>
            <p className="font-semibold">Customer Support Email</p>
            <p className="text-[var(--muted)]">support@ecommercestore.test</p>
          </div>
          <div>
            <p className="font-semibold">Support Hours</p>
            <p className="text-[var(--muted)]">Monday â€“ Saturday, 9:00 AM â€“ 6:00 PM IST</p>
          </div>
          <div>
            <p className="font-semibold">Warehouse & Returns Desk</p>
            <p className="text-[var(--muted)]">42 Commerce Avenue, Bengaluru 560001</p>
          </div>
        </div>
      </div>
    </Container>
  );
}
