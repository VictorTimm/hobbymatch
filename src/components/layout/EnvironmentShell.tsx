import Link from "next/link";
import type { ReactNode } from "react";
import { Bell, CalendarDays, LayoutDashboard, Plus, Settings, User } from "lucide-react";
import { ProfileMenu } from "./ProfileMenu";

type Environment = "user" | "manager";

type EnvironmentShellProps = {
  environment: Environment;
  children: ReactNode;
};

export function EnvironmentShell({ environment, children }: EnvironmentShellProps) {
  const basePath = environment === "user" ? "/user" : "/manager";
  const title = environment === "user" ? "User View" : "Manager View";

  const navItems = [
    { label: "Dashboard", href: basePath, icon: LayoutDashboard },
    { label: "Profile", href: `${basePath}/profile`, icon: User },
    { label: "Settings", href: `${basePath}/settings`, icon: Settings },
    { label: "Events", href: basePath, icon: CalendarDays },
  ];

  return (
    <div className="min-h-screen bg-zinc-50">
      <header className="sticky top-0 z-20 flex h-16 items-center justify-between border-b border-zinc-200 bg-white px-6">
        <div className="text-sm font-semibold tracking-wide text-zinc-700">{title}</div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            className="inline-flex items-center gap-2 rounded-xl bg-[#4b1248] px-4 py-2 text-sm font-semibold text-white transition hover:opacity-95"
          >
            <Plus className="h-4 w-4" />
            <span>Create Event</span>
          </button>
          <button
            type="button"
            className="rounded-full p-2 text-zinc-700 transition hover:bg-zinc-100"
            aria-label="Notifications"
          >
            <Bell className="h-5 w-5" />
          </button>
          <ProfileMenu currentEnvironment={environment} />
        </div>
      </header>

      <div className="mx-auto flex w-full max-w-7xl">
        <aside className="min-h-[calc(100vh-4rem)] w-64 border-r border-zinc-200 bg-white p-4">
          <nav className="space-y-1">
            {navItems.map((item) => {
              const Icon = item.icon;

              return (
                <Link
                  key={item.label}
                  href={item.href}
                  className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm text-zinc-700 transition hover:bg-zinc-100"
                >
                  <Icon className="h-4 w-4" />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>
        </aside>

        <main className="flex-1 p-6">{children}</main>
      </div>
    </div>
  );
}
