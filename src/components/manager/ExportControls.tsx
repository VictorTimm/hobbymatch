"use client";

type ExportControlsProps = {
  scopeLabel: string;
  filtersLabel: string;
};

export function ExportControls({ scopeLabel, filtersLabel }: ExportControlsProps) {
  const onExport = (format: "PDF" | "Excel") => {
    alert(
      `Demo mode: ${format} export for ${scopeLabel} is not available yet. Current filters: ${filtersLabel}.`,
    );
  };

  return (
    <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm transition hover:shadow-md">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm font-semibold text-gray-900">Export & Reporting</p>
          <p className="text-xs text-gray-600">
            FR3 demo controls. Buttons are intentionally non-functional in this prototype.
          </p>
        </div>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => onExport("PDF")}
            className="rounded-md border border-[#1f3b5a] px-3 py-2 text-xs font-medium text-[#1f3b5a] transition hover:bg-[#1f3b5a] hover:text-white"
          >
            Export PDF
          </button>
          <button
            type="button"
            onClick={() => onExport("Excel")}
            className="rounded-md border border-[#2f8f64] px-3 py-2 text-xs font-medium text-[#2f8f64] transition hover:bg-[#2f8f64] hover:text-white"
          >
            Export Excel
          </button>
        </div>
      </div>
    </div>
  );
}
