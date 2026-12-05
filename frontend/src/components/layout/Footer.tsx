import Link from "next/link";
import Image from "next/image";
import Container from "@/components/ui/Container";

export default function Footer() {
  return (
    <footer className="border-t border-[var(--border)] bg-[var(--background)]">
      <Container className="pb-8 pt-12">
        <div className="grid grid-cols-1 gap-10 border-b border-[var(--border)] pb-10 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div>
            <Link href="/" className="inline-flex items-center gap-2.5">
              <Image
                src="/images/logo.svg"
                alt="The Meridian House"
                width={28}
                height={28}
              />
              <span className="font-editorial text-xl font-semibold tracking-tight">
                The Meridian House
              </span>
            </Link>

            <p className="mt-4 max-w-xs text-sm leading-6 text-[var(--muted)]">
              Objects of quiet permanence for wardrobe, study, and living space—crafted
              with enduring materials and straightforward utility.
            </p>
          </div>

          {/* Collections */}
          <div>
            <h3 className="mb-4 text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--foreground)]">
              Collections
            </h3>

            <ul className="space-y-2.5 text-sm text-[var(--muted)]">
              <li>
                <Link href="/products" className="transition-colors hover:text-[var(--primary)]">
                  All Garments
                </Link>
              </li>
              <li>
                <Link href="/inspect" className="transition-colors hover:text-[var(--primary)]">
                  Inspect Room
                </Link>
              </li>
              <li>
                <Link href="/categories/outerwear" className="transition-colors hover:text-[var(--primary)]">
                  Outerwear
                </Link>
              </li>
              <li>
                <Link href="/categories/knitwear" className="transition-colors hover:text-[var(--primary)]">
                  Knitwear
                </Link>
              </li>
              <li>
                <Link href="/categories/shirting" className="transition-colors hover:text-[var(--primary)]">
                  Shirting
                </Link>
              </li>
              <li>
                <Link href="/categories/womenswear" className="transition-colors hover:text-[var(--primary)]">
                  Womenswear
                </Link>
              </li>
              <li>
                <Link href="/categories/tailoring" className="transition-colors hover:text-[var(--primary)]">
                  Tailoring
                </Link>
              </li>
            </ul>
          </div>

          {/* Client Service */}
          <div>
            <h3 className="mb-4 text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--foreground)]">
              Client Service
            </h3>

            <ul className="space-y-2.5 text-sm text-[var(--muted)]">
              <li>
                <Link href="/orders" className="transition-colors hover:text-[var(--primary)]">
                  My Orders
                </Link>
              </li>
              <li>
                <Link href="/wishlist" className="transition-colors hover:text-[var(--primary)]">
                  Wishlist
                </Link>
              </li>
              <li>
                <Link href="/about" className="transition-colors hover:text-[var(--primary)]">
                  About &amp; Craft
                </Link>
              </li>
              <li>
                <Link href="/terms" className="transition-colors hover:text-[var(--primary)]">
                  Terms &amp; Returns
                </Link>
              </li>
            </ul>
          </div>

          {/* Concierge */}
          <div>
            <h3 className="mb-4 text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--foreground)]">
              Concierge
            </h3>

            <ul className="space-y-2.5 text-sm text-[var(--muted)]">
              <li>themeridianhouse@gmail.com</li>
              <li>Mon – Sat, 9:00 AM – 6:00 PM IST</li>
              <li>
                <Link href="/contact" className="transition-colors hover:text-[var(--primary)]">
                  Contact Studio →
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-6 flex flex-col items-center justify-between gap-3 text-center text-xs text-[var(--muted)] sm:flex-row sm:text-left">
          <p>&copy; {new Date().getFullYear()} The Meridian House. All rights reserved.</p>
          <p>India</p>
        </div>
      </Container>
    </footer>
  );
}
