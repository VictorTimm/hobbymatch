import { Suspense } from "react";
import { ColleaguesClient } from "./ColleaguesClient";

export default function ColleaguesPage() {
  return (
    <Suspense fallback={<div className="animate-pulse rounded-lg bg-gray-200 h-48" />}>
      <ColleaguesClient />
    </Suspense>
  );
}
