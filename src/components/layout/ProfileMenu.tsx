"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { BriefcaseBusiness, LogOut, Settings, User } from "lucide-react";

type Environment = "user" | "manager";

type ProfileMenuProps = {
  currentEnvironment: Environment;
};

export function ProfileMenu({ currentEnvironment }: ProfileMenuProps) {
  const [isOpen, setIsOpen] = useState(false);
  const router = useRouter();
  const containerRef = useRef<HTMLDivElement>(null);

  const basePath = currentEnvironment === "user" ? "" : "/manager";
  const switchPath = currentEnvironment === "user" ? "/manager" : "/";
  const switchLabel =
    currentEnvironment === "user"
      ? "Switch to Manager View"
      : "Switch to User View";

  useEffect(() => {
    function onWindowClick(event: MouseEvent) {
      if (!containerRef.current?.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }

    window.addEventListener("click", onWindowClick);
    return () => {
      window.removeEventListener("click", onWindowClick);
    };
  }, []);

  function onSwitchEnvironment() {
    setIsOpen(false);
    router.push(switchPath);
  }

  return (
    <div className="relative" ref={containerRef}>
      <button
        type="button"
        onClick={() => setIsOpen((previous) => !previous)}
        className="rounded-full p-2 text-zinc-700 transition hover:bg-zinc-100"
        aria-haspopup="menu"
        aria-expanded={isOpen}
        aria-label="Open profile menu"
      >
        <User className="h-5 w-5" />
      </button>

      {isOpen ? (
        <div className="absolute right-0 top-12 z-30 w-64 rounded-2xl border border-zinc-200 bg-white p-3 shadow-lg">
          <nav className="flex flex-col gap-1" aria-label="Profile actions">
            <Link
              href={`${basePath}/profile`}
              onClick={() => setIsOpen(false)}
              className="flex items-center gap-3 rounded-lg px-3 py-2 text-zinc-700 transition hover:bg-zinc-100"
            >
              <User className="h-4 w-4" />
              <span>Profile</span>
            </Link>

            <Link
              href={`${basePath}/settings`}
              onClick={() => setIsOpen(false)}
              className="flex items-center gap-3 rounded-lg px-3 py-2 text-zinc-700 transition hover:bg-zinc-100"
            >
              <Settings className="h-4 w-4" />
              <span>Settings</span>
            </Link>

            <div className="my-2 h-px bg-zinc-200" />

            <button
              type="button"
              onClick={onSwitchEnvironment}
              className="flex items-center gap-3 rounded-lg px-3 py-2 text-zinc-700 transition hover:bg-zinc-100"
            >
              <BriefcaseBusiness className="h-4 w-4" />
              <span>{switchLabel}</span>
            </button>

            <div className="my-2 h-px bg-zinc-200" />

            <button
              type="button"
              onClick={() => setIsOpen(false)}
              className="flex items-center gap-3 rounded-lg px-3 py-2 text-red-600 transition hover:bg-red-50"
            >
              <LogOut className="h-4 w-4" />
              <span>Logout</span>
            </button>
          </nav>
        </div>
      ) : null}
    </div>
  );
}
