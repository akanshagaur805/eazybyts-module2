export default function BarRatioChart() {
  const items = [
    { name: "Quick Ratio", value: 1.2, pct: 60, color: "#02E8C5" },
    { name: "Debt Ratio", value: 0.45, pct: 45, color: "#FFD84A" },
    { name: "Liquidity Ratio", value: 0.80, pct: 75, color: "#4DA2FF" },
  ];

  return (
    <div className="dashboard-card w-full">
      {/* Title */}
      <div className="text-sm text-[#A0A3BD] mb-2">Ratio Breakdown</div>
      <div className="text-xl font-semibold mb-4">Financial Ratios</div>

      {/* BAR LIST */}
      <div className="space-y-6">
        {items.map((item, index) => (
          <div key={index} className="w-full">
            {/* Label row */}
            <div className="flex justify-between text-sm mb-1">
              <span className="text-gray-300">{item.name}</span>
              <span className="text-gray-300">{item.value}</span>
            </div>

            {/* Background bar */}
            <div
              className="rounded-full"
              style={{
                width: "100%",
                height: "12px",
                background: "#222637",
              }}
            >
              {/* Foreground bar */}
              <div
                style={{
                  width: `${item.pct}%`,
                  height: "12px",
                  background: item.color,
                  borderRadius: "999px",
                  boxShadow: `0px 0px 10px ${item.color}`,
                }}
              ></div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
