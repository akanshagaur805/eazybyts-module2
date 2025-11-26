export default function RatioChart() {
  // Example static ratio values
  const labels = ["2018", "2019", "2020", "2021", "2022"];
  const values = [1.2, 1.4, 1.1, 1.8, 2.0];

  // SVG setup
  const width = 500;
  const height = 220;
  const pad = 20;
  const max = 2.0; // highest ratio

  const stepX = (width - pad * 2) / (values.length - 1);

  // Path for the line
  const linePath = values
    .map((v, i) => {
      const x = pad + i * stepX;
      const y = pad + (1 - v / max) * (height - pad * 2);
      return `${i === 0 ? "M" : "L"} ${x} ${y}`;
    })
    .join(" ");

  // Background area
  const areaPath =
    values
      .map((v, i) => {
        const x = pad + i * stepX;
        const y = pad + (1 - v / max) * (height - pad * 2);
        return `${i === 0 ? "M" : "L"} ${x} ${y}`;
      })
      .join(" ") +
    ` L ${pad + (values.length - 1) * stepX} ${height - pad} 
      L ${pad} ${height - pad} Z`;

  return (
    <div className="dashboard-card">
      {/* TITLE */}
      <div className="text-sm text-gray-400 mb-2"> Ratio Analysis</div>
      <div className="text-2xl font-semibold text-white">Quick Ratio</div>
      <div className="text-xs text-gray-400 mb-4">2018 - 2022</div>

      {/* CHART */}
      <div className="w-full overflow-hidden">
        <svg viewBox={`0 0 ${width} ${height}`} className="w-full">

          {/* Gradient background */}
          <defs>
            <linearGradient id="ratioArea" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0%" stopColor="#FFD84A" stopOpacity="0.23" />
              <stop offset="100%" stopColor="#FFD84A" stopOpacity="0" />
            </linearGradient>
          </defs>

          {/* Filled area */}
          <path d={areaPath} fill="url(#ratioArea)" />

          {/* Ratio line */}
          <path
            d={linePath}
            fill="none"
            stroke="#FFD84A"
            strokeWidth="3"
            strokeLinecap="round"
          />

          {/* Data points */}
          {values.map((v, i) => {
            const x = pad + i * stepX;
            const y = pad + (1 - v / max) * (height - pad * 2);
            return (
              <circle
                key={i}
                cx={x}
                cy={y}
                r="4"
                fill="#FFD84A"
                stroke="#1A1C2D"
                strokeWidth="2"
              />
            );
          })}
        </svg>
      </div>

      {/* LABELS */}
      <div className="flex justify-between text-sm text-gray-300 mt-3 px-1">
        {labels.map((l) => (
          <div key={l}>{l}</div>
        ))}
      </div>
    </div>
  );
}
