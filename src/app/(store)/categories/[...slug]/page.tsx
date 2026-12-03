import Link from "next/link";
import type { Metadata } from "next";
import Container from "@/components/ui/Container";
import ProductCard from "@/components/store/ProductCard";
import Pagination from "@/components/store/Pagination";
import { getProducts } from "@/lib/services/product.service";

export const revalidate = 60;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string[] }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const label = slug.map((s) => s.charAt(0).toUpperCase() + s.slice(1)).join(" / ");
  return { title: label };
}

export default async function CategorySlugPage({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string[] }>;
  searchParams: Promise<{ page?: string; sort?: string }>;
}) {
  const [{ slug }, query] = await Promise.all([params, searchParams]);
  const category = decodeURIComponent(slug[0] || "");
  const subCategory = slug[1] ? decodeURIComponent(slug[1]) : undefined;
  const page = Number(query.page) || 1;

  const data = await getProducts({
    category,
    subCategory,
    sort: query.sort,
    page,
    limit: 12,
  });

  return (
    <Container className="py-12">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs text-[var(--muted)]">
            <Link href="/categories" className="hover:underline">
              Categories
            </Link>
            <span>/</span>
            <Link href={`/categories/${category}`} className="capitalize hover:underline">
              {category}
            </Link>
            {subCategory && (
              <>
                <span>/</span>
                <span className="capitalize text-[var(--foreground)]">{subCategory}</span>
              </>
            )}
          </div>

          <h1 className="mt-2 text-3xl font-bold capitalize tracking-tight">
            {subCategory ? `${category} — ${subCategory}` : category}
          </h1>
          <p className="mt-1 text-sm text-[var(--muted)]">
            {data.total} {data.total === 1 ? "product" : "products"} found
          </p>
        </div>

        <Link
          href={`/products?category=${encodeURIComponent(category)}${
            subCategory ? `&subCategory=${encodeURIComponent(subCategory)}` : ""
          }`}
          className="text-sm font-medium text-[var(--primary)] hover:underline"
        >
          Open with full filters →
        </Link>
      </div>

      {data.products.length === 0 ? (
        <div className="rounded-xl border border-[var(--border)] bg-white p-12 text-center">
          <p className="font-medium">No products found in this category yet.</p>
          <Link
            href="/products"
            className="mt-4 inline-flex rounded-lg bg-[var(--primary)] px-4 py-2 text-sm font-medium text-white"
          >
            Browse All Products
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {data.products.map((product) => (
            <ProductCard key={product._id} product={product} />
          ))}
        </div>
      )}

      <Pagination
        page={data.page}
        totalPages={data.totalPages}
        basePath={`/categories/${slug.join("/")}`}
        searchParams={query}
      />
    </Container>
  );
}
