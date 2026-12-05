import type { Metadata } from "next";
import Container from "@/components/ui/Container";
import { Reveal } from "@/components/motion/LusionMotion";

export const metadata: Metadata = {
  title: "About & Craft",
};

export default function AboutPage() {
  return (
    <Container className="py-14">
      <div className="mx-auto max-w-3xl space-y-6">
        <Reveal>
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--primary)]">
            Our Craft Ledger
          </p>
          <h1 className="mt-2 font-editorial text-3xl font-semibold tracking-tight sm:text-4xl">
            Contemporary tailoring &amp; breathable natural fabrics.
          </h1>
          <p className="mt-4 text-base leading-7 text-[var(--muted)]">
            The Meridian House curates refined menswear, womenswear, and everyday
            tailoring from leading Indian labels including Powerlook, The Bear House,
            Snitch, Blue Island, Bonkers Corner, SASSAFRAS, and Veirdo—backed by
            transparent Cash on Delivery service and a 7-day return window.
          </p>
        </Reveal>

        <div className="grid gap-6 pt-4 sm:grid-cols-3">
          <Reveal delay={0}>
            <div className="h-full rounded-lg border border-[var(--border)] bg-white p-5">
              <h2 className="font-editorial text-xl font-semibold">Natural Fabrics</h2>
              <p className="mt-2 text-sm text-[var(--muted)]">
                Pure linen, combed cotton, textured corduroy, and soft evening velvet.
              </p>
            </div>
          </Reveal>
          <Reveal delay={70}>
            <div className="h-full rounded-lg border border-[var(--border)] bg-white p-5">
              <h2 className="font-editorial text-xl font-semibold">Tailored Fits</h2>
              <p className="mt-2 text-sm text-[var(--muted)]">
                Relaxed silhouettes, slim-fit shirting, and structured trousers across every size.
              </p>
            </div>
          </Reveal>
          <Reveal delay={140}>
            <div className="h-full rounded-lg border border-[var(--border)] bg-white p-5">
              <h2 className="font-editorial text-xl font-semibold">Client Care</h2>
              <p className="mt-2 text-sm text-[var(--muted)]">
                Insured garment courier and 7-day effortless returns directly from your account.
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </Container>
  );
}
