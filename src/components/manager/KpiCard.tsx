import { Info } from "lucide-react";

type KpiCardProps = {
  label: string;
  value: string;
  subtext: string;
  definition?: string;
  deltaText?: string;
  deltaTone?: "positive" | "negative" | "neutral";
};

export function KpiCard({
  label,
  value,
  subtext,
  definition,
  deltaText,
  deltaTone = "neutral",
}: KpiCardProps) {
  const deltaClass =
    deltaTone === "positive"
      ? "text-green-700 bg-green-50 border-green-200"
      : deltaTone === "negative"
        ? "text-red-700 bg-red-50 border-red-200"
        : "text-gray-700 bg-gray-50 border-gray-200";

  return (
    <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm transition hover:shadow-md">
      <div className="flex items-start justify-between gap-2">
        <p className="text-sm font-medium text-gray-700">{label}</p>
        {definition ? (
          <span
            className="inline-flex h-5 w-5 items-center justify-center rounded-full text-gray-500 hover:bg-gray-100"
            title={definition}
          >
            <Info className="h-3.5 w-3.5" />
          </span>
        ) : null}
      </div>
      <p className="mt-2 text-2xl font-bold text-gray-900">{value}</p>
      <div className="mt-2 flex items-center justify-between gap-2">
        <p className="text-xs text-gray-600">{subtext}</p>
        {deltaText ? (
          <span className={`rounded-md border px-2 py-0.5 text-[10px] font-medium ${deltaClass}`}>
            {deltaText}
          </span>
        ) : null}
      </div>
    </div>
  );
}
