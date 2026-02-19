import type { InitiativeType, TimePeriod } from "@/components/manager/types";

type FilterControlsProps = {
  timePeriod: TimePeriod;
  initiativeType: InitiativeType;
  onTimePeriodChange: (value: TimePeriod) => void;
  onInitiativeTypeChange: (value: InitiativeType) => void;
};

export function FilterControls({
  timePeriod,
  initiativeType,
  onTimePeriodChange,
  onInitiativeTypeChange,
}: FilterControlsProps) {
  return (
    <div className="flex flex-col gap-3 rounded-xl border border-gray-200 bg-white p-4 shadow-sm transition hover:shadow-md md:flex-row md:items-end md:justify-between">
      <div>
        <h2 className="text-sm font-semibold text-gray-900">Dashboard Filters</h2>
        <p className="text-xs text-gray-600">
          Adjust filters to update all KPI cards and charts instantly.
        </p>
      </div>

      <div className="flex flex-col gap-3 sm:flex-row">
        <label className="flex flex-col gap-1 text-xs font-medium text-gray-600">
          Time Period
          <select
            value={timePeriod}
            onChange={(event) => onTimePeriodChange(event.target.value as TimePeriod)}
            className="rounded-md border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 outline-none ring-offset-1 transition focus:border-[#1f3b5a] focus:ring-2 focus:ring-[#1f3b5a]/20"
          >
            <option value="weekly">Weekly</option>
            <option value="monthly">Monthly</option>
            <option value="quarterly">Quarterly</option>
          </select>
        </label>

        <label className="flex flex-col gap-1 text-xs font-medium text-gray-600">
          Initiative Type
          <select
            value={initiativeType}
            onChange={(event) =>
              onInitiativeTypeChange(event.target.value as InitiativeType)
            }
            className="rounded-md border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 outline-none ring-offset-1 transition focus:border-[#1f3b5a] focus:ring-2 focus:ring-[#1f3b5a]/20"
          >
            <option value="all">All Initiatives</option>
            <option value="hr-driven">HR-driven</option>
            <option value="employee-initiated">Employee-initiated</option>
          </select>
        </label>
      </div>
    </div>
  );
}
