import Link from "next/link";
import { notFound } from "next/navigation";
import { CheckCircle2 } from "lucide-react";
import { requireUser } from "@/lib/auth-helpers";
import { getOrderById } from "@/lib/services/order.service";
import { ORDER_STATUS_LABELS } from "@/lib/order-status";

export const dynamic = "force-dynamic";

export default async function OrderSuccessPage({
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
    <div className="rounded-2xl border border-[var(--border)] bg-white p-8">
      <div className="flex flex-col items-center text-center">
        <CheckCircle2 className="text-green-600" size={48} />
        <h1 className="mt-4 text-2xl font-bold tracking-tight">
          Order Placed Successfully!
        </h1>
        <p className="mt-1 text-sm text-[var(--muted)]">
          Order Number:{" "}
          <span className="font-semibold text-[var(--foreground)]">
            {order.orderNumber}
          </span>{" "}
          • Status:{" "}
          <span className="rounded-full bg-amber-50 px-2.5 py-0.5 text-xs font-semibold text-amber-700">
            {ORDER_STATUS_LABELS[order.status]}
          </span>
        </p>
      </div>

      <div className="mt-8 grid gap-6 border-t border-[var(--border)] pt-6 md:grid-cols-2">
        <div>
          <h2 className="text-sm font-semibold uppercase tracking-wider text-[var(--muted)]">
            Shipping Address
          </h2>
          <p className="mt-2 text-sm font-medium">{order.shippingAddress.fullName}</p>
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

        <div>
          <h2 className="text-sm font-semibold uppercase tracking-wider text-[var(--muted)]">
            Items ({order.items.length})
          </h2>
          <ul className="mt-2 space-y-2 text-sm">
            {order.items.map((item, idx) => (
              <li key={`${item.product}-${idx}`} className="flex justify-between">
                <span>
                  {item.name} ({item.variant}) × {item.quantity}
                </span>
                <span className="font-medium">
                  ₹{(item.price * item.quantity).toLocaleString("en-IN")}
                </span>
              </li>
            ))}
          </ul>
          <div className="mt-4 flex justify-between border-t border-[var(--border)] pt-3 font-bold">
            <span>Total (COD)</span>
            <span>₹{order.total.toLocaleString("en-IN")}</span>
          </div>
        </div>
      </div>

      <div className="mt-8 flex flex-wrap justify-center gap-4">
        <Link
          href={`/orders/${order._id}`}
          className="rounded-lg bg-[var(--primary)] px-6 py-2.5 text-sm font-medium text-white hover:bg-[var(--primary-hover)]"
        >
          View Order
        </Link>
        <Link
          href="/products"
          className="rounded-lg border border-[var(--border)] bg-white px-6 py-2.5 text-sm font-medium hover:bg-gray-50"
        >
          Continue Shopping
        </Link>
      </div>
    </div>
  );
}
