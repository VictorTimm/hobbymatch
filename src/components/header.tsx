"use client";

import { useState, useRef, useEffect } from "react";
import { Bell, User as UserIcon, Plus, Menu, X, Settings, LogOut } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";

// Mock notification data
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
  
  // Form state for Create Event modal
  const [eventForm, setEventForm] = useState({
    title: "",
    description: "",
    date: "",
    time: "",
    location: "",
  });

  const notificationRef = useRef<HTMLDivElement>(null);
  const userMenuRef = useRef<HTMLDivElement>(null);

  // Close dropdowns when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        notificationRef.current &&
        !notificationRef.current.contains(event.target as Node)
      ) {
        setShowNotifications(false);
      }
      if (
        userMenuRef.current &&
        !userMenuRef.current.contains(event.target as Node)
      ) {
        setShowUserMenu(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleCreateEvent = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Creating event:", eventForm);
    // Reset form
    setEventForm({
      title: "",
      description: "",
      date: "",
      time: "",
      location: "",
    });
    setShowCreateModal(false);
    // In a real app, you'd navigate to the new event or show success message
    alert("Event created! (This is a prototype)");
  };

  const handleNotificationClick = (id: string) => {
    console.log("Notification clicked:", id);
    // Mark as read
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
      <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-gray-200 bg-white px-4 lg:px-6 shadow-sm">
        {/* Mobile Menu Button - Visible on mobile only */}
        <button
          className="lg:hidden rounded-lg p-2 text-gray-600 hover:bg-gray-100 transition-all duration-200 hover:scale-110 active:scale-95"
          onClick={() => {
            setShowMobileMenu(!showMobileMenu);
            console.log("Mobile menu toggled:", !showMobileMenu);
          }}
        >
          <Menu className="h-5 w-5" />
        </button>

        <div className="flex-1" /> {/* Spacer for centering */}

        <div className="flex items-center gap-2 lg:gap-4">
          {/* Create Event Button */}
          <Button
            className="bg-[#4a1040] text-white hover:bg-[#6b1a5a] text-xs lg:text-sm transition-all duration-200 hover:scale-105 active:scale-95 shadow-md hover:shadow-lg"
            onClick={() => setShowCreateModal(true)}
          >
            <Plus className="mr-1 lg:mr-2 h-4 w-4" />
            <span className="hidden sm:inline">Create Event</span>
            <span className="sm:hidden">Create</span>
          </Button>

          {/* Notification Bell */}
          <div className="relative" ref={notificationRef}>
            <button
              className="relative rounded-full p-2 text-gray-600 hover:bg-gray-100 hover:text-gray-900 transition-all duration-200 hover:scale-110 active:scale-95"
              onClick={() => setShowNotifications(!showNotifications)}
            >
              <Bell className="h-5 w-5" />
              {notificationCount > 0 && (
                <span className="absolute right-1 top-1 h-2 w-2 rounded-full bg-[#ff7043] animate-pulse" />
              )}
            </button>

            {/* Notifications Dropdown */}
            {showNotifications && (
              <div className="absolute right-0 mt-2 w-80 rounded-lg border border-gray-200 bg-white shadow-lg animate-scaleIn">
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
                  {mockNotifications.length === 0 ? (
                    <div className="p-4 text-center text-sm text-gray-500">
                      No notifications
                    </div>
                  ) : (
                    mockNotifications.map((notification) => (
                      <div
                        key={notification.id}
                        onClick={() => handleNotificationClick(notification.id)}
                        className={`cursor-pointer border-b border-gray-100 p-4 transition-colors hover:bg-gray-50 ${
                          !notification.read ? "bg-blue-50" : ""
                        }`}
                      >
                        <p className="text-sm text-gray-900">
                          {notification.message}
                        </p>
                        <p className="mt-1 text-xs text-gray-500">
                          {notification.timestamp}
                        </p>
                      </div>
                    ))
                  )}
                </div>
              </div>
            )}
          </div>

          {/* User Icon */}
          <div className="relative" ref={userMenuRef}>
            <button
              className="rounded-full p-2 text-gray-600 hover:bg-gray-100 hover:text-gray-900 transition-all duration-200 hover:scale-110 active:scale-95"
              onClick={() => setShowUserMenu(!showUserMenu)}
            >
              <UserIcon className="h-5 w-5" />
            </button>

            {/* User Menu Dropdown */}
            {showUserMenu && (
              <div className="absolute right-0 mt-2 w-48 rounded-lg border border-gray-200 bg-white shadow-lg animate-scaleIn">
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

      {/* Create Event Modal */}
      {showCreateModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 animate-fadeIn">
          <div className="w-full max-w-md rounded-lg bg-white p-6 shadow-xl animate-scaleIn">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-xl font-semibold text-gray-900">
                Create New Event
              </h2>
              <button
                onClick={() => setShowCreateModal(false)}
                className="rounded-lg p-1 text-gray-400 hover:bg-gray-100 hover:text-gray-600"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleCreateEvent} className="space-y-4">
              <div>
                <label
                  htmlFor="title"
                  className="block text-sm font-medium text-gray-700"
                >
                  Event Title
                </label>
                <input
                  type="text"
                  id="title"
                  required
                  value={eventForm.title}
                  onChange={(e) =>
                    setEventForm({ ...eventForm, title: e.target.value })
                  }
                  className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-gray-500 focus:outline-none"
                  placeholder="e.g., Morning Yoga"
                />
              </div>

              <div>
                <label
                  htmlFor="description"
                  className="block text-sm font-medium text-gray-700"
                >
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
                  <label
                    htmlFor="date"
                    className="block text-sm font-medium text-gray-700"
                  >
                    Date
                  </label>
                  <input
                    type="date"
                    id="date"
                    required
                    value={eventForm.date}
                    onChange={(e) =>
                      setEventForm({ ...eventForm, date: e.target.value })
                    }
                    className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-gray-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="time"
                    className="block text-sm font-medium text-gray-700"
                  >
                    Time
                  </label>
                  <input
                    type="time"
                    id="time"
                    required
                    value={eventForm.time}
                    onChange={(e) =>
                      setEventForm({ ...eventForm, time: e.target.value })
                    }
                    className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-gray-500 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="location"
                  className="block text-sm font-medium text-gray-700"
                >
                  Location
                </label>
                <input
                  type="text"
                  id="location"
                  required
                  value={eventForm.location}
                  onChange={(e) =>
                    setEventForm({ ...eventForm, location: e.target.value })
                  }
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
                <Button type="submit" className="flex-1 bg-[#4a1040] text-white hover:bg-[#6b1a5a] transition-all duration-200 hover:scale-105 active:scale-95">
                  Create Event
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Mobile Sidebar Overlay */}
      {showMobileMenu && (
        <div className="fixed inset-0 z-40 lg:hidden">
          <div
            className="fixed inset-0 bg-black/50"
            onClick={() => setShowMobileMenu(false)}
          />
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
