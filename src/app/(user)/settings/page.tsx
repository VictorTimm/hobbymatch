"use client";

import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Bell, Mail, Shield, Globe, Moon, Sun, Save } from "lucide-react";
import { cn } from "@/lib/utils";

type NotificationSettings = {
  emailNotifications: boolean;
  pushNotifications: boolean;
  eventReminders: boolean;
  communityUpdates: boolean;
  achievementAlerts: boolean;
};

const defaultSettings: NotificationSettings = {
  emailNotifications: true,
  pushNotifications: true,
  eventReminders: true,
  communityUpdates: false,
  achievementAlerts: true,
};

export default function SettingsPage() {
  const [notifications, setNotifications] = useState<NotificationSettings>(defaultSettings);
  const [theme, setTheme] = useState<"light" | "dark" | "system">("light");
  const [language, setLanguage] = useState("en");
  const [hasChanges, setHasChanges] = useState(false);

  const handleNotificationChange = (key: keyof NotificationSettings) => {
    setNotifications((prev) => ({ ...prev, [key]: !prev[key] }));
    setHasChanges(true);
  };

  const handleSave = () => {
    console.log("Settings saved:", { notifications, theme, language });
    setHasChanges(false);
    alert("Settings saved! (This is a prototype)");
  };

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Header Section */}
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-900">Settings</h1>
        <p className="mt-2 text-gray-600">
          Manage your account preferences and notification settings
        </p>
      </div>

      {/* Notification Settings */}
      <Card>
        <CardContent className="p-6">
          <div className="mb-4 flex items-center gap-3">
            <Bell className="h-5 w-5 text-[#4a1040]" />
            <h2 className="text-xl font-bold text-gray-900">Notifications</h2>
          </div>
          <p className="mb-6 text-sm text-gray-600">
            Choose how you want to be notified about events, updates, and activities
          </p>
          <div className="space-y-4">
            {Object.entries(notifications).map(([key, value]) => (
              <div
                key={key}
                className="flex items-center justify-between rounded-lg border border-gray-200 p-4 transition-all duration-200 hover:bg-gray-50"
              >
                <div>
                  <h3 className="font-semibold text-gray-900">
                    {key
                      .replace(/([A-Z])/g, " $1")
                      .replace(/^./, str => str.toUpperCase())
                      .trim()}
                  </h3>
                  <p className="mt-1 text-sm text-gray-600">
                    {key === "emailNotifications" && "Receive notifications via email"}
                    {key === "pushNotifications" && "Get push notifications on your device"}
                    {key === "eventReminders" && "Reminders for upcoming events you've joined"}
                    {key === "communityUpdates" && "Updates from communities you're part of"}
                    {key === "achievementAlerts" && "Alerts when you earn badges or achievements"}
                  </p>
                </div>
                <button
                  onClick={() => handleNotificationChange(key as keyof NotificationSettings)}
                  className={cn(
                    "relative h-6 w-11 rounded-full transition-colors duration-200",
                    value ? "bg-[#4a1040]" : "bg-gray-300"
                  )}
                >
                  <span
                    className={cn(
                      "absolute top-0.5 left-0.5 h-5 w-5 rounded-full bg-white transition-transform duration-200",
                      value && "translate-x-5"
                    )}
                  />
                </button>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Email Preferences */}
      <Card>
        <CardContent className="p-6">
          <div className="mb-4 flex items-center gap-3">
            <Mail className="h-5 w-5 text-[#4a1040]" />
            <h2 className="text-xl font-bold text-gray-900">Email Preferences</h2>
          </div>
          <p className="mb-6 text-sm text-gray-600">
            Customize the frequency and type of emails you receive
          </p>
          <div className="space-y-3">
            <label className="flex items-center gap-3 rounded-lg border border-gray-200 p-4 transition-all duration-200 hover:bg-gray-50">
              <input type="radio" name="emailFrequency" value="daily" defaultChecked className="text-[#4a1040]" />
              <div>
                <h3 className="font-semibold text-gray-900">Daily Digest</h3>
                <p className="text-sm text-gray-600">Receive a summary of all activities once per day</p>
              </div>
            </label>
            <label className="flex items-center gap-3 rounded-lg border border-gray-200 p-4 transition-all duration-200 hover:bg-gray-50">
              <input type="radio" name="emailFrequency" value="weekly" className="text-[#4a1040]" />
              <div>
                <h3 className="font-semibold text-gray-900">Weekly Summary</h3>
                <p className="text-sm text-gray-600">Get a weekly overview of events and updates</p>
              </div>
            </label>
            <label className="flex items-center gap-3 rounded-lg border border-gray-200 p-4 transition-all duration-200 hover:bg-gray-50">
              <input type="radio" name="emailFrequency" value="none" className="text-[#4a1040]" />
              <div>
                <h3 className="font-semibold text-gray-900">No Emails</h3>
                <p className="text-sm text-gray-600">Only receive critical account notifications</p>
              </div>
            </label>
          </div>
        </CardContent>
      </Card>

      {/* Appearance */}
      <Card>
        <CardContent className="p-6">
          <div className="mb-4 flex items-center gap-3">
            <Sun className="h-5 w-5 text-[#4a1040]" />
            <h2 className="text-xl font-bold text-gray-900">Appearance</h2>
          </div>
          <p className="mb-6 text-sm text-gray-600">
            Choose your preferred theme and display settings
          </p>
          <div className="space-y-3">
            {(["light", "dark", "system"] as const).map((themeOption) => (
              <button
                key={themeOption}
                onClick={() => {
                  setTheme(themeOption);
                  setHasChanges(true);
                }}
                className={cn(
                  "w-full rounded-lg border p-4 text-left transition-all duration-200 hover:bg-gray-50",
                  theme === themeOption ? "border-[#4a1040] bg-[#4a1040]/10" : "border-gray-200"
                )}
              >
                <div className="flex items-center gap-3">
                  {themeOption === "light" && <Sun className="h-5 w-5 text-[#4a1040]" />}
                  {themeOption === "dark" && <Moon className="h-5 w-5 text-[#4a1040]" />}
                  {themeOption === "system" && <Globe className="h-5 w-5 text-[#4a1040]" />}
                  <div>
                    <h3 className="font-semibold text-gray-900 capitalize">{themeOption}</h3>
                    <p className="text-sm text-gray-600">
                      {themeOption === "light" && "Light theme for daytime use"}
                      {themeOption === "dark" && "Dark theme for low-light environments"}
                      {themeOption === "system" && "Match your device&apos;s theme setting"}
                    </p>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Privacy & Security */}
      <Card>
        <CardContent className="p-6">
          <div className="mb-4 flex items-center gap-3">
            <Shield className="h-5 w-5 text-[#4a1040]" />
            <h2 className="text-xl font-bold text-gray-900">Privacy & Security</h2>
          </div>
          <p className="mb-6 text-sm text-gray-600">
            Manage your privacy settings and account security
          </p>
          <div className="space-y-4">
            <div className="flex items-center justify-between rounded-lg border border-gray-200 p-4">
              <div>
                <h3 className="font-semibold text-gray-900">Profile Visibility</h3>
                <p className="mt-1 text-sm text-gray-600">Control who can see your profile information</p>
              </div>
              <select
                defaultValue="company"
                className="rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-[#4a1040] focus:outline-none"
              >
                <option value="public">Public</option>
                <option value="company">Company Only</option>
                <option value="private">Private</option>
              </select>
            </div>
            <div className="flex items-center justify-between rounded-lg border border-gray-200 p-4">
              <div>
                <h3 className="font-semibold text-gray-900">Activity Status</h3>
                <p className="mt-1 text-sm text-gray-600">Show when you&apos;re active on the platform</p>
              </div>
              <button
                className={cn(
                  "relative h-6 w-11 rounded-full transition-colors duration-200",
                  "bg-[#4a1040]"
                )}
              >
                <span className="absolute top-0.5 left-0.5 h-5 w-5 translate-x-5 rounded-full bg-white transition-transform duration-200" />
              </button>
            </div>
            <Button
              variant="outline"
              className="w-full border-[#4a1040] text-[#4a1040] hover:bg-[#4a1040] hover:text-white"
              onClick={() => console.log("Change password clicked")}
            >
              Change Password
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Language */}
      <Card>
        <CardContent className="p-6">
          <div className="mb-4 flex items-center gap-3">
            <Globe className="h-5 w-5 text-[#4a1040]" />
            <h2 className="text-xl font-bold text-gray-900">Language</h2>
          </div>
          <p className="mb-4 text-sm text-gray-600">
            Select your preferred language for the interface
          </p>
          <select
            value={language}
            onChange={(e) => {
              setLanguage(e.target.value);
              setHasChanges(true);
            }}
            className="w-full rounded-lg border border-gray-300 px-3 py-2 focus:border-[#4a1040] focus:outline-none"
          >
            <option value="en">English</option>
            <option value="es">Spanish</option>
            <option value="fr">French</option>
            <option value="de">German</option>
            <option value="zh">Chinese</option>
          </select>
        </CardContent>
      </Card>

      {/* Save Button */}
      {hasChanges && (
        <div className="sticky bottom-4 flex justify-end">
          <Button
            className="bg-[#4a1040] text-white hover:bg-[#6b1a5a] shadow-lg transition-all duration-200 hover:scale-105 active:scale-95"
            onClick={handleSave}
          >
            <Save className="mr-2 h-4 w-4" />
            Save Changes
          </Button>
        </div>
      )}
    </div>
  );
}
