import { useMemo, useState } from "react";
import type { ParticipationPoint } from "@/components/manager/types";

type BarChartDemoProps = {
  title: string;
  data: ParticipationPoint[];
};

export function BarChartDemo({ title, data }: BarChartDemoProps) {
  const [hovered, setHovered] = useState<ParticipationPoint | null>(null);
  const maxValue = useMemo(
    () => Math.max(...data.map((item) => item.participants), 1),
    [data],
  );

  const chartHeight = 180;
  const barWidth = 56;
  const gap = 20;
  const leftPad = 16;

  return (
    <div className="relative rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
      <h3 className="text-sm font-semibold text-gray-900">{title}</h3>
      <svg
        viewBox="0 0 420 220"
        className="mt-3 h-56 w-full"
        role="img"
        aria-label="Bar chart for participation metrics"
      >
        {data.map((item, index) => {
          const height = (item.participants / maxValue) * chartHeight;
          const x = leftPad + index * (barWidth + gap);
          const y = 200 - height;
          return (
            <g key={item.label}>
              <rect
                x={x}
                y={y}
                width={barWidth}
                height={height}
                rx={8}
                className="fill-[#1f3b5a] transition-opacity hover:opacity-85"
                onMouseEnter={() => setHovered(item)}
                onMouseLeave={() => setHovered(null)}
              />
              <text
                x={x + barWidth / 2}
                y={212}
                textAnchor="middle"
                className="fill-gray-500 text-[10px]"
              >
                {item.label}
              </text>
            </g>
          );
        })}
      </svg>
      {hovered ? (
        <div className="absolute right-4 top-4 rounded-md bg-gray-900 px-2 py-1 text-xs text-white">
          {hovered.label}: {hovered.participants} participants
        </div>
      ) : null}
    </div>
  );
}
