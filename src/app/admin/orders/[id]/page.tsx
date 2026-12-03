import Link from "next/link";
import { notFound } from "next/navigation";
import { requireAdmin } from "@/lib/auth-helpers";
import { getOrderById } from "@/lib/services/order.service";
import { ORDER_STATUS_LABELS } from "@/lib/order-status";
import OrderStatusBadge from "@/components/orders/OrderStatusBadge";
import AdminOrderActions from "@/components/admin/AdminOrderActions";

export const dynamic = "force-dynamic";

export default async function AdminOrderDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const [{ id }, admin] = await Promise.all([params, requireAdmin("/admin/orders")]);
  if (!admin.isAdmin) notFound();

  const order = await getOrderById(id, admin.user.id, true);
  if (!order) notFound();

  const customerInfo =
    typeof order.user === "object"
      ? `${order.user.name} (${order.user.email})`
      : order.shippingAddress.fullName;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <Link
            href="/admin/orders"
            className="text-xs font-medium text-slate-500 hover:text-slate-900"
          >
            ← Back to Orders
          </Link>
          <h1 className="mt-1 text-2xl font-bold tracking-tight">
            {order.orderNumber}
          </h1>
          <p className="text-xs text-slate-500">Customer: {customerInfo}</p>
        </div>
        <OrderStatusBadge status={order.status} />
      </div>

      <AdminOrderActions orderId={order._id} currentStatus={order.status} />

      <div className="grid gap-6 md:grid-cols-2">
        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <h2 className="text-sm font-bold uppercase tracking-wider text-slate-500">
            Shipping Address
          </h2>
          <p className="mt-2 text-sm font-semibold">{order.shippingAddress.fullName}</p>
          <p className="text-sm text-slate-600">{order.shippingAddress.addressLine}</p>
          <p className="text-sm text-slate-600">
            {order.shippingAddress.city}, {order.shippingAddress.state} -{" "}
            {order.shippingAddress.pincode}
          </p>
          <p className="mt-1 text-sm text-slate-600">
            Phone: {order.shippingAddress.phone}
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <h2 className="text-sm font-bold uppercase tracking-wider text-slate-500">
            Order Summary
          </h2>
          <div className="mt-2 space-y-1.5 text-sm">
            <div className="flex justify-between">
              <span className="text-slate-500">Payment</span>
              <span>Cash on Delivery</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">Subtotal</span>
              <span>₹{order.subtotal.toLocaleString("en-IN")}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">Shipping</span>
              <span>{order.shippingFee === 0 ? "Free" : `₹${order.shippingFee}`}</span>
            </div>
            <div className="flex justify-between border-t border-slate-200 pt-2 font-bold">
              <span>Total</span>
              <span>₹{order.total.toLocaleString("en-IN")}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="rounded-xl border border-slate-200 bg-white p-5">
        <h2 className="text-base font-bold">Items</h2>
        <div className="mt-3 divide-y divide-slate-100">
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
                  className="h-12 w-12 rounded-lg bg-slate-100 object-cover"
                />
                <div>
                  <p className="font-medium">{item.name}</p>
                  <p className="text-xs text-slate-500">
                    {item.variant} × {item.quantity} (₹{item.price.toLocaleString("en-IN")} each)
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

      <div className="rounded-xl border border-slate-200 bg-white p-5">
        <h2 className="text-base font-bold">Status History</h2>
        <ol className="mt-4 space-y-3 border-l-2 border-slate-200 pl-4">
          {order.statusHistory.map((h, idx) => (
            <li key={`${h.status}-${idx}`} className="text-sm">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-semibold">
                  {ORDER_STATUS_LABELS[h.status]} ({h.role})
                </span>
                <time className="text-xs text-slate-500">
                  {new Date(h.changedAt).toLocaleString("en-IN")}
                </time>
              </div>
              {h.note && <p className="mt-0.5 text-xs text-slate-600">{h.note}</p>}
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
