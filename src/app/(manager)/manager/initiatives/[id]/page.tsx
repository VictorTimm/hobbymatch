"use client";

import { useParams, useRouter, useSearchParams } from "next/navigation";
import { LineChartDemo } from "@/components/manager/charts/LineChartDemo";
import { getInitiativeDrilldownData } from "@/components/manager/data";
import { ExportControls } from "@/components/manager/ExportControls";
import { formatDeCurrencyLike, formatDeNumber } from "@/components/manager/format";
import type { InitiativeType, TimePeriod } from "@/components/manager/types";

export default function InitiativeDrilldownPage() {
  const params = useParams();
  const router = useRouter();
  const searchParams = useSearchParams();

  const initiativeId = params.id as string;
  const rawTimePeriod = searchParams.get("timePeriod");
  const rawInitiativeType = searchParams.get("initiativeType");
  const timePeriod: TimePeriod =
    rawTimePeriod === "weekly" || rawTimePeriod === "quarterly"
      ? rawTimePeriod
      : "monthly";
  const initiativeType: InitiativeType =
    rawInitiativeType === "hr-driven" || rawInitiativeType === "employee-initiated"
      ? rawInitiativeType
      : "all";

  const drilldown = getInitiativeDrilldownData(
    initiativeId,
    timePeriod,
    initiativeType,
  );

  if (!drilldown) {
    return (
      <section className="space-y-4">
        <h1 className="text-2xl font-bold text-gray-900">Initiative not found</h1>
        <button
          type="button"
          onClick={() => router.push(`/manager?timePeriod=${timePeriod}&initiativeType=${initiativeType}`)}
          className="rounded-md border border-[#1f3b5a] px-3 py-2 text-sm text-[#1f3b5a]"
        >
          Back to Dashboard
        </button>
      </section>
    );
  }

  const spentPercent = Math.round(
    (drilldown.budgetSpent / Math.max(drilldown.budgetAllocated, 1)) * 100,
  );
  const status =
    spentPercent > 95 || drilldown.satisfactionScore < 75
      ? "at-risk"
      : spentPercent > 85 || drilldown.satisfactionScore < 80
        ? "watch"
        : "healthy";
  const statusClass =
    status === "healthy"
      ? "bg-green-100 text-green-700"
      : status === "watch"
        ? "bg-amber-100 text-amber-700"
        : "bg-red-100 text-red-700";

  return (
    <section className="space-y-6">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">{drilldown.initiative.name}</h1>
          <p className="text-sm text-gray-600">{drilldown.initiative.owner}</p>
          <p className="mt-1 text-xs text-gray-600">
            Filters: {timePeriod}, {initiativeType}
          </p>
        </div>
        <span className={`rounded-full px-2 py-1 text-xs font-semibold uppercase ${statusClass}`}>
          {status}
        </span>
        <button
          type="button"
          onClick={() =>
            router.push(
              `/manager?timePeriod=${timePeriod}&initiativeType=${initiativeType}`,
            )
          }
          className="rounded-md border border-[#1f3b5a] px-3 py-2 text-sm text-[#1f3b5a] transition hover:bg-[#1f3b5a] hover:text-white"
        >
          Back to Dashboard
        </button>
      </div>

      <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm transition hover:shadow-md">
        <p className="text-sm font-semibold text-gray-900">Initiative Actions</p>
        <div className="mt-3 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => alert("Demo action: initiative flagged for management review.")}
            className="rounded-md border border-gray-300 px-3 py-2 text-xs text-gray-700 hover:bg-gray-50"
          >
            Flag for review
          </button>
          <button
            type="button"
            onClick={() => alert("Demo action: update request sent to initiative owner.")}
            className="rounded-md border border-gray-300 px-3 py-2 text-xs text-gray-700 hover:bg-gray-50"
          >
            Request update
          </button>
          <button
            type="button"
            onClick={async () => {
              const summary = `${drilldown.initiative.name}: ${formatDeNumber(
                drilldown.participants,
              )} participants, ${formatDeNumber(
                drilldown.satisfactionScore,
              )}% satisfaction, ${formatDeCurrencyLike(drilldown.budgetSpent)} spent.`;
              if (navigator.clipboard) {
                await navigator.clipboard.writeText(summary);
                alert("Summary copied to clipboard.");
              } else {
                alert(summary);
              }
            }}
            className="rounded-md border border-[#1f3b5a] px-3 py-2 text-xs text-[#1f3b5a] hover:bg-[#1f3b5a] hover:text-white"
          >
            Share summary
          </button>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm transition hover:shadow-md">
          <p className="text-sm font-medium text-gray-600">Participant Count</p>
          <p className="mt-2 text-2xl font-bold text-gray-900">
            {formatDeNumber(drilldown.participants)}
          </p>
          <p className="mt-1 text-xs text-gray-600">Current filtered initiative total</p>
        </div>
        <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm transition hover:shadow-md">
          <p className="text-sm font-medium text-gray-600">Budget Allocated vs Spent</p>
          <p className="mt-2 text-xl font-bold text-gray-900">
            {formatDeCurrencyLike(drilldown.budgetSpent)} / {formatDeCurrencyLike(drilldown.budgetAllocated)}
          </p>
          <p className="mt-1 text-xs text-gray-600">{formatDeNumber(spentPercent)}% utilized</p>
        </div>
        <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm transition hover:shadow-md">
          <p className="text-sm font-medium text-gray-600">Satisfaction Score</p>
          <p className="mt-2 text-2xl font-bold text-gray-900">
            {formatDeNumber(drilldown.satisfactionScore)}%
          </p>
          <p className="mt-1 text-xs text-gray-600">Initiative-level feedback average</p>
        </div>
      </div>

      <ExportControls
        scopeLabel={`initiative ${drilldown.initiative.name}`}
        filtersLabel={`${timePeriod}, ${initiativeType}`}
      />

      <LineChartDemo
        title="Participant Trend (Drill-Down)"
        data={drilldown.participantTrend}
        valueSuffix=""
        targetValue={drilldown.participants}
        healthyBand={{
          min: Math.round(drilldown.participants * 0.9),
          max: Math.round(drilldown.participants * 1.08),
        }}
      />

      <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm transition hover:shadow-md">
        <h2 className="text-sm font-semibold text-gray-900">Initiative Notes</h2>
        <ul className="mt-3 space-y-2 text-sm text-gray-700">
          {drilldown.initiative.notes.map((note) => (
            <li key={note} className="rounded-md bg-gray-50 p-2">
              {note}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
