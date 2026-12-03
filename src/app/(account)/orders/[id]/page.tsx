import Link from "next/link";
import { notFound } from "next/navigation";
import { requireUser } from "@/lib/auth-helpers";
import { getOrderById } from "@/lib/services/order.service";
import { ORDER_STATUS_LABELS } from "@/lib/order-status";
import OrderStatusBadge from "@/components/orders/OrderStatusBadge";
import UserOrderActions from "@/components/orders/UserOrderActions";

export const dynamic = "force-dynamic";

export default async function OrderDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const [{ id }, user] = await Promise.all([params, requireUser("/orders")]);
  const order = await getOrderById(id, user.id, user.role === "ADMIN");

  if (!order) {
    notFound();
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <Link
            href="/orders"
            className="text-xs font-medium text-[var(--muted)] hover:text-[var(--primary)]"
          >
            ← Back to My Orders
          </Link>
          <h1 className="mt-1 text-2xl font-bold tracking-tight">
            {order.orderNumber}
          </h1>
          <p className="text-xs text-[var(--muted)]">
            Placed on{" "}
            {new Date(order.createdAt).toLocaleString("en-IN", {
              day: "numeric",
              month: "short",
              year: "numeric",
              hour: "2-digit",
              minute: "2-digit",
            })}
          </p>
        </div>
        <OrderStatusBadge status={order.status} />
      </div>

      <UserOrderActions
        orderId={order._id}
        currentStatus={order.status}
        deliveredAt={order.deliveredAt}
      />

      {/* Items */}
      <div className="rounded-xl border border-[var(--border)] bg-white p-6">
        <h2 className="text-base font-bold">Order Items</h2>
        <div className="mt-4 divide-y divide-[var(--border)]">
          {order.items.map((item, idx) => (
            <div
              key={`${item.product}-${idx}`}
              className="flex items-center justify-between gap-4 py-3 first:pt-0 last:pb-0"
            >
              <div className="flex items-center gap-3">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={item.image}
                  alt={item.name}
                  className="h-14 w-14 rounded-lg bg-[#f7f5f2] object-cover"
                />
                <div>
                  <Link
                    href={`/products/${item.product}`}
                    className="font-medium hover:text-[var(--primary)]"
                  >
                    {item.name}
                  </Link>
                  <p className="text-xs text-[var(--muted)]">
                    Variant: {item.variant} • Qty: {item.quantity}
                  </p>
                </div>
              </div>
              <p className="font-semibold">
                ₹{(item.price * item.quantity).toLocaleString("en-IN")}
              </p>
            </div>
          ))}
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {/* Shipping Address */}
        <div className="rounded-xl border border-[var(--border)] bg-white p-6">
          <h2 className="text-base font-bold">Shipping Address</h2>
          <p className="mt-3 text-sm font-medium">{order.shippingAddress.fullName}</p>
          <p className="text-sm text-[var(--muted)]">
            {order.shippingAddress.addressLine}
          </p>
          <p className="text-sm text-[var(--muted)]">
            {order.shippingAddress.city}, {order.shippingAddress.state} -{" "}
            {order.shippingAddress.pincode}
          </p>
          <p className="mt-1 text-sm text-[var(--muted)]">
            Phone: {order.shippingAddress.phone}
          </p>
        </div>

        {/* Totals */}
        <div className="rounded-xl border border-[var(--border)] bg-white p-6">
          <h2 className="text-base font-bold">Payment Summary</h2>
          <div className="mt-3 space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-[var(--muted)]">Payment Method</span>
              <span className="font-medium">Cash on Delivery</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[var(--muted)]">Subtotal</span>
              <span>₹{order.subtotal.toLocaleString("en-IN")}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[var(--muted)]">Shipping</span>
              <span>
                {order.shippingFee === 0 ? "Free" : `₹${order.shippingFee}`}
              </span>
            </div>
            <div className="flex justify-between border-t border-[var(--border)] pt-2 text-base font-bold">
              <span>Total</span>
              <span>₹{order.total.toLocaleString("en-IN")}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Status Timeline */}
      <div className="rounded-xl border border-[var(--border)] bg-white p-6">
        <h2 className="text-base font-bold">Status Timeline</h2>
        <ol className="mt-4 space-y-4 border-l-2 border-[var(--border)] pl-5">
          {order.statusHistory.map((entry, idx) => (
            <li key={`${entry.status}-${idx}`} className="relative">
              <span className="absolute -left-[27px] top-1 h-3 w-3 rounded-full bg-[var(--primary)]" />
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="text-sm font-semibold">
                  {ORDER_STATUS_LABELS[entry.status]}{" "}
                  <span className="text-xs font-normal text-[var(--muted)]">
                    ({entry.role})
                  </span>
                </p>
                <time className="text-xs text-[var(--muted)]">
                  {new Date(entry.changedAt).toLocaleString("en-IN", {
                    day: "numeric",
                    month: "short",
                    year: "numeric",
                    hour: "2-digit",
                    minute: "2-digit",
                  })}
                </time>
              </div>
              {entry.note && (
                <p className="mt-1 text-xs text-[var(--muted)]">{entry.note}</p>
              )}
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
