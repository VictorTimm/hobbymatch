"use client";

import { useMemo, useState } from "react";
import { ExportControls } from "@/components/manager/ExportControls";

export default function ManagerReportsPage() {
  const [scope, setScope] = useState<
    "current-page" | "dashboard-snapshot" | "initiative-summary"
  >("current-page");

  const payloadItems = useMemo(() => {
    if (scope === "current-page") {
      return [
        "Export metadata (timestamp, manager view context)",
        "Visible report controls and selected scope",
        "Current page summary notes",
      ];
    }
    if (scope === "dashboard-snapshot") {
      return [
        "KPI cards (participants, budget, satisfaction, activities)",
        "Dashboard charts (bar/line/pie) as shown",
        "Selected filter context attached to report header",
      ];
    }
    return [
      "Initiative-level participant and trend data",
      "Allocated vs spent budget breakdown",
      "Satisfaction score and initiative notes",
    ];
  }, [scope]);

  return (
    <section className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Reports</h1>
        <p className="text-sm text-gray-700">
          Export and reporting controls for management insights.
        </p>
      </div>

      <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm transition hover:shadow-md">
        <label className="text-xs font-medium text-gray-600">Export Scope</label>
        <select
          value={scope}
          onChange={(event) =>
            setScope(event.target.value as "current-page" | "dashboard-snapshot" | "initiative-summary")
          }
          className="mt-1 block w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 outline-none ring-offset-1 transition focus:border-[#1f3b5a] focus:ring-2 focus:ring-[#1f3b5a]/20 sm:w-80"
        >
          <option value="current-page">Current page</option>
          <option value="dashboard-snapshot">Dashboard snapshot</option>
          <option value="initiative-summary">Initiative summary</option>
        </select>
      </div>

      <ExportControls scopeLabel={scope} filtersLabel="local page state" />

      <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm transition hover:shadow-md">
        <p className="text-sm font-semibold text-gray-900">Export Payload Preview</p>
        <p className="mt-1 text-xs text-gray-700">
          The selected export will include the following sections:
        </p>
        <ul className="mt-3 space-y-2">
          {payloadItems.map((item) => (
            <li key={item} className="rounded-md bg-gray-50 p-2 text-xs text-gray-700">
              {item}
            </li>
          ))}
        </ul>
      </div>

      <div className="rounded-xl border border-gray-200 bg-white p-4 text-sm text-gray-700 shadow-sm">
        This page contains FR3 controls as a dedicated destination from the sidebar.
      </div>
    </section>
  );
}
