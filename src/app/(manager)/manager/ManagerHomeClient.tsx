"use client";

import { useMemo } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { FilterControls } from "@/components/manager/FilterControls";
import { KpiCard } from "@/components/manager/KpiCard";
import { BarChartDemo } from "@/components/manager/charts/BarChartDemo";
import { LineChartDemo } from "@/components/manager/charts/LineChartDemo";
import { PieChartDemo } from "@/components/manager/charts/PieChartDemo";
import {
  analyticsData,
  getChartVisualTargets,
  managerInitiatives,
} from "@/components/manager/data";
import { formatDeCurrencyLike, formatDeNumber } from "@/components/manager/format";
import type { InitiativeType, TimePeriod } from "@/components/manager/types";

export default function ManagerHomeClient() {
  const router = useRouter();
  const searchParams = useSearchParams();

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

  const updateFilters = (
    next: Partial<{ timePeriod: TimePeriod; initiativeType: InitiativeType }>,
  ) => {
    const params = new URLSearchParams(searchParams.toString());
    params.set("timePeriod", next.timePeriod ?? timePeriod);
    params.set("initiativeType", next.initiativeType ?? initiativeType);
    router.replace(`/manager?${params.toString()}`);
  };

  const filteredData = analyticsData[initiativeType][timePeriod];
  const chartTargets = getChartVisualTargets(timePeriod, initiativeType);

  const previousFactor =
    timePeriod === "weekly" ? 0.96 : timePeriod === "monthly" ? 0.92 : 0.89;

  const averageParticipants = useMemo(() => {
    const sum = filteredData.participation.reduce(
      (total, item) => total + item.participants,
      0,
    );
    return Math.round(sum / Math.max(filteredData.participation.length, 1));
  }, [filteredData.participation]);

  const budgetSpend = useMemo(
    () =>
      filteredData.budgetAllocation.reduce((total, slice) => total + slice.value, 0),
    [filteredData.budgetAllocation],
  );

  const satisfaction = useMemo(() => {
    const sum = filteredData.satisfactionTrend.reduce(
      (total, item) => total + item.value,
      0,
    );
    return Math.round(sum / Math.max(filteredData.satisfactionTrend.length, 1));
  }, [filteredData.satisfactionTrend]);

  const previousAverageParticipants = Math.round(averageParticipants * previousFactor);
  const previousBudgetSpend = Math.round(budgetSpend * previousFactor);
  const previousSatisfaction = Math.round(satisfaction * previousFactor);
  const previousActivitiesCreated = Math.round(filteredData.activitiesCreated * previousFactor);

  const avgDelta = averageParticipants - previousAverageParticipants;
  const budgetDelta = budgetSpend - previousBudgetSpend;
  const satisfactionDelta = satisfaction - previousSatisfaction;
  const activitiesDelta = filteredData.activitiesCreated - previousActivitiesCreated;

  return (
    <section className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Good morning, Ava</h1>
        <p className="text-sm text-gray-700">
          Company-wide culture and engagement overview dashboard.
        </p>
      </div>

      <FilterControls
        timePeriod={timePeriod}
        initiativeType={initiativeType}
        onTimePeriodChange={(value) => updateFilters({ timePeriod: value })}
        onInitiativeTypeChange={(value) => updateFilters({ initiativeType: value })}
      />

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <KpiCard
          label="Average Participants / Activity"
          value={formatDeNumber(averageParticipants)}
          subtext={`${timePeriod} ${initiativeType} initiatives`}
          definition="Average number of participants across included initiatives for the selected period and initiative type."
          deltaText={`${avgDelta >= 0 ? "+" : ""}${formatDeNumber(avgDelta)} vs previous`}
          deltaTone={avgDelta > 0 ? "positive" : avgDelta < 0 ? "negative" : "neutral"}
        />
        <KpiCard
          label="Budget Spend"
          value={formatDeCurrencyLike(budgetSpend)}
          subtext="Current filtered view total"
          definition="Total spending for included initiatives in the selected period. Demonstration value for management reporting."
          deltaText={`${budgetDelta >= 0 ? "+" : ""}${formatDeCurrencyLike(budgetDelta)} vs previous`}
          deltaTone={budgetDelta <= 0 ? "positive" : "negative"}
        />
        <KpiCard
          label="Employee Satisfaction"
          value={`${formatDeNumber(satisfaction)}%`}
          subtext="Average from trend data"
          definition="Average satisfaction score derived from trend points for the selected filter set."
          deltaText={`${satisfactionDelta >= 0 ? "+" : ""}${formatDeNumber(
            satisfactionDelta,
          )} pp vs previous`}
          deltaTone={
            satisfactionDelta > 0
              ? "positive"
              : satisfactionDelta < 0
                ? "negative"
                : "neutral"
          }
        />
        <KpiCard
          label="Activities Created"
          value={formatDeNumber(filteredData.activitiesCreated)}
          subtext="Total initiatives in period"
          definition="Count of initiatives created within the selected period and initiative type."
          deltaText={`${activitiesDelta >= 0 ? "+" : ""}${formatDeNumber(
            activitiesDelta,
          )} vs previous`}
          deltaTone={
            activitiesDelta > 0 ? "positive" : activitiesDelta < 0 ? "negative" : "neutral"
          }
        />
      </div>

      <div className="grid gap-4 xl:grid-cols-2">
        <BarChartDemo
          title="Participation by Initiative Category (Bar)"
          data={filteredData.participation}
          benchmark={chartTargets.participationBenchmark}
          benchmarkLabel={chartTargets.benchmarkContext}
        />
        <LineChartDemo
          title="Satisfaction Trend (Line)"
          data={filteredData.satisfactionTrend}
          valueSuffix="%"
          targetValue={chartTargets.satisfactionTarget}
          healthyBand={chartTargets.healthyBand}
        />
      </div>

      <PieChartDemo
        title="Budget Allocation Breakdown (Pie)"
        data={filteredData.budgetAllocation}
        benchmarkShare={chartTargets.budgetShareBenchmark}
      />

      <div id="initiatives" className="space-y-3">
        <h2 className="text-lg font-semibold text-gray-900">Initiatives</h2>
        <p className="text-xs text-gray-600">
          Click an initiative to open FR2 drill-down details with current filters.
        </p>
        <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
          {managerInitiatives.map((initiative) => (
            <button
              key={initiative.id}
              type="button"
              onClick={() =>
                router.push(
                  `/manager/initiatives/${initiative.id}?timePeriod=${timePeriod}&initiativeType=${initiativeType}`,
                )
              }
              className="rounded-xl border border-gray-200 bg-white p-4 text-left shadow-sm transition hover:shadow-md"
            >
              <p className="text-sm font-semibold text-gray-900">{initiative.name}</p>
              <p className="mt-1 text-xs text-gray-600">{initiative.owner}</p>
              <p className="mt-3 text-xs text-[#1f3b5a]">Open detailed insights</p>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

