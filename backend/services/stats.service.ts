import { connectToDatabase } from "@/backend/lib/mongodb";
import { Order } from "@/backend/models/Order";
import { Product } from "@/backend/models/Product";
import { User } from "@/backend/models/User";
import { RevenueEntry } from "@/backend/models/RevenueEntry";
import { getRevenueDateRanges } from "@/backend/lib/date-ranges";

async function sumRevenueInRange(start?: Date, end?: Date): Promise<number> {
  const match: Record<string, unknown> = {};
  if (start || end) {
    const createdAt: Record<string, Date> = {};
    if (start) createdAt.$gte = start;
    if (end) createdAt.$lt = end;
    match.createdAt = createdAt;
  }

  const result = await RevenueEntry.aggregate([
    ...(Object.keys(match).length > 0 ? [{ $match: match }] : []),
    { $group: { _id: null, total: { $sum: "$amount" } } },
  ]);

  return result[0]?.total ?? 0;
}

export async function getAdminRevenueStats() {
  await connectToDatabase();
  const ranges = getRevenueDateRanges();

  const [today, yesterday, thisWeek, lastWeek, total] = await Promise.all([
    sumRevenueInRange(ranges.today.start, ranges.today.end),
    sumRevenueInRange(ranges.yesterday.start, ranges.yesterday.end),
    sumRevenueInRange(ranges.thisWeek.start, ranges.thisWeek.end),
    sumRevenueInRange(ranges.lastWeek.start, ranges.lastWeek.end),
    sumRevenueInRange(),
  ]);

  return {
    today,
    yesterday,
    thisWeek,
    lastWeek,
    total,
  };
}

export async function getAdminDashboardStats() {
  await connectToDatabase();

  const [
    orderStatusCounts,
    totalProducts,
    totalCustomers,
    lowStockProducts,
    recentOrders,
  ] = await Promise.all([
    Order.aggregate([
      { $group: { _id: "$status", count: { $sum: 1 } } },
    ]),
    Product.countDocuments({ isActive: true }),
    User.countDocuments({ role: "USER" }),
    Product.find({ isActive: true, stock: { $lte: 5 } })
      .select("name stock price category")
      .sort({ stock: 1 })
      .limit(6)
      .lean(),
    Order.find({})
      .populate("user", "name email")
      .sort({ createdAt: -1 })
      .limit(6)
      .lean(),
  ]);

  const countMap = new Map<string, number>();
  let totalOrders = 0;
  for (const row of orderStatusCounts) {
    countMap.set(String(row._id), Number(row.count));
    totalOrders += Number(row.count);
  }

  return {
    orders: {
      total: totalOrders,
      pending: countMap.get("PENDING") ?? 0,
      inProgress:
        (countMap.get("CONFIRMED") ?? 0) + (countMap.get("SHIPPED") ?? 0),
      delivered: countMap.get("DELIVERED") ?? 0,
      cancelledOrRejected:
        (countMap.get("CANCELLED") ?? 0) + (countMap.get("REJECTED") ?? 0),
      returnRequested: countMap.get("RETURN_REQUESTED") ?? 0,
    },
    totalProducts,
    totalCustomers,
    lowStockProducts: lowStockProducts.map((p) => ({
      _id: String(p._id),
      name: String(p.name),
      stock: Number(p.stock),
      price: Number(p.price),
      category: String(p.category),
    })),
    recentOrders: recentOrders.map((o) => {
      const userObj = o.user as unknown as { name?: string; email?: string } | null;
      return {
        _id: String(o._id),
        orderNumber: String(o.orderNumber),
        customerName: userObj?.name ?? o.shippingAddress?.fullName ?? "Customer",
        total: Number(o.total),
        status: String(o.status),
        createdAt: new Date(o.createdAt).toISOString(),
      };
    }),
  };
}
