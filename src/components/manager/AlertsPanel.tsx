"use client";

import { useMemo, useState } from "react";

export type ManagerAlert = {
  id: string;
  title: string;
  description: string;
  relatedInitiativeId: string;
  category: "participation" | "budget" | "satisfaction";
  severity: "low" | "medium" | "high";
};

type AlertsPanelProps = {
  alerts: ManagerAlert[];
  onOpenInitiative: (initiativeId: string) => void;
};

export function AlertsPanel({ alerts, onOpenInitiative }: AlertsPanelProps) {
  const [emailEnabled, setEmailEnabled] = useState(true);
  const [acknowledged, setAcknowledged] = useState<string[]>([]);
  const [activeCategory, setActiveCategory] = useState<
    "all" | "participation" | "budget" | "satisfaction"
  >("all");
  const [showHistory, setShowHistory] = useState(false);

  const unacknowledgedAlerts = useMemo(
    () => alerts.filter((alert) => !acknowledged.includes(alert.id)),
    [alerts, acknowledged],
  );
  const visibleAlerts = useMemo(
    () =>
      unacknowledgedAlerts.filter(
        (alert) => activeCategory === "all" || alert.category === activeCategory,
      ),
    [activeCategory, unacknowledgedAlerts],
  );
  const acknowledgedAlerts = useMemo(
    () => alerts.filter((alert) => acknowledged.includes(alert.id)),
    [acknowledged, alerts],
  );

  return (
    <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm transition hover:shadow-md">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm font-semibold text-gray-900">Notifications & Alerts</p>
          <p className="text-xs text-gray-600">
            FR4 demo alerts for unusual trends. Updates with current filters.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <label className="text-xs text-gray-600">Email alerts</label>
          <button
            type="button"
            onClick={() => setEmailEnabled((previous) => !previous)}
            className={`relative h-6 w-11 rounded-full transition-colors ${
              emailEnabled ? "bg-[#2f8f64]" : "bg-gray-300"
            }`}
            aria-label="Toggle email alerts"
          >
            <span
              className={`absolute left-0.5 top-0.5 h-5 w-5 rounded-full bg-white transition-transform ${
                emailEnabled ? "translate-x-5" : ""
              }`}
            />
          </button>
          <button
            type="button"
            onClick={() =>
              alert(
                emailEnabled
                  ? "Demo mode: email alert dispatch is configured but not implemented."
                  : "Enable email alerts first to test email notification flow.",
              )
            }
            className="rounded-md border border-gray-300 px-2 py-1 text-xs text-gray-700 transition hover:bg-gray-50"
          >
            Test Email
          </button>
        </div>
      </div>

      <div className="mt-3 flex flex-wrap items-center gap-2">
        {(["all", "participation", "budget", "satisfaction"] as const).map((category) => (
          <button
            key={category}
            type="button"
            onClick={() => setActiveCategory(category)}
            className={`rounded-full border px-2 py-1 text-[11px] font-medium ${
              activeCategory === category
                ? "border-[#1f3b5a] bg-[#1f3b5a] text-white"
                : "border-gray-300 bg-white text-gray-700 hover:bg-gray-50"
            }`}
          >
            {category === "all" ? "All Alerts" : category}
          </button>
        ))}
        <button
          type="button"
          onClick={() =>
            setAcknowledged((previous) => [
              ...new Set([...previous, ...visibleAlerts.map((item) => item.id)]),
            ])
          }
          disabled={visibleAlerts.length === 0}
          className="rounded-md border border-gray-300 px-2 py-1 text-[11px] text-gray-700 hover:bg-gray-50 disabled:opacity-50"
        >
          Acknowledge all visible
        </button>
      </div>

      {visibleAlerts.length === 0 ? (
        <p className="mt-4 rounded-md bg-green-50 p-3 text-sm text-green-700">
          No active alerts for the selected filters.
        </p>
      ) : (
        <div className="mt-4 space-y-2">
          {visibleAlerts.map((alertItem) => (
            <div
              key={alertItem.id}
              className="rounded-md border border-amber-200 bg-amber-50 p-3"
            >
              <div className="flex items-center justify-between gap-2">
                <p className="text-sm font-semibold text-amber-900">{alertItem.title}</p>
                <div className="flex gap-1">
                  <span className="rounded-full bg-white px-2 py-0.5 text-[10px] uppercase text-amber-900">
                    {alertItem.category}
                  </span>
                  <span
                    className={`rounded-full px-2 py-0.5 text-[10px] uppercase ${
                      alertItem.severity === "high"
                        ? "bg-red-100 text-red-700"
                        : alertItem.severity === "medium"
                          ? "bg-orange-100 text-orange-700"
                          : "bg-yellow-100 text-yellow-700"
                    }`}
                  >
                    {alertItem.severity}
                  </span>
                </div>
              </div>
              <p className="mt-1 text-xs text-amber-800">{alertItem.description}</p>
              <div className="mt-2 flex gap-2">
                <button
                  type="button"
                  onClick={() => onOpenInitiative(alertItem.relatedInitiativeId)}
                  className="rounded-md border border-[#1f3b5a] px-2 py-1 text-xs text-[#1f3b5a] transition hover:bg-[#1f3b5a] hover:text-white"
                >
                  Open Initiative
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setAcknowledged((previous) => [...previous, alertItem.id])
                  }
                  className="rounded-md border border-gray-300 px-2 py-1 text-xs text-gray-700 transition hover:bg-gray-50"
                >
                  Acknowledge
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      <div className="mt-4 border-t border-gray-200 pt-3">
        <button
          type="button"
          onClick={() => setShowHistory((previous) => !previous)}
          className="text-xs font-medium text-gray-700 underline-offset-2 hover:underline"
        >
          {showHistory ? "Hide acknowledged history" : "Show acknowledged history"}
        </button>
        {showHistory ? (
          <div className="mt-2 space-y-2">
            {acknowledgedAlerts.length === 0 ? (
              <p className="text-xs text-gray-500">No acknowledged alerts yet.</p>
            ) : (
              acknowledgedAlerts.map((alertItem) => (
                <div key={alertItem.id} className="rounded-md border border-gray-200 bg-gray-50 p-2">
                  <p className="text-xs font-medium text-gray-800">{alertItem.title}</p>
                  <p className="text-[11px] text-gray-600">{alertItem.description}</p>
                </div>
              ))
            )}
          </div>
        ) : null}
      </div>
    </div>
  );
}
