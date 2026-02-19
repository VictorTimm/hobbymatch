import { Suspense } from "react";
import ManagerHomeClient from "@/app/(manager)/manager/ManagerHomeClient";

export const dynamic = "force-dynamic";

export default function ManagerHomePage() {
  return (
    <Suspense
      fallback={
        <section className="space-y-4">
          <div className="h-7 w-56 animate-pulse rounded-md bg-gray-200" />
          <div className="h-4 w-96 animate-pulse rounded-md bg-gray-100" />
          <div className="h-24 animate-pulse rounded-xl border border-gray-200 bg-white" />
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {Array.from({ length: 4 }).map((_, index) => (
              <div
                key={index}
                className="h-28 animate-pulse rounded-xl border border-gray-200 bg-white"
              />
            ))}
          </div>
        </section>
      }
    >
      <ManagerHomeClient />
    </Suspense>
  );
}
