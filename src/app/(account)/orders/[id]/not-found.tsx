import Link from "next/link";

export default function OrderNotFound() {
  return (
    <div className="rounded-xl border border-[var(--border)] bg-white p-12 text-center">
      <h1 className="text-2xl font-bold">Order Not Found</h1>
      <p className="mt-2 text-sm text-[var(--muted)]">
        We couldn&apos;t find this order or you don&apos;t have permission to view it.
      </p>
      <Link
        href="/orders"
        className="mt-6 inline-flex rounded-lg bg-[var(--primary)] px-5 py-2.5 text-sm font-medium text-white hover:bg-[var(--primary-hover)]"
      >
        Back to My Orders
      </Link>
    </div>
  );
}
