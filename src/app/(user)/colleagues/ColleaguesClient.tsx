"use client";

import { useState, useMemo, useCallback } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { User } from "lucide-react";
import { cn } from "@/lib/utils";
import {
  searchColleagues,
  getAllSearchableColleagues,
  type SearchableColleague,
} from "@/data/mockProfiles";

function ColleagueRow({
  id,
  profile,
  isConnected,
  onConnect,
}: {
  id: string;
  profile: SearchableColleague["profile"];
  isConnected: boolean;
  onConnect: (id: string) => void;
}) {
  return (
    <div className="flex items-center justify-between">
      <Link
        href={`/profile/${id}`}
        className="flex items-center gap-3 transition-opacity hover:opacity-90"
      >
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gray-200">
          <User className="h-5 w-5 text-gray-600" />
        </div>
        <div>
          <p className="font-medium text-gray-900">{profile.name}</p>
          <p className="text-sm text-gray-500">
            {[profile.department, profile.team].filter(Boolean).join(" · ") || "—"}
          </p>
          <p className="text-xs text-[#4a1040]">View profile</p>
        </div>
      </Link>
      <Button
        variant={isConnected ? "secondary" : "default"}
        size="sm"
        className={cn(
          "transition-all duration-200 hover:scale-105 active:scale-95",
          isConnected
            ? "bg-[#ff7043] text-white shadow-md hover:bg-[#ff8a65]"
            : "bg-[#4a1040] text-white shadow-md hover:bg-[#6b1a5a]",
        )}
        onClick={() => onConnect(id)}
      >
        {isConnected ? "Connected" : "Connect"}
      </Button>
    </div>
  );
}

export function ColleaguesClient() {
  const searchParams = useSearchParams();
  const initialQ = searchParams.get("q") ?? "";

  const [query, setQuery] = useState(initialQ);
  const [interestFilter, setInterestFilter] = useState<string>("");
  const [departmentFilter, setDepartmentFilter] = useState<string>("");
  const [connectedIds, setConnectedIds] = useState<Set<string>>(new Set());

  const allColleagues = useMemo(() => getAllSearchableColleagues(), []);
  const departments = useMemo(() => {
    const set = new Set<string>();
    allColleagues.forEach(({ profile }) => {
      if (profile.department) set.add(profile.department);
    });
    return Array.from(set).sort();
  }, [allColleagues]);
  const interests = useMemo(() => {
    const set = new Set<string>();
    allColleagues.forEach(({ profile }) =>
      profile.interests.forEach((i) => set.add(i)),
    );
    return Array.from(set).sort();
  }, [allColleagues]);

  const results = useMemo(
    () =>
      searchColleagues(query, {
        interest: interestFilter || undefined,
        department: departmentFilter || undefined,
      }),
    [query, interestFilter, departmentFilter],
  );

  const handleConnect = useCallback((id: string) => {
    setConnectedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }, []);

  return (
    <div className="animate-fadeIn space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Find colleagues</h1>
        <p className="mt-2 text-gray-600">
          Search by name, interests, or department and connect with people.
        </p>
      </div>

      <Card>
        <CardContent className="p-4 space-y-4">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <input
              type="search"
              placeholder="Search by name, interest, or department..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="flex-1 min-w-0 rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-[#4a1040] focus:outline-none focus:ring-1 focus:ring-[#4a1040]"
            />
            <div className="flex flex-wrap gap-2">
              <select
                value={departmentFilter}
                onChange={(e) => setDepartmentFilter(e.target.value)}
                className="rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-[#4a1040] focus:outline-none"
              >
                <option value="">All departments</option>
                {departments.map((d) => (
                  <option key={d} value={d}>
                    {d}
                  </option>
                ))}
              </select>
              <select
                value={interestFilter}
                onChange={(e) => setInterestFilter(e.target.value)}
                className="rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-[#4a1040] focus:outline-none"
              >
                <option value="">All interests</option>
                {interests.map((i) => (
                  <option key={i} value={i}>
                    {i}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </CardContent>
      </Card>

      <section>
        <h2 className="mb-4 text-xl font-bold text-gray-900">Results</h2>
        <Card>
          <CardContent className="space-y-4 p-4">
            {results.length === 0 ? (
              <p className="text-gray-500 text-sm py-4">
                No colleagues match your search. Try a different query or clear filters.
              </p>
            ) : (
              results.map(({ id, profile }) => (
                <ColleagueRow
                  key={id}
                  id={id}
                  profile={profile}
                  isConnected={connectedIds.has(id)}
                  onConnect={handleConnect}
                />
              ))
            )}
          </CardContent>
        </Card>
      </section>
    </div>
  );
}
