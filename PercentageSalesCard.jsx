export default function PercentageSalesCard() {
  const pct = 75;
  const r = 48;
  const s = 10;
  const c = 2 * Math.PI * r;
  const off = c - (pct / 100) * c;

  return (
    <div className="dashboard-card text-center">
      <div className="text-sm text-[#A0A3BD]">03. Percentage Sales</div>

      <div className="mx-auto w-28 h-28 mt-4 relative">
        <svg viewBox="0 0 120 120" className="w-full h-full">
          <defs>
            <linearGradient id="pg" x1="0%" x2="100%">
              <stop offset="0%" stopColor="#02E8C5" />
              <stop offset="100%" stopColor="#00C9A8" />
            </linearGradient>
          </defs>

          <g transform="translate(60,60)">
            <circle r={r} fill="none" stroke="#222634" strokeWidth={s}></circle>
            <circle
              r={r}
              fill="none"
              stroke="url(#pg)"
              strokeWidth={s}
              strokeLinecap="round"
              strokeDasharray={c}
              strokeDashoffset={off}
              transform="rotate(-90)"
            />
          </g>
        </svg>

        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-xl font-bold text-[#02E8C5]">{pct}%</div>
        </div>
      </div>

      <div className="mt-4 text-sm text-[#A0A3BD] flex justify-between px-6">
        <div className="text-left">
          <div className="text-xs">Target</div>
          <div className="font-semibold">$999</div>
        </div>
        <div className="text-right">
          <div className="text-xs">Sales</div>
          <div className="font-semibold">$750</div>
        </div>
      </div>
    </div>
  );
}
