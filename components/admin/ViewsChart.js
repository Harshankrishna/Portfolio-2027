'use client';

import { useState } from 'react';

// Single-series daily bar chart with a hover tooltip.
export default function ViewsChart({ data }) {
  const [hover, setHover] = useState(null);
  const max = Math.max(1, ...data.map((d) => d.value));
  const fmt = (d) => new Date(d + 'T00:00:00').toLocaleDateString(undefined, { month: 'short', day: 'numeric' });

  return (
    <div className="relative">
      <div className="flex items-end gap-[2px] h-44 border-b border-gray-200">
        {data.map((d, i) => (
          <div key={d.date} className="flex-1 h-full flex items-end cursor-default" onMouseEnter={() => setHover(i)} onMouseLeave={() => setHover(null)}>
            <div
              className={`w-full rounded-t-[4px] transition-colors ${hover === i ? 'bg-[#001666] dark:bg-[#c7d0ff]' : 'bg-[#001666]/70 dark:bg-[#8f9cf5]'}`}
              style={{ height: d.value ? `${Math.max(3, (d.value / max) * 100)}%` : '0' }}
            />
          </div>
        ))}
      </div>
      <div className="flex justify-between text-[11px] text-gray-400 mt-2">
        <span>{fmt(data[0].date)}</span>
        <span>{fmt(data[data.length - 1].date)}</span>
      </div>
      {hover !== null && (
        <div className="absolute -top-2 pointer-events-none bg-black text-white text-xs rounded-lg px-3 py-2 shadow-xl -translate-x-1/2 -translate-y-full whitespace-nowrap"
          style={{ left: `${((hover + 0.5) / data.length) * 100}%` }}>
          <b>{data[hover].value}</b> views · {fmt(data[hover].date)}
        </div>
      )}
    </div>
  );
}
