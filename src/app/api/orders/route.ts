import { NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth-helpers";
import { getAllOrdersAdmin, getUserOrders } from "@/lib/services/order.service";

export async function GET(request: Request) {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { searchParams } = new URL(request.url);

  try {
    if (user.role === "ADMIN") {
      const result = await getAllOrdersAdmin({
        status: searchParams.get("status") ?? "ALL",
        search: searchParams.get("search") ?? undefined,
        page: Number(searchParams.get("page")) || 1,
        limit: Number(searchParams.get("limit")) || 20,
      });
      return NextResponse.json(result, { status: 200 });
    }

    const orders = await getUserOrders(
      user.id,
      searchParams.get("status") ?? undefined
    );
    return NextResponse.json({ orders }, { status: 200 });
  } catch {
    return NextResponse.json(
      { error: "Failed to fetch orders." },
      { status: 500 }
    );
  }
}
