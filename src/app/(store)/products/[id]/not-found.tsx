import Link from "next/link";

export default function ProductNotFound() {
  return (
    <div className="rounded-xl border border-[var(--border)] bg-white p-12 text-center">
      <h1 className="text-2xl font-bold">Product Not Found</h1>
      <p className="mt-2 text-sm text-[var(--muted)]">
        The product you are looking for does not exist or is no longer available.
      </p>
      <Link
        href="/products"
        className="mt-6 inline-flex rounded-lg bg-[var(--primary)] px-5 py-2.5 text-sm font-medium text-white hover:bg-[var(--primary-hover)]"
      >
        Browse All Products
      </Link>
    </div>
  );
}
