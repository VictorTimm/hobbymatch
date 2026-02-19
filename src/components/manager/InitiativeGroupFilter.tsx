"use client";

import type { InitiativeGroup } from "@/components/manager/data";

type InitiativeGroupFilterProps = {
  activeGroup: InitiativeGroup;
  onChange: (group: InitiativeGroup) => void;
};

const groupOptions: { id: InitiativeGroup; label: string; subtext: string }[] = [
  { id: "hr", label: "HR Initiatives", subtext: "HR-led program portfolio" },
  { id: "company-challenge", label: "Company Challenges", subtext: "Cross-company challenge tracking" },
  { id: "employee", label: "Employee Initiatives", subtext: "Events and communities created by employees" },
];

export function InitiativeGroupFilter({ activeGroup, onChange }: InitiativeGroupFilterProps) {
  return (
    <div className="rounded-xl border border-gray-200 bg-white p-3 shadow-sm">
      <div className="grid gap-2 md:grid-cols-3">
        {groupOptions.map((option) => (
          <button
            key={option.id}
            type="button"
            onClick={() => onChange(option.id)}
            className={`rounded-lg border px-3 py-2 text-left transition ${
              activeGroup === option.id
                ? "border-[#1f3b5a] bg-[#1f3b5a] text-white"
                : "border-gray-300 bg-white text-gray-800 hover:bg-gray-50"
            }`}
          >
            <p className="text-sm font-semibold">{option.label}</p>
            <p
              className={`mt-0.5 text-[11px] ${
                activeGroup === option.id ? "text-gray-100" : "text-gray-600"
              }`}
            >
              {option.subtext}
            </p>
          </button>
        ))}
      </div>
    </div>
  );
}
