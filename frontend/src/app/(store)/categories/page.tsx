import Link from "next/link";
import type { Metadata } from "next";
import Container from "@/components/ui/Container";
import { getProductFilterFacets } from "@/backend/services/product.service";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Categories",
};

export default async function CategoriesPage() {
  const facets = await getProductFilterFacets().catch(() => ({
    categories: [],
    brands: [],
  }));

  return (
    <Container className="py-12">
      <div className="mb-10">
        <p className="text-xs font-semibold uppercase tracking-widest text-[var(--primary)]">
          Collections
        </p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight">Shop by Category</h1>
        <p className="mt-1 text-sm text-[var(--muted)]">
          Explore all categories and subcategories in our catalog.
        </p>
      </div>

      {facets.categories.length === 0 ? (
        <div className="rounded-xl border border-[var(--border)] bg-white p-10 text-center text-sm text-[var(--muted)]">
          No categories found yet. Run the seed script or add products from the admin panel.
        </div>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {facets.categories.map((cat) => (
            <div
              key={cat.name}
              className="rounded-xl border border-[var(--border)] bg-white p-6"
            >
              <Link
                href={`/categories/${cat.name}`}
                className="text-lg font-bold capitalize hover:text-[var(--primary)]"
              >
                {cat.name}
              </Link>
              <ul className="mt-4 space-y-2 border-t border-[var(--border)] pt-4">
                {cat.subCategories.map((sub) => (
                  <li key={sub}>
                    <Link
                      href={`/categories/${cat.name}/${sub}`}
                      className="text-sm capitalize text-[var(--muted)] hover:text-[var(--primary)]"
                    >
                      {sub} â†’
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      )}
    </Container>
  );
}
