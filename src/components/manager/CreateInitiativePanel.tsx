"use client";

import { useState, type FormEvent } from "react";

export function CreateInitiativePanel() {
  const [initiativeType, setInitiativeType] = useState<"hr" | "company">("hr");
  const [initiativeName, setInitiativeName] = useState("");
  const [ownerTeam, setOwnerTeam] = useState("");
  const [budget, setBudget] = useState("");

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    alert(
      `Demo mode: ${initiativeType.toUpperCase()} initiative "${initiativeName || "Untitled"}" prepared for submit (owner: ${ownerTeam || "N/A"}, budget: ${budget || "N/A"}).`,
    );
  };

  return (
    <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm transition hover:shadow-md">
      <h2 className="text-sm font-semibold text-gray-900">Create HR / Company Initiative</h2>
      <p className="mt-1 text-xs text-gray-600">
        UI-only mock flow for now. Submission does not persist or alter initiative lists.
      </p>

      <form onSubmit={onSubmit} className="mt-3 space-y-3">
        <label className="block text-xs font-medium text-gray-700">
          Initiative Type
          <select
            value={initiativeType}
            onChange={(event) => setInitiativeType(event.target.value as "hr" | "company")}
            className="mt-1 block w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 outline-none ring-offset-1 transition focus:border-[#1f3b5a] focus:ring-2 focus:ring-[#1f3b5a]/20"
          >
            <option value="hr">HR Initiative</option>
            <option value="company">Company Initiative</option>
          </select>
        </label>

        <label className="block text-xs font-medium text-gray-700">
          Initiative Name
          <input
            value={initiativeName}
            onChange={(event) => setInitiativeName(event.target.value)}
            placeholder="e.g. Spring Wellbeing Sprint"
            className="mt-1 block w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 outline-none ring-offset-1 transition focus:border-[#1f3b5a] focus:ring-2 focus:ring-[#1f3b5a]/20"
          />
        </label>

        <label className="block text-xs font-medium text-gray-700">
          Owner Team
          <input
            value={ownerTeam}
            onChange={(event) => setOwnerTeam(event.target.value)}
            placeholder="e.g. HR Program Team"
            className="mt-1 block w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 outline-none ring-offset-1 transition focus:border-[#1f3b5a] focus:ring-2 focus:ring-[#1f3b5a]/20"
          />
        </label>

        <label className="block text-xs font-medium text-gray-700">
          Budget (EUR)
          <input
            value={budget}
            onChange={(event) => setBudget(event.target.value)}
            placeholder="e.g. 45000"
            className="mt-1 block w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 outline-none ring-offset-1 transition focus:border-[#1f3b5a] focus:ring-2 focus:ring-[#1f3b5a]/20"
          />
        </label>

        <button
          type="submit"
          className="w-full rounded-md border border-[#1f3b5a] px-3 py-2 text-xs font-medium text-[#1f3b5a] transition hover:bg-[#1f3b5a] hover:text-white"
        >
          Submit Initiative (Mock)
        </button>
      </form>
    </div>
  );
}
