"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { signOut, useSession } from "next-auth/react";
import {
  Search,
  UserRound,
  ShoppingBag,
  Menu,
  X,
  Heart,
  Package,
  ShieldCheck,
  LogOut,
  ChevronDown,
} from "lucide-react";
import NavbarNavLinks from "./NavbarNavLinks";
import { useCartStore } from "@/stores/cart.store";

export default function NavbarActions() {
  const router = useRouter();
  const { data: session } = useSession();
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);

  const cartItems = useCartStore((s) => s.items);
  const cartHydrated = useCartStore((s) => s.hasHydrated);
  const clearCart = useCartStore((s) => s.clearCart);
  const totalCartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  const user = session?.user;

  function handleSearchSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const q = searchQuery.trim();
    setSearchOpen(false);
    router.push(q ? `/products?search=${encodeURIComponent(q)}` : "/products");
  }

  return (
    <>
      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={() => setSearchOpen((prev) => !prev)}
          className="flex h-10 w-10 items-center justify-center rounded-md border border-[var(--border)] bg-white text-[var(--foreground)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--primary)]"
          aria-label="Search products"
        >
          <Search size={18} strokeWidth={1.5} />
        </button>

        {user ? (
          <div className="relative">
            <button
              type="button"
              onClick={() => setUserMenuOpen((prev) => !prev)}
              className="flex h-10 items-center gap-2 rounded-md border border-[var(--border)] bg-white px-3 text-xs font-semibold text-[var(--foreground)] transition-colors hover:border-[var(--border-strong)]"
              aria-label="Account menu"
            >
              <UserRound size={16} strokeWidth={1.5} />
              <span className="hidden max-w-[96px] truncate sm:inline">
                {user.name || "Account"}
              </span>
              <ChevronDown size={14} strokeWidth={1.5} className="text-[var(--muted)]" />
            </button>

            {userMenuOpen && (
              <div className="absolute right-0 z-50 mt-2 w-56 rounded-lg border border-[var(--border)] bg-white py-2">
                <div className="border-b border-[var(--border)] px-4 py-2.5">
                  <p className="truncate text-xs font-semibold">{user.name}</p>
                  <p className="truncate text-xs text-[var(--muted)]">{user.email}</p>
                </div>

                <Link
                  href="/account"
                  onClick={() => setUserMenuOpen(false)}
                  className="flex items-center gap-2.5 px-4 py-2 text-sm transition-colors hover:bg-[var(--secondary)]"
                >
                  <UserRound size={15} strokeWidth={1.5} /> My Profile
                </Link>

                <Link
                  href="/orders"
                  onClick={() => setUserMenuOpen(false)}
                  className="flex items-center gap-2.5 px-4 py-2 text-sm transition-colors hover:bg-[var(--secondary)]"
                >
                  <Package size={15} strokeWidth={1.5} /> My Orders
                </Link>

                <Link
                  href="/wishlist"
                  onClick={() => setUserMenuOpen(false)}
                  className="flex items-center gap-2.5 px-4 py-2 text-sm transition-colors hover:bg-[var(--secondary)]"
                >
                  <Heart size={15} strokeWidth={1.5} /> Wishlist
                </Link>

                {user.role === "ADMIN" && (
                  <Link
                    href="/admin"
                    onClick={() => setUserMenuOpen(false)}
                    className="flex items-center gap-2.5 px-4 py-2 text-sm font-medium text-[var(--primary)] transition-colors hover:bg-[var(--secondary)]"
                  >
                    <ShieldCheck size={15} strokeWidth={1.5} /> Admin Console
                  </Link>
                )}

                <button
                  type="button"
                  onClick={() => {
                    setUserMenuOpen(false);
                    clearCart();
                    signOut({ callbackUrl: "/" });
                  }}
                  className="flex w-full items-center gap-2.5 px-4 py-2 text-left text-sm text-[#9e1c24] transition-colors hover:bg-[#fdeceb]"
                >
                  <LogOut size={15} strokeWidth={1.5} /> Logout
                </button>
              </div>
            )}
          </div>
        ) : (
          <div className="hidden items-center gap-2 sm:flex">
            <Link
              href="/login"
              className="flex h-10 items-center rounded-md border border-[var(--border)] bg-white px-3.5 text-xs font-semibold text-[var(--foreground)] transition-colors hover:border-[var(--border-strong)]"
            >
              Login
            </Link>
            <Link
              href="/register"
              className="flex h-10 items-center rounded-md bg-[var(--primary)] px-3.5 text-xs font-semibold text-white transition-colors hover:bg-[var(--primary-hover)]"
            >
              Register
            </Link>
          </div>
        )}

        <Link
          href="/cart"
          aria-label="Shopping cart"
          className="relative flex h-10 w-10 items-center justify-center rounded-md border border-[var(--border)] bg-white text-[var(--foreground)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--primary)]"
        >
          <ShoppingBag size={18} strokeWidth={1.5} />
          {cartHydrated && totalCartCount > 0 && (
            <span className="tabular-nums absolute -right-1.5 -top-1.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-[var(--primary)] px-1 text-[10px] font-semibold text-white">
              {totalCartCount}
            </span>
          )}
        </Link>

        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          className="flex h-10 w-10 items-center justify-center rounded-md border border-[var(--border)] bg-white lg:hidden"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
        >
          {menuOpen ? <X size={18} strokeWidth={1.5} /> : <Menu size={18} strokeWidth={1.5} />}
        </button>
      </div>

      {/* Expandable Search Bar */}
      {searchOpen && (
        <div className="absolute left-0 right-0 top-16 z-50 border-b border-[var(--border)] bg-[var(--background)] px-4 py-3">
          <form
            onSubmit={handleSearchSubmit}
            className="mx-auto flex max-w-2xl items-center gap-2"
          >
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by title, material, or atelier..."
              className="w-full rounded-md border border-[var(--border)] bg-white px-3.5 py-2 text-sm focus:border-[var(--primary)] focus:outline-none"
              autoFocus
            />
            <button
              type="submit"
              className="rounded-md bg-[var(--primary)] px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-[var(--primary-hover)]"
            >
              Search
            </button>
          </form>
        </div>
      )}

      {/* Mobile Drawer */}
      {menuOpen && (
        <div className="absolute left-0 right-0 top-16 z-50 border-b border-[var(--border)] bg-[var(--background)] px-4 py-5 lg:hidden">
          <NavbarNavLinks mobile onNavigate={() => setMenuOpen(false)} />
          {!user && (
            <div className="mt-4 flex gap-3 border-t border-[var(--border)] pt-4">
              <Link
                href="/login"
                onClick={() => setMenuOpen(false)}
                className="flex-1 rounded-md border border-[var(--border)] bg-white py-2 text-center text-sm font-medium"
              >
                Login
              </Link>
              <Link
                href="/register"
                onClick={() => setMenuOpen(false)}
                className="flex-1 rounded-md bg-[var(--primary)] py-2 text-center text-sm font-medium text-white"
              >
                Register
              </Link>
            </div>
          )}
        </div>
      )}
    </>
  );
}
