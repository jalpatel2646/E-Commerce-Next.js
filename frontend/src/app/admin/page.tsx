import { Suspense } from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { getAdminDashboardStats } from "@/backend/services/stats.service";
import AdminRevenueCards from "@/components/admin/AdminRevenueCards";
import OrderStatusBadge from "@/components/orders/OrderStatusBadge";
import type { OrderStatus } from "@/types";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Merchant Ledger | Admin",
};

export default async function AdminDashboardPage() {
  const stats = await getAdminDashboardStats();

  const orderCards = [
    { label: "Total Orders", value: stats.orders.total, href: "/admin/orders?status=ALL", accent: "text-[#1c1917]" },
    { label: "Pending", value: stats.orders.pending, href: "/admin/orders?status=PENDING", accent: "text-[#8a5300]" },
    { label: "In Progress", value: stats.orders.inProgress, href: "/admin/orders?status=CONFIRMED", accent: "text-[#1c1917]" },
    { label: "Delivered", value: stats.orders.delivered, href: "/admin/orders?status=DELIVERED", accent: "text-[#1b5e3a]" },
    { label: "Cancelled", value: stats.orders.cancelledOrRejected, href: "/admin/orders?status=CANCELLED", accent: "text-[#9e1c24]" },
    { label: "Returns", value: stats.orders.returnRequested, href: "/admin/orders?status=RETURN_REQUESTED", accent: "text-[#7a1f2d]" },
  ];

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[var(--border)] pb-5">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--primary)]">
            Operations Overview
          </p>
          <h1 className="mt-1 text-3xl font-semibold tracking-tight">
            Merchant Ledger
          </h1>
        </div>
        <div className="flex items-center gap-3">
          <Link
            href="/admin/products/new"
            className="rounded-md bg-[var(--primary)] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[var(--primary-hover)]"
          >
            + Add Product
          </Link>
        </div>
      </div>

      {/* Revenue Ledger Cards */}
      <section className="space-y-3">
        <h2 className="text-xs font-semibold uppercase tracking-[0.12em] text-[var(--muted)]">
          Revenue Ledger (COD Delivered âˆ’ Returned)
        </h2>
        <Suspense
          fallback={
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
              {[1, 2, 3, 4, 5].map((n) => (
                <div key={n} className="h-24 animate-pulse rounded-lg bg-white" />
              ))}
            </div>
          }
        >
          <AdminRevenueCards />
        </Suspense>
      </section>

      {/* Order Statistics */}
      <section className="space-y-3">
        <h2 className="text-xs font-semibold uppercase tracking-[0.12em] text-[var(--muted)]">
          Order Pipeline
        </h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-6">
          {orderCards.map((card) => (
            <Link
              key={card.label}
              href={card.href}
              className="rounded-lg border border-[var(--border)] bg-white p-4 transition-colors hover:border-[var(--border-strong)]"
            >
              <p className="text-xs font-medium text-[var(--muted)]">{card.label}</p>
              <p className={`mt-1.5 tabular-nums text-2xl font-semibold ${card.accent}`}>
                {card.value}
              </p>
            </Link>
          ))}
        </div>
      </section>

      {/* Store Totals + Widgets */}
      <div className="grid gap-6 lg:grid-cols-12">
        {/* Recent Orders */}
        <div className="rounded-lg border border-[var(--border)] bg-white p-5 lg:col-span-8">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="font-editorial text-xl font-semibold">Recent Orders</h2>
            <Link
              href="/admin/orders?status=ALL"
              className="text-xs font-semibold text-[var(--primary)] hover:underline"
            >
              View All â†’
            </Link>
          </div>

          {stats.recentOrders.length === 0 ? (
            <p className="text-sm text-[var(--muted)]">No orders yet.</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-y border-[var(--border)] bg-[var(--secondary)] text-[11px] font-semibold uppercase tracking-wider text-[var(--muted)]">
                    <th className="px-3 py-2.5">Order ID</th>
                    <th className="px-3 py-2.5">Customer</th>
                    <th className="px-3 py-2.5">Status</th>
                    <th className="px-3 py-2.5 text-right">Amount</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--border)]">
                  {stats.recentOrders.map((order) => (
                    <tr key={order._id} className="hover:bg-[var(--background)]">
                      <td className="px-3 py-3 font-medium">
                        <Link
                          href={`/admin/orders/${order._id}`}
                          className="hover:text-[var(--primary)] hover:underline"
                        >
                          {order.orderNumber}
                        </Link>
                      </td>
                      <td className="px-3 py-3 text-[var(--muted)]">{order.customerName}</td>
                      <td className="px-3 py-3">
                        <OrderStatusBadge status={order.status as OrderStatus} />
                      </td>
                      <td className="px-3 py-3 text-right tabular-nums font-semibold">
                        â‚¹{order.total.toLocaleString("en-IN")}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* Low Stock & Totals */}
        <div className="space-y-6 lg:col-span-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="rounded-lg border border-[var(--border)] bg-white p-4">
              <p className="text-xs text-[var(--muted)]">Active Products</p>
              <p className="mt-1 tabular-nums text-2xl font-semibold">{stats.totalProducts}</p>
            </div>
            <div className="rounded-lg border border-[var(--border)] bg-white p-4">
              <p className="text-xs text-[var(--muted)]">Customers</p>
              <p className="mt-1 tabular-nums text-2xl font-semibold">{stats.totalCustomers}</p>
            </div>
          </div>

          <div className="rounded-lg border border-[var(--border)] bg-white p-5">
            <h2 className="font-editorial text-xl font-semibold">
              Low Stock Alerts (â‰¤ 5)
            </h2>
            {stats.lowStockProducts.length === 0 ? (
              <p className="mt-3 text-sm text-[var(--muted)]">All products well stocked.</p>
            ) : (
              <ul className="mt-3 space-y-2.5 text-sm">
                {stats.lowStockProducts.map((item) => (
                  <li
                    key={item._id}
                    className="flex items-center justify-between gap-2"
                  >
                    <Link
                      href={`/admin/products/${item._id}/edit`}
                      className="truncate font-medium hover:text-[var(--primary)] hover:underline"
                    >
                      {item.name}
                    </Link>
                    <span className="tabular-nums shrink-0 rounded-md bg-[#fdeceb] px-2 py-0.5 text-xs font-semibold text-[#690c12]">
                      {item.stock} left
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
