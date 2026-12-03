"use client";

import Link from "next/link";
import { Heart, Star } from "lucide-react";
import type { IProductDTO } from "@/types";
import { useWishlistStore } from "@/stores/wishlist.store";
import { cn } from "@/lib/utils";

export default function ProductCard({ product }: { product: IProductDTO }) {
  const { productIds, hasHydrated, toggleItem } = useWishlistStore();
  const wishlisted = hasHydrated && productIds.includes(product._id);
  const imageUrl = product.images[0] || "/images/logo.svg";

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-lg border border-[var(--border)] bg-white transition-colors hover:border-[var(--border-strong)]">
      <div className="relative aspect-[3/4] overflow-hidden border-b border-[var(--border)] bg-[var(--secondary)]">
        <Link href={`/products/${product._id}`} className="block h-full w-full">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={imageUrl}
            alt={product.name}
            className="h-full w-full object-cover transition-opacity duration-200 group-hover:opacity-95"
          />
        </Link>

        <button
          type="button"
          onClick={() => toggleItem(product._id)}
          aria-label={wishlisted ? "Remove from wishlist" : "Add to wishlist"}
          className={cn(
            "absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-md border border-[var(--border)] bg-white transition-colors",
            wishlisted
              ? "text-[var(--primary)]"
              : "text-[var(--muted)] hover:text-[var(--foreground)]"
          )}
        >
          <Heart size={16} strokeWidth={1.5} fill={wishlisted ? "currentColor" : "none"} />
        </button>

        {product.stock <= 0 && (
          <span className="absolute left-3 top-3 rounded-md bg-[#fdeceb] px-2.5 py-1 text-[11px] font-semibold text-[#690c12]">
            Out of Stock
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col p-4">
        <div className="flex items-center justify-between gap-2">
          <span className="text-[11px] font-medium uppercase tracking-[0.08em] text-[var(--muted)]">
            {product.brand}
          </span>
          <div className="flex items-center gap-1 text-xs">
            <Star size={12} strokeWidth={1.5} className="fill-[var(--primary)] text-[var(--primary)]" />
            <span className="tabular-nums font-medium text-[var(--foreground)]">
              {product.rating.toFixed(1)}
            </span>
          </div>
        </div>

        <Link
          href={`/products/${product._id}`}
          className="mt-1.5 line-clamp-1 font-editorial text-xl font-semibold text-[var(--foreground)] transition-colors hover:text-[var(--primary)]"
        >
          {product.name}
        </Link>

        <p className="mt-0.5 text-xs capitalize text-[var(--muted)]">
          {product.category} Â· {product.subCategory}
        </p>
      </div>

      <div className="flex items-center justify-between border-t border-[var(--border)] px-4 py-2.5">
        <span className="tabular-nums text-base font-semibold text-[var(--foreground)]">
          â‚¹{product.price.toLocaleString("en-IN")}
        </span>
        <Link
          href={`/products/${product._id}`}
          className="text-xs font-semibold text-[var(--primary)] hover:underline"
        >
          Inspect â†’
        </Link>
      </div>
    </article>
  );
}
