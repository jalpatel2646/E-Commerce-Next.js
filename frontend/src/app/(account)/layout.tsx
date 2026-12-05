import Link from "next/link";
import { requireUser } from "@/backend/lib/auth-helpers";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Container from "@/components/ui/Container";

export default async function AccountLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const user = await requireUser("/orders");

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-[var(--background)] py-10">
        <Container>
          <div className="grid gap-8 lg:grid-cols-[240px_1fr]">
            <aside className="h-fit rounded-lg border border-[var(--border)] bg-white p-5">
              <div className="border-b border-[var(--border)] pb-4">
                <p className="text-xs uppercase tracking-wider text-[var(--muted)]">
                  Account
                </p>
                <p className="mt-1 truncate font-semibold">{user.name}</p>
                <p className="truncate text-xs text-[var(--muted)]">{user.email}</p>
              </div>

              <nav className="mt-4 flex flex-col gap-1.5 text-sm">
                <Link
                  href="/account"
                  className="rounded-lg px-3 py-2 font-medium hover:bg-gray-50 hover:text-[var(--primary)]"
                >
                  Profile
                </Link>
                <Link
                  href="/orders"
                  className="rounded-lg px-3 py-2 font-medium hover:bg-gray-50 hover:text-[var(--primary)]"
                >
                  My Orders
                </Link>
                <Link
                  href="/wishlist"
                  className="rounded-lg px-3 py-2 font-medium hover:bg-gray-50 hover:text-[var(--primary)]"
                >
                  Wishlist
                </Link>
                <Link
                  href="/checkout"
                  className="rounded-lg px-3 py-2 font-medium hover:bg-gray-50 hover:text-[var(--primary)]"
                >
                  Checkout
                </Link>
                <Link
                  href="/products"
                  className="mt-2 border-t border-[var(--border)] px-3 pt-3 text-xs font-medium text-[var(--muted)] hover:text-[var(--primary)]"
                >
                  ← Continue Shopping
                </Link>
              </nav>
            </aside>

            <div className="min-w-0">{children}</div>
          </div>
        </Container>
      </main>
      <Footer />
    </>
  );
}
