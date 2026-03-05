import { useMemo, useState } from "react";
import { formatDeNumber } from "@/components/manager/format";
import type { TrendPoint } from "@/components/manager/types";

type LineChartDemoProps = {
  title: string;
  data: TrendPoint[];
  valueSuffix?: string;
  targetValue?: number;
  healthyBand?: { min: number; max: number };
};

export function LineChartDemo({
  title,
  data,
  valueSuffix = "%",
  targetValue,
  healthyBand,
}: LineChartDemoProps) {
  const [hovered, setHovered] = useState<TrendPoint | null>(null);
  const [showSeries, setShowSeries] = useState(true);
  const [showTarget, setShowTarget] = useState(true);
  const [showBand, setShowBand] = useState(true);
  const maxValue = useMemo(() => Math.max(...data.map((item) => item.value), 1), [data]);
  const minValue = useMemo(() => Math.min(...data.map((item) => item.value), 0), [data]);
  const baseline = useMemo(
    () =>
      Math.round(
        data.reduce((total, item) => total + item.value, 0) / Math.max(data.length, 1),
      ),
    [data],
  );

  const width = 420;
  const height = 220;
  const leftPad = 24;
  const topPad = 24;
  const bottomPad = 30;
  const chartWidth = width - leftPad * 2;
  const chartHeight = height - topPad - bottomPad;
  const range = Math.max(maxValue - minValue, 1);
  const effectiveTarget = targetValue ?? baseline;
  const effectiveBand = healthyBand ?? {
    min: Math.round(effectiveTarget * 0.95),
    max: Math.round(effectiveTarget * 1.05),
  };
  const targetY = topPad + ((maxValue - effectiveTarget) / range) * chartHeight;
  const bandTopY = topPad + ((maxValue - effectiveBand.max) / range) * chartHeight;
  const bandBottomY = topPad + ((maxValue - effectiveBand.min) / range) * chartHeight;

  const points = data
    .map((item, index) => {
      const x = leftPad + (index / Math.max(data.length - 1, 1)) * chartWidth;
      const y = topPad + ((maxValue - item.value) / range) * chartHeight;
      return { ...item, x, y };
    })
    .map((item) => `${item.x},${item.y}`)
    .join(" ");
  const areaPath = `${points} ${leftPad + chartWidth},${height - bottomPad} ${leftPad},${height - bottomPad}`;

  return (
    <div className="relative rounded-xl border border-gray-200 bg-white p-4 shadow-sm transition hover:shadow-md">
      <h3 className="text-sm font-semibold text-gray-900">{title}</h3>
      <div className="mt-2 flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setShowSeries((previous) => !previous)}
          className={`rounded-full border px-2 py-1 text-[10px] font-medium transition ${
            showSeries
              ? "border-[#2f8f64]/40 bg-[#2f8f64]/10 text-[#2f8f64]"
              : "border-gray-300 bg-white text-gray-500"
          }`}
        >
          Trend
        </button>
        <button
          type="button"
          onClick={() => setShowTarget((previous) => !previous)}
          className={`rounded-full border px-2 py-1 text-[10px] font-medium transition ${
            showTarget
              ? "border-[#1f3b5a]/40 bg-[#1f3b5a]/10 text-[#1f3b5a]"
              : "border-gray-300 bg-white text-gray-500"
          }`}
        >
          Target
        </button>
        <button
          type="button"
          onClick={() => setShowBand((previous) => !previous)}
          className={`rounded-full border px-2 py-1 text-[10px] font-medium transition ${
            showBand
              ? "border-[#7aa8d3]/40 bg-[#7aa8d3]/10 text-[#355a7c]"
              : "border-gray-300 bg-white text-gray-500"
          }`}
        >
          Healthy band
        </button>
      </div>
      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="mt-3 h-56 w-full"
        role="img"
        aria-label="Line chart for trend visualization"
      >
        <defs>
          <linearGradient id="lineAreaGradient" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#2f8f64" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#2f8f64" stopOpacity="0.05" />
          </linearGradient>
        </defs>

        {showBand ? (
          <rect
            x={leftPad}
            y={Math.max(topPad, bandTopY)}
            width={chartWidth}
            height={Math.max(6, bandBottomY - bandTopY)}
            fill="#7aa8d3"
            opacity={0.14}
            rx={6}
          />
        ) : null}
        {showTarget ? (
          <>
            <line
              x1={leftPad}
              y1={targetY}
              x2={leftPad + chartWidth}
              y2={targetY}
              stroke="#1f3b5a"
              strokeDasharray="4 4"
              strokeWidth="1.5"
            />
            <text x={leftPad + 2} y={Math.max(12, targetY - 6)} className="fill-[#1f3b5a] text-[10px]">
              Target {formatDeNumber(effectiveTarget)}
              {valueSuffix}
            </text>
          </>
        ) : null}

        {showSeries ? (
          <>
            <polygon points={areaPath} fill="url(#lineAreaGradient)" />
            <polyline
              fill="none"
              stroke="#2f8f64"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
              points={points}
              style={{ filter: "drop-shadow(0 0 8px rgba(47,143,100,0.35))" }}
            />
          </>
        ) : null}

        {data.map((item, index) => {
          const x = leftPad + (index / Math.max(data.length - 1, 1)) * chartWidth;
          const y = topPad + ((maxValue - item.value) / range) * chartHeight;
          return (
            <g key={item.label}>
              {showSeries ? (
                <circle
                  cx={x}
                  cy={y}
                  r={6}
                  fill="#2f8f64"
                  className="cursor-pointer"
                  style={{
                    filter:
                      hovered?.label === item.label
                        ? "drop-shadow(0 0 8px rgba(47,143,100,0.65))"
                        : "none",
                  }}
                  onMouseEnter={() => setHovered(item)}
                  onMouseLeave={() => setHovered(null)}
                />
              ) : null}
              <text x={x} y={height - 8} textAnchor="middle" className="fill-gray-500 text-[10px]">
                {item.label}
              </text>
            </g>
          );
        })}
      </svg>
      {hovered ? (
        <div className="absolute right-4 top-4 rounded-lg border border-white/20 bg-gray-900/95 px-3 py-2 text-xs text-white shadow-lg">
          <p className="font-semibold">{hovered.label}</p>
          <p>
            Value: {formatDeNumber(hovered.value)}
            {valueSuffix}
          </p>
          <p>
            Delta vs target:{" "}
            <span className={hovered.value >= effectiveTarget ? "text-green-300" : "text-red-300"}>
              {hovered.value >= effectiveTarget ? "+" : ""}
              {formatDeNumber(hovered.value - effectiveTarget)}
              {valueSuffix}
            </span>
          </p>
          <p className="text-[11px] text-gray-300">
            {hovered.value >= effectiveTarget ? "On track or above target" : "Below expected level"}
          </p>
        </div>
      ) : null}
    </div>
  );
}
