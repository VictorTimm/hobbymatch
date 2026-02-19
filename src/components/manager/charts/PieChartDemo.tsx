import { useMemo, useState } from "react";
import type { BudgetSlice } from "@/components/manager/types";

type PieChartDemoProps = {
  title: string;
  data: BudgetSlice[];
};

const colors = ["#1f3b5a", "#2f8f64", "#7aa8d3", "#8bbf9f"];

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

export function PieChartDemo({ title, data }: PieChartDemoProps) {
  const [hovered, setHovered] = useState<BudgetSlice | null>(null);
  const total = useMemo(
    () => data.reduce((sum, slice) => sum + slice.value, 0),
    [data],
  );
  const slicesWithAngles = useMemo(() => {
    const seeded = {
      cumulative: 0,
      slices: [] as Array<BudgetSlice & { startAngle: number; endAngle: number }>,
    };

    return data.reduce((accumulator, slice) => {
      const startAngle = (accumulator.cumulative / total) * 360;
      const nextCumulative = accumulator.cumulative + slice.value;
      const endAngle = (nextCumulative / total) * 360;
      return {
        cumulative: nextCumulative,
        slices: [...accumulator.slices, { ...slice, startAngle, endAngle }],
      };
    }, seeded).slices;
  }, [data, total]);

  return (
    <div className="relative rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
      <h3 className="text-sm font-semibold text-gray-900">{title}</h3>
      <div className="mt-3 flex flex-col gap-3 sm:flex-row sm:items-center">
        <svg
          viewBox="0 0 220 220"
          className="h-52 w-full max-w-[260px]"
          role="img"
          aria-label="Pie chart for budget allocation"
        >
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
                fill={colors[index % colors.length]}
                className="cursor-pointer transition-opacity hover:opacity-85"
                onMouseEnter={() => setHovered(slice)}
                onMouseLeave={() => setHovered(null)}
              />
            );
          })}
        </svg>

        <div className="space-y-2">
          {data.map((slice, index) => (
            <div key={slice.label} className="flex items-center gap-2 text-xs text-gray-700">
              <span
                className="h-3 w-3 rounded-sm"
                style={{ backgroundColor: colors[index % colors.length] }}
              />
              <span>{slice.label}</span>
            </div>
          ))}
        </div>
      </div>
      {hovered ? (
        <div className="absolute right-4 top-4 rounded-md bg-gray-900 px-2 py-1 text-xs text-white">
          {hovered.label}: ${hovered.value.toLocaleString()}
        </div>
      ) : null}
    </div>
  );
}
