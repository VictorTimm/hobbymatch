"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { 
  LayoutDashboard, 
  Calendar, 
  Users, 
  Trophy, 
  Flag, 
  User, 
  Settings, 
  LogOut,
  Info
} from "lucide-react";
import { cn } from "@/lib/utils";

const navigation = [
  { name: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { name: "Events", href: "/events", icon: Calendar },
  { name: "Communities", href: "/communities", icon: Users },
  { name: "Leaderboards", href: "/leaderboards", icon: Trophy },
  { name: "Company Challenge", href: "/company-challenge", icon: Flag },
  { name: "Profile", href: "/profile", icon: User },
  { name: "Settings", href: "/settings", icon: Settings },
];

export function Sidebar() {
  const pathname = usePathname();
  const activeRoute = pathname || "/dashboard";

  return (
    <aside className="fixed left-0 top-0 z-40 h-screen w-64 border-r border-gray-200 bg-white hidden lg:block animate-slideIn">
      <div className="flex h-full flex-col">
        {/* User Profile Section */}
        <div className="flex items-center gap-3 border-b border-gray-200 p-4">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#4a1040] text-white transition-transform duration-200 hover:scale-110">
            <User className="h-5 w-5" />
          </div>
          <div className="flex flex-col">
            <span className="text-sm font-bold text-gray-900">John Doe</span>
            <span className="text-xs text-gray-500">Level 5</span>
          </div>
        </div>

        {/* Navigation Links */}
        <nav className="flex-1 space-y-1 p-4">
          {navigation.map((item, index) => {
            const Icon = item.icon;
            const isActive = activeRoute === item.href || 
              (item.href === "/dashboard" && activeRoute === "/");
            
            return (
              <Link
                key={item.name}
                href={item.href}
                className={cn(
                  "flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-all duration-200 ease-in-out",
                  "hover:scale-[1.02] active:scale-95",
                  isActive
                    ? "bg-[#4a1040] text-white shadow-md"
                    : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
                )}
                style={{ animationDelay: `${index * 0.05}s` }}
              >
                <Icon className="h-5 w-5" />
                <span>{item.name}</span>
              </Link>
            );
          })}
        </nav>

        {/* Logout */}
        <div className="border-t border-gray-200 p-4">
          <Link
            href="/logout"
            className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium text-red-600 transition-all duration-200 hover:bg-red-50 hover:scale-[1.02] active:scale-95"
          >
            <LogOut className="h-5 w-5" />
            <span>Logout</span>
          </Link>
        </div>
      </div>
    </aside>
  );
}

