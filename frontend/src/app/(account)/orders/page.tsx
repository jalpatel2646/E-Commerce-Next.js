import Link from "next/link";
import type { Metadata } from "next";
import { requireUser } from "@/backend/lib/auth-helpers";
import { getUserOrders } from "@/backend/services/order.service";
import OrderStatusBadge from "@/components/orders/OrderStatusBadge";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "My Orders",
};

const TABS = [
  { key: "all", label: "All" },
  { key: "active", label: "Active" },
  { key: "delivered", label: "Delivered" },
  { key: "cancelled", label: "Cancelled" },
  { key: "returns", label: "Returns" },
];

export default async function MyOrdersPage({
  searchParams,
}: {
  searchParams: Promise<{ status?: string }>;
}) {
  const [{ status = "all" }, user] = await Promise.all([
    searchParams,
    requireUser("/orders"),
  ]);

  const orders = await getUserOrders(user.id, status === "all" ? undefined : status);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">My Orders</h1>
        <p className="mt-1 text-sm text-[var(--muted)]">
          Track, cancel, or request returns for your orders.
        </p>
      </div>

      {/* Filter Tabs */}
      <div className="flex flex-wrap gap-2">
        {TABS.map((tab) => {
          const active = status === tab.key;
          return (
            <Link
              key={tab.key}
              href={tab.key === "all" ? "/orders" : `/orders?status=${tab.key}`}
              className={`rounded-full px-4 py-1.5 text-xs font-semibold transition ${
                active
                  ? "bg-[var(--primary)] text-white"
                  : "border border-[var(--border)] bg-white text-[var(--foreground)] hover:border-[var(--primary)]"
              }`}
            >
              {tab.label}
            </Link>
          );
        })}
      </div>

      {orders.length === 0 ? (
        <div className="rounded-xl border border-[var(--border)] bg-white p-12 text-center">
          <p className="font-semibold">No orders found</p>
          <p className="mt-1 text-sm text-[var(--muted)]">
            When you place an order, it will appear here.
          </p>
          <Link
            href="/products"
            className="mt-5 inline-flex rounded-lg bg-[var(--primary)] px-5 py-2.5 text-sm font-medium text-white hover:bg-[var(--primary-hover)]"
          >
            Start Shopping
          </Link>
        </div>
      ) : (
        <div className="space-y-4">
          {orders.map((order) => (
            <Link
              key={order._id}
              href={`/orders/${order._id}`}
              className="block rounded-xl border border-[var(--border)] bg-white p-5 transition hover:border-[var(--primary)] hover:shadow-sm"
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="font-bold">{order.orderNumber}</p>
                  <p className="mt-0.5 text-xs text-[var(--muted)]">
                    Placed on{" "}
                    {new Date(order.createdAt).toLocaleDateString("en-IN", {
                      day: "numeric",
                      month: "short",
                      year: "numeric",
                    })}{" "}
                    â€¢ {order.items.reduce((sum, i) => sum + i.quantity, 0)} item(s)
                  </p>
                </div>

                <div className="flex items-center gap-4">
                  <OrderStatusBadge status={order.status} />
                  <span className="text-base font-bold">
                    â‚¹{order.total.toLocaleString("en-IN")}
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
