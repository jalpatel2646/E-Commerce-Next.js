import { Suspense } from "react";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Link from "next/link";
import { Star } from "lucide-react";
import {
  getProductById,
  getTopProductIdsForStaticParams,
} from "@/lib/services/product.service";
import BackButton from "@/components/store/BackButton";
import ProductDetailClient from "@/components/store/ProductDetailClient";
import ProductReviewsSection from "@/components/store/ProductReviewsSection";
import RelatedProductsSection from "@/components/store/RelatedProductsSection";

export const revalidate = 60;

export async function generateStaticParams() {
  const ids = await getTopProductIdsForStaticParams(16);
  return ids.map((id) => ({ id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const product = await getProductById(id);
  if (!product) return { title: "Product Not Found" };
  return {
    title: product.name,
    description: product.description,
  };
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const product = await getProductById(id);

  if (!product) {
    notFound();
  }

  return (
    <div>
      <div className="mb-6 flex items-center justify-between gap-4">
        <BackButton label="Back to products" />
        <div className="flex items-center gap-2 text-xs text-[var(--muted)]">
          <Link href={`/categories/${product.category}`} className="capitalize hover:underline">
            {product.category}
          </Link>
          <span>/</span>
          <Link
            href={`/categories/${product.category}/${product.subCategory}`}
            className="capitalize hover:underline"
          >
            {product.subCategory}
          </Link>
        </div>
      </div>

      <div className="grid gap-10 md:grid-cols-2">
        {/* Images */}
        <div className="space-y-3">
          <div className="aspect-square overflow-hidden rounded-2xl border border-[var(--border)] bg-[#f7f5f2]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={product.images[0] || "/images/logo.svg"}
              alt={product.name}
              className="h-full w-full object-cover"
            />
          </div>
          {product.images.length > 1 && (
            <div className="grid grid-cols-4 gap-3">
              {product.images.map((img, idx) => (
                <div
                  key={`${img}-${idx}`}
                  className="aspect-square overflow-hidden rounded-lg border border-[var(--border)] bg-[#f7f5f2]"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={img}
                    alt={`${product.name} view ${idx + 1}`}
                    className="h-full w-full object-cover"
                  />
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Product Info */}
        <div className="flex flex-col">
          <p className="text-xs font-semibold uppercase tracking-widest text-[var(--primary)]">
            {product.brand}
          </p>

          <h1 className="mt-2 text-3xl font-bold tracking-tight">{product.name}</h1>

          <div className="mt-3 flex items-center gap-3">
            <div className="flex items-center gap-1">
              <Star size={16} className="fill-amber-400 text-amber-400" />
              <span className="text-sm font-semibold">{product.rating.toFixed(1)}</span>
            </div>
            <span className="text-sm text-[var(--muted)]">
              ({product.numReviews} {product.numReviews === 1 ? "review" : "reviews"})
            </span>
            <span
              className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${
                product.stock > 0
                  ? "bg-green-50 text-green-700"
                  : "bg-red-50 text-red-700"
              }`}
            >
              {product.stock > 0 ? `In Stock (${product.stock})` : "Out of Stock"}
            </span>
          </div>

          <p className="mt-5 tabular-nums text-3xl font-semibold text-[var(--foreground)]">
            ₹{product.price.toLocaleString("en-IN")}
          </p>

          <p className="mt-4 text-sm leading-7 text-[var(--muted)]">
            {product.description}
          </p>

          <div className="mt-8">
            <ProductDetailClient product={product} />
          </div>
        </div>
      </div>

      {/* Reviews (streamed via Suspense) */}
      <Suspense
        fallback={
          <div className="mt-14 h-48 animate-pulse rounded-xl bg-gray-100" />
        }
      >
        <ProductReviewsSection
          productId={product._id}
          rating={product.rating}
          numReviews={product.numReviews}
        />
      </Suspense>

      {/* Related Products (streamed via Suspense) */}
      <Suspense
        fallback={
          <div className="mt-14 h-64 animate-pulse rounded-xl bg-gray-100" />
        }
      >
        <RelatedProductsSection
          productId={product._id}
          category={product.category}
        />
      </Suspense>
    </div>
  );
}
