"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import {
  getEmployeeInitiativeAnalytics,
  hrInitiativeCatalog,
  type InitiativeGroup,
} from "@/components/manager/data";
import { InitiativeGroupFilter } from "@/components/manager/InitiativeGroupFilter";
import { EmployeeInitiativeCard } from "@/components/manager/EmployeeInitiativeCard";
import { CreateInitiativePanel } from "@/components/manager/CreateInitiativePanel";
import { CompanyChallengeMonitorPanel } from "@/components/manager/CompanyChallengeMonitorPanel";
import { formatDeCurrencyLike, formatDeNumber } from "@/components/manager/format";

export default function ManagerInitiativesPage() {
  const router = useRouter();
  const [activeGroup, setActiveGroup] = useState<InitiativeGroup>("hr");
  const employeeInitiatives = useMemo(() => getEmployeeInitiativeAnalytics(), []);
  const employeeTotals = useMemo(() => {
    const participants = employeeInitiatives.reduce((sum, item) => sum + item.participants, 0);
    const averageEngagement = Math.round(
      employeeInitiatives.reduce((sum, item) => sum + item.engagementRate, 0) /
        Math.max(employeeInitiatives.length, 1),
    );
    const totalBudget = employeeInitiatives.reduce((sum, item) => sum + item.budgetSpent, 0);
    return { participants, averageEngagement, totalBudget };
  }, [employeeInitiatives]);

  return (
    <section className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Initiatives</h1>
        <p className="text-sm text-gray-700">
          Manage HR initiatives, company challenges, and employee-created initiatives in one place.
        </p>
      </div>

      <InitiativeGroupFilter activeGroup={activeGroup} onChange={setActiveGroup} />

      <div className="grid gap-4 xl:grid-cols-3">
        <div className="space-y-4 xl:col-span-2">
          {activeGroup === "hr" ? (
            <div className="space-y-3 rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
              <h2 className="text-sm font-semibold text-gray-900">HR Initiatives</h2>
              <p className="text-xs text-gray-600">
                HR-led initiatives with manager drill-down access.
              </p>
              <div className="grid gap-3 md:grid-cols-2">
                {hrInitiativeCatalog.map((initiative) => (
                  <button
                    key={initiative.id}
                    type="button"
                    onClick={() =>
                      router.push(
                        `/manager/initiatives/${initiative.id}?timePeriod=monthly&initiativeType=hr-driven`,
                      )
                    }
                    className="rounded-xl border border-gray-200 bg-white p-4 text-left shadow-sm transition hover:border-[#1f3b5a]/40 hover:shadow-md"
                  >
                    <p className="text-sm font-semibold text-gray-900">{initiative.name}</p>
                    <p className="mt-1 text-xs text-gray-600">{initiative.owner}</p>
                    <p className="mt-3 text-xs text-[#1f3b5a]">Open detailed insights</p>
                  </button>
                ))}
              </div>
            </div>
          ) : null}

          {activeGroup === "company-challenge" ? (
            <CompanyChallengeMonitorPanel
              onOpenChallenge={() =>
                router.push("/company-challenge")
              }
            />
          ) : null}

          {activeGroup === "employee" ? (
            <div className="space-y-4">
              <div className="grid gap-2 sm:grid-cols-3">
                <div className="rounded-md border border-gray-200 bg-white p-3 shadow-sm">
                  <p className="text-xs text-gray-600">Total Participants/Members</p>
                  <p className="text-lg font-semibold text-gray-900">
                    {formatDeNumber(employeeTotals.participants)}
                  </p>
                </div>
                <div className="rounded-md border border-gray-200 bg-white p-3 shadow-sm">
                  <p className="text-xs text-gray-600">Avg. Engagement</p>
                  <p className="text-lg font-semibold text-gray-900">
                    {formatDeNumber(employeeTotals.averageEngagement)}%
                  </p>
                </div>
                <div className="rounded-md border border-gray-200 bg-white p-3 shadow-sm">
                  <p className="text-xs text-gray-600">Budget Spent (Total)</p>
                  <p className="text-lg font-semibold text-gray-900">
                    {formatDeCurrencyLike(employeeTotals.totalBudget)}
                  </p>
                </div>
              </div>

              <div className="grid gap-3 md:grid-cols-2">
                {employeeInitiatives.map((item) => (
                  <EmployeeInitiativeCard
                    key={item.id}
                    item={item}
                    onOpenDetails={(initiativeId) =>
                      router.push(
                        `/manager/initiatives/${initiativeId}?timePeriod=monthly&initiativeType=employee-initiated`,
                      )
                    }
                    onFlag={(title) =>
                      alert(`Demo mode: "${title}" flagged for manager review.`)
                    }
                    onRequestUpdate={(title) =>
                      alert(`Demo mode: update requested from owner for "${title}".`)
                    }
                  />
                ))}
              </div>
            </div>
          ) : null}
        </div>

        <div className="xl:sticky xl:top-20 xl:self-start">
          <CreateInitiativePanel />
        </div>
      </div>
    </section>
  );
}
