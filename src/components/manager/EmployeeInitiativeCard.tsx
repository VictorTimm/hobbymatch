"use client";

import type { EmployeeInitiativeAnalytics } from "@/components/manager/data";
import { formatDeCurrencyLike, formatDeNumber } from "@/components/manager/format";

type EmployeeInitiativeCardProps = {
  item: EmployeeInitiativeAnalytics;
  onOpenDetails: (initiativeId: string) => void;
  onFlag: (title: string) => void;
  onRequestUpdate: (title: string) => void;
};

export function EmployeeInitiativeCard({
  item,
  onOpenDetails,
  onFlag,
  onRequestUpdate,
}: EmployeeInitiativeCardProps) {
  const trendTone =
    item.trendDelta > 0 ? "text-green-700 bg-green-50" : item.trendDelta < 0 ? "text-red-700 bg-red-50" : "text-gray-700 bg-gray-100";

  return (
    <article className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm transition hover:shadow-md">
      <div className="flex items-start justify-between gap-2">
        <div>
          <h3 className="text-sm font-semibold text-gray-900">{item.title}</h3>
          <p className="mt-1 text-xs text-gray-600">
            Source: {item.source === "event" ? "Employee Event" : "Employee Community"}
          </p>
        </div>
        <span className={`rounded-full px-2 py-1 text-[10px] font-semibold uppercase ${trendTone}`}>
          {item.trendDelta >= 0 ? "+" : ""}
          {formatDeNumber(item.trendDelta)} trend
        </span>
      </div>

      <div className="mt-3 grid grid-cols-2 gap-2">
        <div className="rounded-md bg-gray-50 p-2">
          <p className="text-[11px] text-gray-600">Participants</p>
          <p className="text-sm font-semibold text-gray-900">{formatDeNumber(item.participants)}</p>
        </div>
        <div className="rounded-md bg-gray-50 p-2">
          <p className="text-[11px] text-gray-600">Engagement</p>
          <p className="text-sm font-semibold text-gray-900">{formatDeNumber(item.engagementRate)}%</p>
        </div>
        <div className="rounded-md bg-gray-50 p-2">
          <p className="text-[11px] text-gray-600">Budget Spent</p>
          <p className="text-sm font-semibold text-gray-900">{formatDeCurrencyLike(item.budgetSpent)}</p>
        </div>
        <div className="rounded-md bg-gray-50 p-2">
          <p className="text-[11px] text-gray-600">Budget Allocated</p>
          <p className="text-sm font-semibold text-gray-900">{formatDeCurrencyLike(item.budgetAllocated)}</p>
        </div>
      </div>

      <div className="mt-3 flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => onOpenDetails(item.drilldownId)}
          className="rounded-md border border-[#1f3b5a] px-2 py-1 text-xs text-[#1f3b5a] transition hover:bg-[#1f3b5a] hover:text-white"
        >
          Open details
        </button>
        <button
          type="button"
          onClick={() => onFlag(item.title)}
          className="rounded-md border border-gray-300 px-2 py-1 text-xs text-gray-700 transition hover:bg-gray-50"
        >
          Flag
        </button>
        <button
          type="button"
          onClick={() => onRequestUpdate(item.title)}
          className="rounded-md border border-gray-300 px-2 py-1 text-xs text-gray-700 transition hover:bg-gray-50"
        >
          Request update
        </button>
      </div>
    </article>
  );
}
