export default function TotalSalesChart() {
  // sample data scaled 0..100
  const points = [30, 45, 55, 40, 75, 60, 87];
  const w = 600, h = 220, pad = 20;
  const max = 100;
  const stepX = (w - pad*2) / (points.length - 1);

  const path = points.map((val, i) => {
    const x = pad + i * stepX;
    const y = pad + (1 - val / max) * (h - pad*2);
    return `${i===0?'M':'L'} ${x} ${y}`;
  }).join(' ');

  const areaPath = points.map((val, i) => {
    const x = pad + i * stepX;
    const y = pad + (1 - val / max) * (h - pad*2);
    return `${i===0?'M':'L'} ${x} ${y}`;
  }).join(' ');

  const area = `${areaPath} L ${pad + (points.length-1)*stepX} ${h-pad} L ${pad} ${h-pad} Z`;

  return (
    <div className="dashboard-card">
      <div className="flex justify-between items-start">
        <div>
          <div className="text-sm text-[#A0A3BD]">01. Total Sales</div>
          <div className="text-2xl font-bold">$750.11</div>
          <div className="text-xs text-[#A0A3BD]">This Month</div>
        </div>
      </div>

      <div className="mt-4 overflow-hidden">
        <svg viewBox={`0 0 ${w} ${h}`} className="w-full">
          <defs>
            <linearGradient id="areaGrad" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0%" stopColor="#FFD84A" stopOpacity="0.25" />
              <stop offset="100%" stopColor="#FFD84A" stopOpacity="0" />
            </linearGradient>
          </defs>

          <path d={area} fill="url(#areaGrad)"></path>
          <path d={path} fill="none" stroke="#FFD84A" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          {points.map((val,i) => {
            const x = pad + i*stepX;
            const y = pad + (1 - val/max)*(h - pad*2);
            return <circle key={i} cx={x} cy={y} r="4" fill="#FFD84A" stroke="#1A1C2D" strokeWidth="2" />;
          })}
        </svg>
      </div>
    </div>
  );
}
