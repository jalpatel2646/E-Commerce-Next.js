"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutDashboard, Package, ShoppingCart, Users, MessageSquare } from "lucide-react";
import { cn } from "@/lib/utils";

export default function AdminSidebarNav({
  pendingCount,
}: {
  pendingCount: number;
}) {
  const pathname = usePathname();

  const items = [
    { href: "/admin", label: "Dashboard", Icon: LayoutDashboard, exact: true },
    {
      href: "/admin/orders",
      label: "Orders",
      Icon: ShoppingCart,
      badge: pendingCount > 0 ? pendingCount : undefined,
    },
    { href: "/admin/products", label: "Products", Icon: Package },
    { href: "/admin/users", label: "Users", Icon: Users },
    { href: "/admin/reviews", label: "Reviews", Icon: MessageSquare },
  ];

  return (
    <nav className="flex-1 space-y-1 p-4 text-sm">
      {items.map(({ href, label, Icon, exact, badge }) => {
        const active = exact ? pathname === href : pathname.startsWith(href);
        return (
          <Link
            key={href}
            href={href}
            className={cn(
              "flex items-center justify-between gap-3 rounded-md px-3 py-2.5 font-medium transition-colors",
              active
                ? "bg-[var(--primary)] text-white"
                : "text-[#e6e1d8] hover:bg-[#2c2724] hover:text-white"
            )}
          >
            <span className="flex items-center gap-3">
              <Icon size={17} strokeWidth={1.5} />
              {label}
            </span>
            {badge !== undefined && (
              <span className="tabular-nums rounded-full bg-[#fdf3e1] px-2 py-0.5 text-[11px] font-semibold text-[#5c3600]">
                {badge}
              </span>
            )}
          </Link>
        );
      })}
    </nav>
  );
}
