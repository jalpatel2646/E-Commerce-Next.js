import { getAdminRevenueStats } from "@/backend/services/stats.service";

export default async function AdminRevenueCards() {
  const revenue = await getAdminRevenueStats();

  const cards = [
    { label: "Today's Revenue", value: revenue.today },
    { label: "Yesterday's Revenue", value: revenue.yesterday },
    { label: "This Week", value: revenue.thisWeek },
    { label: "Last Week", value: revenue.lastWeek },
    { label: "All-Time Net Revenue", value: revenue.total },
  ];

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
      {cards.map((card) => (
        <div
          key={card.label}
          className="rounded-lg border border-[#e6e1d8] bg-white p-5"
        >
          <p className="text-xs font-medium text-[#6b655e]">
            {card.label}
          </p>
          <p className="mt-2 tabular-nums text-2xl font-semibold text-[#1c1917]">
            â‚¹{card.value.toLocaleString("en-IN")}
          </p>
        </div>
      ))}
    </div>
  );
}
