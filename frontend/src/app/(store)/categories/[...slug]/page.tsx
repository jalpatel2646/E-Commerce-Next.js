"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useSession } from "next-auth/react";
import { Minus, Plus, Trash2, ShoppingBag } from "lucide-react";
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import { useCartStore } from "@/stores/cart.store";
import { calculateOrderTotals, FREE_SHIPPING_THRESHOLD } from "@/backend/lib/pricing";

export default function CartPage() {
  const router = useRouter();
  const { data: session } = useSession();
  const {
    items,
    hasHydrated,
    increaseQuantity,
    decreaseQuantity,
    removeItem,
    clearCart,
  } = useCartStore();

  function syncWithServer() {
    if (!session?.user) return;
    const latest = useCartStore.getState().items;
    fetch("/api/cart", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        items: latest.map((i) => ({
          productId: i.productId,
          variant: i.variant,
          quantity: i.quantity,
        })),
      }),
    }).catch(() => {});
  }

  function handleCheckout() {
    if (!session?.user) {
      router.push("/login?callbackUrl=/checkout");
      return;
    }
    router.push("/checkout");
  }

  if (!hasHydrated) {
    return (
      <Container className="py-12">
        <div className="h-64 animate-pulse rounded-xl bg-gray-100" />
      </Container>
    );
  }

  const { subtotal, shippingFee, total } = calculateOrderTotals(items);

  return (
    <Container className="py-12">
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Shopping Cart</h1>
          <p className="mt-1 text-sm text-[var(--muted)]">
            Review your items before proceeding to checkout.
          </p>
        </div>
        {items.length > 0 && (
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => {
              clearCart();
              syncWithServer();
            }}
          >
            Clear Cart
          </Button>
        )}
      </div>

      {items.length === 0 ? (
        <div className="rounded-2xl border border-[var(--border)] bg-white p-14 text-center">
          <ShoppingBag className="mx-auto text-[var(--muted)]" size={40} />
          <h2 className="mt-4 text-lg font-semibold">Your cart is empty</h2>
          <p className="mt-1 text-sm text-[var(--muted)]">
            Discover our latest products and add items to your cart.
          </p>
          <Link
            href="/products"
            className="mt-6 inline-flex rounded-lg bg-[var(--primary)] px-6 py-2.5 text-sm font-medium text-white hover:bg-[var(--primary-hover)]"
          >
            Browse Products
          </Link>
        </div>
      ) : (
        <div className="grid gap-8 lg:grid-cols-3">
          <div className="space-y-4 lg:col-span-2">
            {items.map((item) => (
              <div
                key={`${item.productId}-${item.variant}`}
                className="flex flex-col gap-4 rounded-xl border border-[var(--border)] bg-white p-4 sm:flex-row sm:items-center"
              >
                <Link
                  href={`/products/${item.productId}`}
                  className="h-24 w-24 shrink-0 overflow-hidden rounded-lg bg-[#f7f5f2]"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={item.image}
                    alt={item.name}
                    className="h-full w-full object-cover"
                  />
                </Link>

                <div className="flex-1">
                  <Link
                    href={`/products/${item.productId}`}
                    className="font-semibold hover:text-[var(--primary)]"
                  >
                    {item.name}
                  </Link>
                  <p className="mt-0.5 text-xs text-[var(--muted)]">
                    Variant: {item.variant}
                  </p>
                  <p className="mt-1 text-sm font-medium">
                    â‚¹{item.price.toLocaleString("en-IN")}
                  </p>
                </div>

                <div className="flex items-center justify-between gap-4 sm:justify-end">
                  <div className="inline-flex items-center rounded-lg border border-[var(--border)]">
                    <button
                      type="button"
                      disabled={item.quantity <= 1}
                      onClick={() => {
                        decreaseQuantity(item.productId, item.variant);
                        syncWithServer();
                      }}
                      aria-label="Decrease quantity"
                      className="px-2.5 py-1.5 disabled:opacity-40"
                    >
                      <Minus size={14} />
                    </button>
                    <span className="min-w-[32px] text-center text-sm font-semibold">
                      {item.quantity}
                    </span>
                    <button
                      type="button"
                      disabled={item.quantity >= item.stock}
                      onClick={() => {
                        increaseQuantity(item.productId, item.variant);
                        syncWithServer();
                      }}
                      aria-label="Increase quantity"
                      className="px-2.5 py-1.5 disabled:opacity-40"
                    >
                      <Plus size={14} />
                    </button>
                  </div>

                  <p className="min-w-[80px] text-right font-semibold">
                    â‚¹{(item.price * item.quantity).toLocaleString("en-IN")}
                  </p>

                  <button
                    type="button"
                    onClick={() => {
                      removeItem(item.productId, item.variant);
                      syncWithServer();
                    }}
                    aria-label={`Remove ${item.name}`}
                    className="text-gray-400 transition hover:text-red-600"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Summary */}
          <div className="h-fit rounded-xl border border-[var(--border)] bg-white p-6">
            <h2 className="text-lg font-bold">Order Summary</h2>
            <div className="mt-4 space-y-3 border-b border-[var(--border)] pb-4 text-sm">
              <div className="flex justify-between">
                <span className="text-[var(--muted)]">Subtotal</span>
                <span className="font-medium">â‚¹{subtotal.toLocaleString("en-IN")}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[var(--muted)]">Shipping</span>
                <span className="font-medium">
                  {shippingFee === 0 ? "Free" : `â‚¹${shippingFee}`}
                </span>
              </div>
              {subtotal < FREE_SHIPPING_THRESHOLD && (
                <p className="text-xs text-[var(--muted)]">
                  Add â‚¹{(FREE_SHIPPING_THRESHOLD - subtotal).toLocaleString("en-IN")} more for free shipping.
                </p>
              )}
            </div>

            <div className="mt-4 flex justify-between text-base font-bold">
              <span>Total</span>
              <span>â‚¹{total.toLocaleString("en-IN")}</span>
            </div>

            <Button
              type="button"
              size="lg"
              onClick={handleCheckout}
              className="mt-6 w-full"
            >
              Proceed to Checkout
            </Button>
          </div>
        </div>
      )}
    </Container>
  );
}
