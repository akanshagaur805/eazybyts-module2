export default function PortfolioCircle() {
  const pct = 75;
  const radius = 70;
  const stroke = 12;
  const circ = 2 * Math.PI * radius;
  const offset = circ - (pct / 100) * circ;

  return (
    <div className="dashboard-card flex flex-col items-center">
      <div className="text-lg font-semibold mb-4">Percentage Sales</div>

      <div className="relative">
        <svg width="180" height="180" viewBox="0 0 180 180">
          <defs>
            <linearGradient id="g1" x1="0%" x2="100%">
              <stop offset="0%" stopColor="#02E8C5" />
              <stop offset="100%" stopColor="#00C9A8" />
            </linearGradient>
          </defs>

          <g transform="translate(90,90)">
            {/* background ring */}
            <circle r={radius} fill="none" stroke="#262A3A" strokeWidth={stroke}></circle>

            {/* progress */}
            <circle
              r={radius}
              fill="none"
              stroke="url(#g1)"
              strokeWidth={stroke}
              strokeLinecap="round"
              strokeDasharray={circ}
              strokeDashoffset={offset}
              transform="rotate(-90)"
            />
          </g>
        </svg>

        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="text-3xl font-bold text-[#02E8C5]">{pct}%</div>
        </div>
      </div>

      <div className="w-full mt-6 px-4 flex justify-between text-sm text-[#A0A3BD]">
        <div>
          <div className="text-xs">Target</div>
          <div className="font-semibold">$999</div>
        </div>
        <div>
          <div className="text-xs">Sales</div>
          <div className="font-semibold">$750</div>
        </div>
      </div>
    </div>
  );
}
