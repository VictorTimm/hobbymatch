"use client";

import { companyChallengeMonitorData } from "@/components/manager/data";
import { formatDeNumber } from "@/components/manager/format";

type CompanyChallengeMonitorPanelProps = {
  onOpenChallenge: () => void;
};

export function CompanyChallengeMonitorPanel({
  onOpenChallenge,
}: CompanyChallengeMonitorPanelProps) {
  return (
    <div className="space-y-4 rounded-xl border border-gray-200 bg-white p-4 shadow-sm transition hover:shadow-md">
      <div>
        <h2 className="text-sm font-semibold text-gray-900">{companyChallengeMonitorData.title}</h2>
        <p className="text-xs text-gray-600">Company challenge monitoring snapshot for managers.</p>
      </div>

      <div className="grid gap-2 sm:grid-cols-3">
        <div className="rounded-md bg-gray-50 p-2">
          <p className="text-[11px] text-gray-600">Team Progress</p>
          <p className="text-base font-semibold text-gray-900">
            {formatDeNumber(companyChallengeMonitorData.teamProgress)}%
          </p>
        </div>
        <div className="rounded-md bg-gray-50 p-2">
          <p className="text-[11px] text-gray-600">Team Rank</p>
          <p className="text-base font-semibold text-gray-900">
            #{formatDeNumber(companyChallengeMonitorData.teamRank)}
          </p>
        </div>
        <div className="rounded-md bg-gray-50 p-2">
          <p className="text-[11px] text-gray-600">Active Participants</p>
          <p className="text-base font-semibold text-gray-900">
            {formatDeNumber(companyChallengeMonitorData.activeParticipants)}
          </p>
        </div>
      </div>

      <div>
        <p className="text-xs font-semibold text-gray-800">Activity Breakdown</p>
        <div className="mt-2 space-y-2">
          {companyChallengeMonitorData.activities.map((activity) => {
            const percentage = Math.round((activity.completed / Math.max(activity.target, 1)) * 100);
            return (
              <div key={activity.label} className="rounded-md border border-gray-200 p-2">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-gray-800">{activity.label}</span>
                  <span className="font-medium text-gray-700">
                    {formatDeNumber(activity.completed)} / {formatDeNumber(activity.target)}
                  </span>
                </div>
                <div className="mt-1 h-2 rounded-full bg-gray-200">
                  <div
                    className="h-2 rounded-full bg-[#1f3b5a]"
                    style={{ width: `${Math.min(100, percentage)}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div>
        <p className="text-xs font-semibold text-gray-800">Risk Alerts</p>
        <ul className="mt-2 space-y-1">
          {companyChallengeMonitorData.riskAlerts.map((alertItem) => (
            <li key={alertItem} className="rounded-md bg-amber-50 px-2 py-1 text-xs text-amber-800">
              {alertItem}
            </li>
          ))}
        </ul>
      </div>

      <button
        type="button"
        onClick={onOpenChallenge}
        className="rounded-md border border-[#1f3b5a] px-3 py-2 text-xs font-medium text-[#1f3b5a] transition hover:bg-[#1f3b5a] hover:text-white"
      >
        Open full challenge details
      </button>
    </div>
  );
}
