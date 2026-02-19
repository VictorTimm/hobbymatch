"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  BarChart3,
  FileText,
  Bell,
  User,
  Settings,
  LogOut,
} from "lucide-react";
import { cn } from "@/lib/utils";

const managerNavigation = [
  { name: "Dashboard", href: "/manager", icon: LayoutDashboard, enabled: true },
  { name: "Initiatives", href: "/manager/initiatives", icon: BarChart3, enabled: true },
  { name: "Reports", href: "/manager/reports", icon: FileText, enabled: true },
  { name: "Alerts", href: "/manager/alerts", icon: Bell, enabled: true },
  { name: "Profile", href: "#", icon: User, enabled: false },
  { name: "Settings", href: "#", icon: Settings, enabled: false },
];

export function ManagerSidebar() {
  const pathname = usePathname();

  return (
    <aside className="fixed left-0 top-0 z-40 hidden h-screen w-64 border-r border-gray-200 bg-white lg:block">
      <div className="flex h-full flex-col">
        <div className="flex items-center gap-3 border-b border-gray-200 p-4">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#1f3b5a] text-white">
            <User className="h-5 w-5" />
          </div>
          <div className="flex flex-col">
            <span className="text-sm font-bold text-gray-900">Ava Manager</span>
            <span className="text-xs text-gray-500">Management View</span>
          </div>
        </div>

        <nav className="flex-1 space-y-1 p-4">
          {managerNavigation.map((item) => {
            const Icon = item.icon;
            const isActive =
              item.enabled &&
              (pathname === item.href ||
                (item.href === "/manager/initiatives" &&
                  pathname.startsWith("/manager/initiatives/")));

            if (!item.enabled) {
              return (
                <button
                  key={item.name}
                  type="button"
                  className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-left text-sm font-medium text-gray-400"
                  title="Placeholder for upcoming FRs"
                >
                  <Icon className="h-5 w-5" />
                  <span>{item.name}</span>
                  <span className="ml-auto text-xs">Soon</span>
                </button>
              );
            }

            return (
              <Link
                key={item.name}
                href={item.href}
                className={cn(
                  "flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-all duration-200",
                  isActive
                    ? "bg-[#1f3b5a] text-white shadow-md"
                    : "text-gray-600 hover:bg-gray-50 hover:text-gray-900",
                )}
              >
                <Icon className="h-5 w-5" />
                <span>{item.name}</span>
              </Link>
            );
          })}
        </nav>

        <div className="border-t border-gray-200 p-4">
          <button
            type="button"
            className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium text-red-600 transition-all duration-200 hover:bg-red-50"
          >
            <LogOut className="h-5 w-5" />
            <span>Logout</span>
          </button>
        </div>
      </div>
    </aside>
  );
}
