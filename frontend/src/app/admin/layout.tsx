import Link from "next/link";
import { Store } from "lucide-react";
import { requireAdmin } from "@/backend/lib/auth-helpers";
import { connectToDatabase } from "@/backend/lib/mongodb";
import { Order } from "@/backend/models/Order";
import AdminSidebarNav from "@/components/admin/AdminSidebarNav";

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { user, isAdmin } = await requireAdmin("/admin");

  if (!isAdmin) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-[var(--background)] px-4 text-center">
        <div className="max-w-md rounded-lg border border-[var(--border)] bg-white p-8">
          <h1 className="text-2xl font-semibold text-[var(--foreground)]">Access Denied</h1>
          <p className="mt-2 text-sm text-[var(--muted)]">
            Your account ({user.email}) does not have administrator privileges.
          </p>
          <Link
            href="/"
            className="mt-6 inline-flex rounded-md bg-[var(--primary)] px-5 py-2.5 text-sm font-medium text-white hover:bg-[var(--primary-hover)]"
          >
            Return to Storefront
          </Link>
        </div>
      </div>
    );
  }

  let pendingCount = 0;
  try {
    await connectToDatabase();
    pendingCount = await Order.countDocuments({ status: "PENDING" });
  } catch {
    pendingCount = 0;
  }

  return (
    <div className="flex min-h-screen bg-[#f6f5f2] text-[#1c1917]">
      {/* Dark Charcoal Admin Sidebar */}
      <aside className="hidden w-64 shrink-0 flex-col border-r border-[#d0c8bc]/20 bg-[#1c1917] text-[#faf8f5] md:flex">
        <div className="border-b border-[#d0c8bc]/15 px-6 py-5">
          <p className="font-editorial text-xl font-semibold text-[#faf8f5]">
            The Meridian House
          </p>
          <p className="mt-0.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#b8b0a4]">
            Admin Console
          </p>
        </div>

        <AdminSidebarNav pendingCount={pendingCount} />

        <div className="border-t border-[#d0c8bc]/15 p-4">
          <Link
            href="/"
            className="flex items-center justify-center gap-2 rounded-md border border-[#d0c8bc]/30 px-3 py-2 text-xs font-medium text-[#e6e1d8] transition-colors hover:bg-white/10 hover:text-white"
          >
            <Store size={15} strokeWidth={1.5} />
            ← Back to Storefront
          </Link>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="flex h-16 items-center justify-between gap-3 border-b border-[var(--border)] bg-white px-4 sm:px-6">
          <div className="flex items-center gap-3 md:hidden">
            <Link href="/admin" className="font-editorial text-base font-semibold">
              Admin
            </Link>
            <Link href="/admin/orders" className="text-xs font-medium text-[var(--muted)] hover:text-[var(--foreground)]">
              Orders
            </Link>
            <Link href="/admin/products" className="text-xs font-medium text-[var(--muted)] hover:text-[var(--foreground)]">
              Products
            </Link>
            <Link href="/admin/users" className="text-xs font-medium text-[var(--muted)] hover:text-[var(--foreground)]">
              Users
            </Link>
            <Link href="/admin/reviews" className="text-xs font-medium text-[var(--muted)] hover:text-[var(--foreground)]">
              Reviews
            </Link>
            <Link href="/" className="text-xs font-medium text-[var(--primary)]">
              Store
            </Link>
          </div>
          <p className="hidden text-xs font-medium uppercase tracking-[0.12em] text-[var(--muted)] md:block">
            The Meridian House &middot; Merchant Operations
          </p>
          <div className="flex items-center gap-3 text-xs">
            <span className="rounded-md bg-[#1c1917] px-2.5 py-1 text-[11px] font-semibold text-[#faf8f5]">
              ADMIN
            </span>
            <span className="hidden max-w-[180px] truncate text-[var(--muted)] sm:inline">
              {user.email}
            </span>
          </div>
        </header>

        <main className="mx-auto w-full max-w-7xl flex-1 p-4 sm:p-6 lg:p-8">
          {children}
        </main>
      </div>
    </div>
  );
}
