import { useMemo, useState } from "react";
import { formatDeNumber } from "@/components/manager/format";
import type { ParticipationPoint } from "@/components/manager/types";

type BarChartDemoProps = {
  title: string;
  data: ParticipationPoint[];
  benchmark?: number;
  benchmarkLabel?: string;
};

export function BarChartDemo({
  title,
  data,
  benchmark,
  benchmarkLabel = "Benchmark",
}: BarChartDemoProps) {
  const [hovered, setHovered] = useState<ParticipationPoint | null>(null);
  const [hiddenLabels, setHiddenLabels] = useState<string[]>([]);
  const maxValue = useMemo(
    () => Math.max(...data.map((item) => item.participants), 1),
    [data],
  );
  const average = useMemo(
    () =>
      Math.round(
        data.reduce((total, item) => total + item.participants, 0) /
          Math.max(data.length, 1),
      ),
    [data],
  );
  const activeData = useMemo(
    () => data.filter((item) => !hiddenLabels.includes(item.label)),
    [data, hiddenLabels],
  );
  const effectiveBenchmark = benchmark ?? average;

  const chartHeight = 180;
  const barWidth = 56;
  const gap = 20;
  const leftPad = 16;
  const benchmarkY = 200 - (effectiveBenchmark / maxValue) * chartHeight;
  const chartEndX = leftPad + data.length * (barWidth + gap) - gap + 4;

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
      <div className="mt-2 flex flex-wrap gap-2">
        {data.map((item) => {
          const active = !hiddenLabels.includes(item.label);
          return (
            <button
              key={item.label}
              type="button"
              onClick={() => toggleLabel(item.label)}
              className={`rounded-full border px-2 py-1 text-[10px] font-medium transition ${
                active
                  ? "border-[#1f3b5a]/40 bg-[#1f3b5a]/10 text-[#1f3b5a]"
                  : "border-gray-300 bg-white text-gray-500"
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </div>
      <div className="mt-2 inline-flex rounded-full border border-[#5f7184]/30 bg-[#5f7184]/8 px-2 py-1 text-[10px] font-medium text-[#4c6177]">
        {benchmarkLabel}: {formatDeNumber(effectiveBenchmark)}
      </div>
      <svg
        viewBox="0 0 420 220"
        className="mt-3 h-56 w-full"
        role="img"
        aria-label="Bar chart for participation metrics"
      >
        <line
          x1={leftPad - 4}
          y1={benchmarkY}
          x2={chartEndX}
          y2={benchmarkY}
          stroke="#7c8fa4"
          strokeDasharray="5 5"
          strokeWidth="1.5"
        />

        {data.map((item, index) => {
          const height = (item.participants / maxValue) * chartHeight;
          const x = leftPad + index * (barWidth + gap);
          const y = 200 - height;
          const isHidden = hiddenLabels.includes(item.label);
          return (
            <g key={item.label}>
              <rect
                x={x}
                y={y}
                width={barWidth}
                height={height}
                rx={8}
                fill="#1f3b5a"
                className={`transition-all duration-300 ${
                  isHidden ? "opacity-10" : "cursor-pointer opacity-95 hover:opacity-100"
                }`}
                style={{
                  filter: hovered?.label === item.label ? "drop-shadow(0 0 10px rgba(47,143,100,0.45))" : "none",
                }}
                onMouseEnter={() => setHovered(item)}
                onMouseLeave={() => setHovered(null)}
              />
              <text
                x={x + barWidth / 2}
                y={212}
                textAnchor="middle"
                className={`text-[10px] ${isHidden ? "fill-gray-400" : "fill-gray-600"}`}
              >
                {item.label}
              </text>
            </g>
          );
        })}
      </svg>
      {hovered ? (
        <div className="absolute right-4 top-4 rounded-lg border border-white/20 bg-gray-900/95 px-3 py-2 text-xs text-white shadow-lg">
          <p className="font-semibold">{hovered.label}</p>
          <p>Participants: {formatDeNumber(hovered.participants)}</p>
          <p>
            Delta vs benchmark:{" "}
            <span className={hovered.participants >= effectiveBenchmark ? "text-green-300" : "text-red-300"}>
              {hovered.participants >= effectiveBenchmark ? "+" : ""}
              {formatDeNumber(hovered.participants - effectiveBenchmark)}
            </span>
          </p>
          <p className="text-[11px] text-gray-300">
            {hovered.participants >= effectiveBenchmark
              ? "Above target participation"
              : "Below target participation"}
          </p>
        </div>
      ) : null}
      {activeData.length === 0 ? (
        <p className="mt-2 text-xs text-gray-500">Enable at least one category in the legend.</p>
      ) : null}
    </div>
  );
}
