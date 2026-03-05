import { useMemo, useState } from "react";
import { formatDeCurrencyLike, formatDeNumber } from "@/components/manager/format";
import type { BudgetSlice } from "@/components/manager/types";

type PieChartDemoProps = {
  title: string;
  data: BudgetSlice[];
  benchmarkShare?: number;
};

const colors = [
  { start: "#1f3b5a", end: "#2e547f" },
  { start: "#2f8f64", end: "#45b986" },
  { start: "#7aa8d3", end: "#9ec1e4" },
  { start: "#8bbf9f", end: "#acd0ba" },
];

function polarToCartesian(
  centerX: number,
  centerY: number,
  radius: number,
  angleInDegrees: number,
) {
  const angleInRadians = ((angleInDegrees - 90) * Math.PI) / 180;
  return {
    x: centerX + radius * Math.cos(angleInRadians),
    y: centerY + radius * Math.sin(angleInRadians),
  };
}

function describeArc(
  centerX: number,
  centerY: number,
  radius: number,
  startAngle: number,
  endAngle: number,
) {
  const start = polarToCartesian(centerX, centerY, radius, endAngle);
  const end = polarToCartesian(centerX, centerY, radius, startAngle);
  const largeArcFlag = endAngle - startAngle <= 180 ? "0" : "1";
  return `M ${centerX} ${centerY} L ${start.x} ${start.y} A ${radius} ${radius} 0 ${largeArcFlag} 0 ${end.x} ${end.y} Z`;
}

export function PieChartDemo({ title, data, benchmarkShare = 25 }: PieChartDemoProps) {
  const [hovered, setHovered] = useState<BudgetSlice | null>(null);
  const [hiddenLabels, setHiddenLabels] = useState<string[]>([]);
  const total = useMemo(
    () => data.reduce((sum, slice) => sum + slice.value, 0),
    [data],
  );
  const visibleData = useMemo(
    () => data.filter((slice) => !hiddenLabels.includes(slice.label)),
    [data, hiddenLabels],
  );
  const visibleTotal = useMemo(
    () => visibleData.reduce((sum, slice) => sum + slice.value, 0),
    [visibleData],
  );
  const slicesWithAngles = useMemo(() => {
    const sourceData = visibleData.length > 0 ? visibleData : data;
    const sourceTotal =
      visibleData.length > 0 ? visibleTotal : data.reduce((sum, item) => sum + item.value, 0);
    const seeded = {
      cumulative: 0,
      slices: [] as Array<BudgetSlice & { startAngle: number; endAngle: number }>,
    };

    return sourceData.reduce((accumulator, slice) => {
      const startAngle = (accumulator.cumulative / sourceTotal) * 360;
      const nextCumulative = accumulator.cumulative + slice.value;
      const endAngle = (nextCumulative / sourceTotal) * 360;
      return {
        cumulative: nextCumulative,
        slices: [...accumulator.slices, { ...slice, startAngle, endAngle }],
      };
    }, seeded).slices;
  }, [data, visibleData, visibleTotal]);

  const toggleLabel = (label: string) => {
    setHiddenLabels((previous) =>
      previous.includes(label)
        ? previous.filter((item) => item !== label)
        : [...previous, label],
    );
  };

  return (
    <div className="relative rounded-xl border border-gray-200 bg-white p-4 shadow-sm transition hover:shadow-md">
      <h3 className="text-sm font-semibold text-gray-900">{title}</h3>
      <div className="mt-3 flex flex-col gap-3 sm:flex-row sm:items-center">
        <svg
          viewBox="0 0 220 220"
          className="h-52 w-full max-w-[260px]"
          role="img"
          aria-label="Pie chart for budget allocation"
        >
          <defs>
            {colors.map((color, index) => (
              <linearGradient
                key={index}
                id={`pieGrad${index}`}
                x1="0%"
                y1="0%"
                x2="100%"
                y2="100%"
              >
                <stop offset="0%" stopColor={color.start} />
                <stop offset="100%" stopColor={color.end} />
              </linearGradient>
            ))}
          </defs>
          {slicesWithAngles.map((slice, index) => {
            const path = describeArc(
              110,
              110,
              88,
              slice.startAngle,
              slice.endAngle,
            );

            return (
              <path
                key={slice.label}
                d={path}
                fill={`url(#pieGrad${index % colors.length})`}
                className="cursor-pointer transition-all duration-300 hover:opacity-90"
                style={{
                  filter:
                    hovered?.label === slice.label
                      ? "drop-shadow(0 0 10px rgba(47,143,100,0.35))"
                      : "none",
                  transform:
                    hovered?.label === slice.label ? "scale(1.02)" : "scale(1)",
                  transformOrigin: "110px 110px",
                }}
                onMouseEnter={() => setHovered(slice)}
                onMouseLeave={() => setHovered(null)}
              />
            );
          })}
        </svg>

        <div className="space-y-2">
          {data.map((slice, index) => (
            <button
              key={slice.label}
              type="button"
              onClick={() => toggleLabel(slice.label)}
              className={`flex items-center gap-2 rounded-md border px-2 py-1 text-left text-xs transition ${
                hiddenLabels.includes(slice.label)
                  ? "border-gray-300 bg-white text-gray-500"
                  : "border-gray-200 bg-gray-50 text-gray-800 hover:bg-gray-100"
              }`}
            >
              <span
                className="h-3 w-3 rounded-sm"
                style={{ background: `linear-gradient(135deg, ${colors[index % colors.length].start}, ${colors[index % colors.length].end})` }}
              />
              <span className="min-w-28">{slice.label}</span>
              <span className="text-[10px] text-gray-500">
                {formatDeNumber(Math.round((slice.value / Math.max(total, 1)) * 100))}%
              </span>
            </button>
          ))}
        </div>
      </div>
      {hovered ? (
        <div className="absolute right-4 top-4 rounded-lg border border-white/20 bg-gray-900/95 px-3 py-2 text-xs text-white shadow-lg">
          <p className="font-semibold">{hovered.label}</p>
          <p>Amount: {formatDeCurrencyLike(hovered.value)}</p>
          <p>
            Share: {formatDeNumber(Math.round((hovered.value / Math.max(total, 1)) * 100))}%
          </p>
          <p>
            Delta vs benchmark:{" "}
            <span
              className={
                hovered.value / Math.max(total, 1) >= benchmarkShare / 100
                  ? "text-amber-300"
                  : "text-green-300"
              }
            >
              {formatDeNumber(
                Math.round((hovered.value / Math.max(total, 1)) * 100 - benchmarkShare),
              )}
              pp
            </span>
          </p>
        </div>
      ) : null}
      <p className="mt-2 text-xs text-gray-500">
        Benchmark share: {formatDeNumber(benchmarkShare)}% per category
      </p>
    </div>
  );
}
