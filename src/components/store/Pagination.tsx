import Link from "next/link";

export default function Pagination({
  page,
  totalPages,
  basePath = "/products",
  searchParams = {},
}: {
  page: number;
  totalPages: number;
  basePath?: string;
  searchParams?: Record<string, string | undefined>;
}) {
  if (totalPages <= 1) return null;

  function buildHref(targetPage: number) {
    const params = new URLSearchParams();
    for (const [k, v] of Object.entries(searchParams)) {
      if (v && k !== "page") params.set(k, v);
    }
    params.set("page", String(targetPage));
    return `${basePath}?${params.toString()}`;
  }

  return (
    <nav
      aria-label="Pagination"
      className="mt-10 flex flex-wrap items-center justify-center gap-2"
    >
      {page > 1 && (
        <Link
          href={buildHref(page - 1)}
          className="rounded-lg border border-[var(--border)] bg-white px-3.5 py-2 text-sm font-medium hover:bg-gray-50"
        >
          Previous
        </Link>
      )}

      {Array.from({ length: totalPages }, (_, idx) => idx + 1).map((p) => (
        <Link
          key={p}
          href={buildHref(p)}
          aria-current={p === page ? "page" : undefined}
          className={`rounded-lg px-3.5 py-2 text-sm font-medium transition ${
            p === page
              ? "bg-[var(--primary)] text-white"
              : "border border-[var(--border)] bg-white hover:bg-gray-50"
          }`}
        >
          {p}
        </Link>
      ))}

      {page < totalPages && (
        <Link
          href={buildHref(page + 1)}
          className="rounded-lg border border-[var(--border)] bg-white px-3.5 py-2 text-sm font-medium hover:bg-gray-50"
        >
          Next
        </Link>
      )}
    </nav>
  );
}
