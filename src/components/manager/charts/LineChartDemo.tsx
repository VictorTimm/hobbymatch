import { useMemo, useState } from "react";
import type { TrendPoint } from "@/components/manager/types";

type LineChartDemoProps = {
  title: string;
  data: TrendPoint[];
  valueSuffix?: string;
};

export function LineChartDemo({ title, data, valueSuffix = "%" }: LineChartDemoProps) {
  const [hovered, setHovered] = useState<TrendPoint | null>(null);
  const maxValue = useMemo(() => Math.max(...data.map((item) => item.value), 1), [data]);
  const minValue = useMemo(() => Math.min(...data.map((item) => item.value), 0), [data]);

  const width = 420;
  const height = 220;
  const leftPad = 24;
  const topPad = 24;
  const bottomPad = 30;
  const chartWidth = width - leftPad * 2;
  const chartHeight = height - topPad - bottomPad;
  const range = Math.max(maxValue - minValue, 1);

  const points = data
    .map((item, index) => {
      const x = leftPad + (index / Math.max(data.length - 1, 1)) * chartWidth;
      const y = topPad + ((maxValue - item.value) / range) * chartHeight;
      return { ...item, x, y };
    })
    .map((item) => `${item.x},${item.y}`)
    .join(" ");

  return (
    <div className="relative rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
      <h3 className="text-sm font-semibold text-gray-900">{title}</h3>
      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="mt-3 h-56 w-full"
        role="img"
        aria-label="Line chart for trend visualization"
      >
        <polyline
          fill="none"
          stroke="#2f8f64"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
          points={points}
        />

        {data.map((item, index) => {
          const x = leftPad + (index / Math.max(data.length - 1, 1)) * chartWidth;
          const y = topPad + ((maxValue - item.value) / range) * chartHeight;
          return (
            <g key={item.label}>
              <circle
                cx={x}
                cy={y}
                r={6}
                fill="#2f8f64"
                className="cursor-pointer"
                onMouseEnter={() => setHovered(item)}
                onMouseLeave={() => setHovered(null)}
              />
              <text x={x} y={height - 8} textAnchor="middle" className="fill-gray-500 text-[10px]">
                {item.label}
              </text>
            </g>
          );
        })}
      </svg>
      {hovered ? (
        <div className="absolute right-4 top-4 rounded-md bg-gray-900 px-2 py-1 text-xs text-white">
          {hovered.label}: {hovered.value}
          {valueSuffix}
        </div>
      ) : null}
    </div>
  );
}
