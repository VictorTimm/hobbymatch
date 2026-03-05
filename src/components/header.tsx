"use client";

import { useEffect, useRef, useState, useMemo } from "react";
import Link from "next/link";
import {
  Bell,
  User as UserIcon,
  Plus,
  Menu,
  X,
  Settings,
  LogOut,
  BriefcaseBusiness,
  Search,
  User,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";
import { searchColleagues } from "@/data/mockProfiles";

type Notification = {
  id: string;
  message: string;
  timestamp: string;
  read: boolean;
};

const mockNotifications: Notification[] = [
  {
    id: "1",
    message: "Sarah created a new event: Photography Walk",
    timestamp: "2 hours ago",
    read: false,
  },
  {
    id: "2",
    message: "You earned a badge: Event Organizer",
    timestamp: "4 hours ago",
    read: false,
  },
  {
    id: "3",
    message: "Mike joined your Chess Tournament event",
    timestamp: "6 hours ago",
    read: true,
  },
];

export function Header() {
  const router = useRouter();
  const [notificationCount, setNotificationCount] = useState(1);
  const [showNotifications, setShowNotifications] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showMobileMenu, setShowMobileMenu] = useState(false);
  const [eventForm, setEventForm] = useState({
    title: "",
    description: "",
    date: "",
    time: "",
    location: "",
  });
  const [showSearchDropdown, setShowSearchDropdown] = useState(false);
  const [headerSearchQuery, setHeaderSearchQuery] = useState("");

  const notificationRef = useRef<HTMLDivElement>(null);
  const userMenuRef = useRef<HTMLDivElement>(null);
  const searchRef = useRef<HTMLDivElement>(null);

  const headerSearchResults = useMemo(
    () => searchColleagues(headerSearchQuery).slice(0, 5),
    [headerSearchQuery],
  );

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        notificationRef.current &&
        !notificationRef.current.contains(event.target as Node)
      ) {
        setShowNotifications(false);
      }
      if (userMenuRef.current && !userMenuRef.current.contains(event.target as Node)) {
        setShowUserMenu(false);
      }
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setShowSearchDropdown(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleCreateEvent = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Creating event:", eventForm);
    setEventForm({
      title: "",
      description: "",
      date: "",
      time: "",
      location: "",
    });
    setShowCreateModal(false);
    alert("Event created! (This is a prototype)");
  };

  const handleNotificationClick = (id: string) => {
    console.log("Notification clicked:", id);
    const notification = mockNotifications.find((n) => n.id === id);
    if (notification && !notification.read) {
      setNotificationCount((prev) => Math.max(0, prev - 1));
    }
  };

  const handleMarkAllRead = () => {
    console.log("Marking all notifications as read");
    setNotificationCount(0);
  };

  const handleLogout = () => {
    console.log("Logging out");
    router.push("/login");
  };

  return (
    <>
      <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-gray-200 bg-white px-4 shadow-sm lg:px-6">
        <button
          className="rounded-lg p-2 text-gray-600 transition-all duration-200 hover:scale-110 hover:bg-gray-100 active:scale-95 lg:hidden"
          onClick={() => {
            setShowMobileMenu(!showMobileMenu);
            console.log("Mobile menu toggled:", !showMobileMenu);
          }}
        >
          <Menu className="h-5 w-5" />
        </button>

        <div className="flex-1" />

        <div className="relative flex items-center gap-2 lg:gap-4" ref={searchRef}>
          <div className="hidden sm:block">
            <button
              type="button"
              onClick={() => setShowSearchDropdown(true)}
              className="flex items-center gap-2 rounded-lg border border-gray-200 bg-gray-50 px-3 py-2 text-sm text-gray-500 transition-all hover:border-gray-300 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-[#4a1040]"
            >
              <Search className="h-4 w-4" />
              <span>Search colleagues...</span>
            </button>
            {showSearchDropdown && (
              <div className="animate-scaleIn absolute right-0 top-full z-50 mt-2 w-96 rounded-lg border border-gray-200 bg-white shadow-lg">
                <div className="border-b border-gray-100 p-2">
                  <input
                    type="search"
                    placeholder="Name, interest, or department..."
                    value={headerSearchQuery}
                    onChange={(e) => setHeaderSearchQuery(e.target.value)}
                    autoFocus
                    className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm focus:border-[#4a1040] focus:outline-none focus:ring-1 focus:ring-[#4a1040]"
                  />
                </div>
                <div className="max-h-80 overflow-y-auto">
                  {headerSearchResults.length === 0 ? (
                    <p className="p-4 text-sm text-gray-500">No results. Try another search.</p>
                  ) : (
                    headerSearchResults.map(({ id, profile }) => (
                      <div key={id} className="flex items-center justify-between border-b border-gray-100 p-3 last:border-0">
                        <Link
                          href={`/profile/${id}`}
                          onClick={() => setShowSearchDropdown(false)}
                          className="flex items-center gap-3 hover:opacity-90"
                        >
                          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gray-200">
                            <User className="h-4 w-4 text-gray-600" />
                          </div>
                          <div>
                            <p className="font-medium text-gray-900">{profile.name}</p>
                            <p className="text-xs text-gray-500">
                              {[profile.department, profile.team].filter(Boolean).join(" · ") || "—"}
                            </p>
                          </div>
                        </Link>
                        <Button
                          size="sm"
                          className="bg-[#4a1040] text-white hover:bg-[#6b1a5a]"
                          onClick={() => {
                            router.push(`/profile/${id}`);
                            setShowSearchDropdown(false);
                          }}
                        >
                          View
                        </Button>
                      </div>
                    ))
                  )}
                </div>
                <div className="border-t border-gray-100 p-2">
                  <Link
                    href={`/colleagues${headerSearchQuery ? `?q=${encodeURIComponent(headerSearchQuery)}` : ""}`}
                    onClick={() => setShowSearchDropdown(false)}
                    className="block rounded-lg py-2 text-center text-sm font-medium text-[#4a1040] hover:bg-gray-50"
                  >
                    See all results
                  </Link>
                </div>
              </div>
            )}
          </div>

          <Button
            className="bg-[#4a1040] text-xs text-white shadow-md transition-all duration-200 hover:scale-105 hover:bg-[#6b1a5a] hover:shadow-lg active:scale-95 lg:text-sm"
            onClick={() => setShowCreateModal(true)}
          >
            <Plus className="mr-1 h-4 w-4 lg:mr-2" />
            <span className="hidden sm:inline">Create Event</span>
            <span className="sm:hidden">Create</span>
          </Button>

          <div className="relative" ref={notificationRef}>
            <button
              className="relative rounded-full p-2 text-gray-600 transition-all duration-200 hover:scale-110 hover:bg-gray-100 hover:text-gray-900 active:scale-95"
              onClick={() => setShowNotifications(!showNotifications)}
            >
              <Bell className="h-5 w-5" />
              {notificationCount > 0 && (
                <span className="absolute right-1 top-1 h-2 w-2 animate-pulse rounded-full bg-[#ff7043]" />
              )}
            </button>

            {showNotifications && (
              <div className="animate-scaleIn absolute right-0 mt-2 w-80 rounded-lg border border-gray-200 bg-white shadow-lg">
                <div className="flex items-center justify-between border-b border-gray-200 p-4">
                  <h3 className="font-semibold text-gray-900">Notifications</h3>
                  {notificationCount > 0 && (
                    <button
                      onClick={handleMarkAllRead}
                      className="text-sm text-gray-600 hover:text-gray-900"
                    >
                      Mark all read
                    </button>
                  )}
                </div>
                <div className="max-h-96 overflow-y-auto">
                  {mockNotifications.map((notification) => (
                    <div
                      key={notification.id}
                      onClick={() => handleNotificationClick(notification.id)}
                      className={`cursor-pointer border-b border-gray-100 p-4 transition-colors hover:bg-gray-50 ${!notification.read ? "bg-blue-50" : ""}`}
                    >
                      <p className="text-sm text-gray-900">{notification.message}</p>
                      <p className="mt-1 text-xs text-gray-500">{notification.timestamp}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="relative" ref={userMenuRef}>
            <button
              className="rounded-full p-2 text-gray-600 transition-all duration-200 hover:scale-110 hover:bg-gray-100 hover:text-gray-900 active:scale-95"
              onClick={() => setShowUserMenu(!showUserMenu)}
            >
              <UserIcon className="h-5 w-5" />
            </button>

            {showUserMenu && (
              <div className="animate-scaleIn absolute right-0 mt-2 w-64 rounded-lg border border-gray-200 bg-white shadow-lg">
                <div className="p-2">
                  <button
                    onClick={() => {
                      router.push("/profile");
                      setShowUserMenu(false);
                    }}
                    className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm text-gray-700 hover:bg-gray-100"
                  >
                    <UserIcon className="h-4 w-4" />
                    Profile
                  </button>
                  <button
                    onClick={() => {
                      router.push("/settings");
                      setShowUserMenu(false);
                    }}
                    className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm text-gray-700 hover:bg-gray-100"
                  >
                    <Settings className="h-4 w-4" />
                    Settings
                  </button>
                  <button
                    onClick={() => {
                      router.push("/manager");
                      setShowUserMenu(false);
                    }}
                    className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm text-gray-700 hover:bg-gray-100"
                  >
                    <BriefcaseBusiness className="h-4 w-4" />
                    Switch to Manager View
                  </button>
                  <div className="my-1 border-t border-gray-200" />
                  <button
                    onClick={handleLogout}
                    className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm text-red-600 hover:bg-red-50"
                  >
                    <LogOut className="h-4 w-4" />
                    Logout
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </header>

      {showCreateModal && (
        <div className="animate-fadeIn fixed inset-0 z-50 flex items-center justify-center bg-black/50">
          <div className="animate-scaleIn w-full max-w-md rounded-lg bg-white p-6 shadow-xl">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-xl font-semibold text-gray-900">Create New Event</h2>
              <button
                onClick={() => setShowCreateModal(false)}
                className="rounded-lg p-1 text-gray-400 hover:bg-gray-100 hover:text-gray-600"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleCreateEvent} className="space-y-4">
              <div>
                <label htmlFor="title" className="block text-sm font-medium text-gray-700">
                  Event Title
                </label>
                <input
                  type="text"
                  id="title"
                  required
                  value={eventForm.title}
                  onChange={(e) => setEventForm({ ...eventForm, title: e.target.value })}
                  className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-gray-500 focus:outline-none"
                  placeholder="e.g., Morning Yoga"
                />
              </div>

              <div>
                <label htmlFor="description" className="block text-sm font-medium text-gray-700">
                  Description
                </label>
                <textarea
                  id="description"
                  value={eventForm.description}
                  onChange={(e) =>
                    setEventForm({ ...eventForm, description: e.target.value })
                  }
                  rows={3}
                  className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-gray-500 focus:outline-none"
                  placeholder="Describe your event..."
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label htmlFor="date" className="block text-sm font-medium text-gray-700">
                    Date
                  </label>
                  <input
                    type="date"
                    id="date"
                    required
                    value={eventForm.date}
                    onChange={(e) => setEventForm({ ...eventForm, date: e.target.value })}
                    className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-gray-500 focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="time" className="block text-sm font-medium text-gray-700">
                    Time
                  </label>
                  <input
                    type="time"
                    id="time"
                    required
                    value={eventForm.time}
                    onChange={(e) => setEventForm({ ...eventForm, time: e.target.value })}
                    className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-gray-500 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="location" className="block text-sm font-medium text-gray-700">
                  Location
                </label>
                <input
                  type="text"
                  id="location"
                  required
                  value={eventForm.location}
                  onChange={(e) => setEventForm({ ...eventForm, location: e.target.value })}
                  className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-gray-500 focus:outline-none"
                  placeholder="e.g., Conference Room A"
                />
              </div>

              <div className="flex gap-3 pt-4">
                <Button
                  type="button"
                  variant="outline"
                  className="flex-1"
                  onClick={() => setShowCreateModal(false)}
                >
                  Cancel
                </Button>
                <Button
                  type="submit"
                  className="flex-1 bg-[#4a1040] text-white transition-all duration-200 hover:scale-105 hover:bg-[#6b1a5a] active:scale-95"
                >
                  Create Event
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}

      {showMobileMenu && (
        <div className="fixed inset-0 z-40 lg:hidden">
          <div className="fixed inset-0 bg-black/50" onClick={() => setShowMobileMenu(false)} />
          <div className="fixed left-0 top-0 h-full w-64 bg-white shadow-xl">
            <div className="flex items-center justify-between border-b border-gray-200 p-4">
              <h3 className="font-semibold text-gray-900">Menu</h3>
              <button
                onClick={() => setShowMobileMenu(false)}
                className="rounded-lg p-1 text-gray-400 hover:bg-gray-100"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="p-4">
              <p className="text-sm text-gray-600">
                Mobile menu content would go here. This is a prototype.
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
