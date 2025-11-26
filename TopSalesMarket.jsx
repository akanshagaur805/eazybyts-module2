export default function TopSalesMarket() {
  const items = [
    { name: "Market 1", pct: 50, color: "bg-gray-300" },
    { name: "Market 2", pct: 86, color: "bg-[#02E8C5]" },
    { name: "Market 3", pct: 65, color: "bg-yellow-400" },
  ];

  return (
    <div className="dashboard-card">
      <div className="text-sm text-[#A0A3BD] mb-4">02. Top 3 Sales Market</div>
      <div className="space-y-5">
        {items.map((it, idx) => (
          <div key={idx}>
            <div className="flex justify-between text-sm mb-1">
              <div>{it.name}</div>
              <div>{it.pct}%</div>
            </div>
            <div className="bg-[#222637] h-3 rounded-full">
              <div className={`${it.color} h-3 rounded-full`} style={{ width: `${it.pct}%` }} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
