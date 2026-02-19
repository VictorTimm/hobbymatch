"use client";

import { Bell } from "lucide-react";
import { usePathname } from "next/navigation";
import { ProfileMenu } from "@/components/layout/ProfileMenu";

function toTitleCase(value: string) {
  return value
    .split("-")
    .map((token) => token.charAt(0).toUpperCase() + token.slice(1))
    .join(" ");
}

export function ManagerTopbar() {
  const pathname = usePathname();

  let title = "Management Interface";
  let subtitle = "Overview and controls";
  let breadcrumb = "Dashboard";

  if (pathname === "/manager") {
    title = "Management Dashboard";
    subtitle = "Overview metrics and engagement performance";
    breadcrumb = "Dashboard";
  } else if (pathname === "/manager/initiatives") {
    title = "Initiatives";
    subtitle = "Browse initiatives for detailed analysis";
    breadcrumb = "Dashboard > Initiatives";
  } else if (pathname.startsWith("/manager/initiatives/")) {
    const initiativeId = pathname.split("/").pop() ?? "initiative";
    title = "Initiative Drill-Down";
    subtitle = "Detailed participants, budget, and satisfaction";
    breadcrumb = `Dashboard > Initiatives > ${toTitleCase(initiativeId)}`;
  } else if (pathname === "/manager/reports") {
    title = "Reports";
    subtitle = "Export and reporting controls";
    breadcrumb = "Dashboard > Reports";
  } else if (pathname === "/manager/alerts") {
    title = "Alerts";
    subtitle = "Monitor and acknowledge unusual trends";
    breadcrumb = "Dashboard > Alerts";
  }

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-gray-200 bg-white px-4 shadow-sm lg:px-6">
      <div>
        <p className="text-[11px] font-medium text-gray-500">{breadcrumb}</p>
        <p className="text-sm font-semibold text-gray-900">{title}</p>
        <p className="text-xs text-gray-600">{subtitle}</p>
      </div>

      <div className="flex items-center gap-2 lg:gap-4">
        <button
          type="button"
          className="relative rounded-full p-2 text-gray-600 transition-all duration-200 hover:bg-gray-100 hover:text-gray-900"
          aria-label="Notifications"
        >
          <Bell className="h-5 w-5" />
          <span className="absolute right-1 top-1 h-2 w-2 rounded-full bg-[#2f8f64]" />
        </button>
        <ProfileMenu currentEnvironment="manager" />
      </div>
    </header>
  );
}
