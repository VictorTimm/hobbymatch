"use client";

import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";
import { User, Award, Calendar, TrendingUp, Edit, Mail, Phone, MapPin } from "lucide-react";

const userProfile = {
  name: "John Doe",
  email: "john.doe@company.com",
  phone: "+1 (555) 123-4567",
  location: "New York, NY",
  level: 5,
  xp: 2340,
  xpToNext: 1660,
  eventsAttended: 12,
  badges: 5,
  joinDate: "January 2023",
  bio: "Passionate about fitness, photography, and connecting with amazing people. Always up for trying new activities and exploring different hobbies!",
  interests: ["Fitness", "Photography", "Chess", "Reading", "Cooking"],
  recentAchievements: [
    { id: "1", title: "Event Organizer", description: "Created 5 successful events", date: "2 weeks ago" },
    { id: "2", title: "Social Butterfly", description: "Joined 10+ events", date: "1 month ago" },
    { id: "3", title: "Early Adopter", description: "One of the first 100 members", date: "3 months ago" },
  ],
  upcomingEvents: [
    { id: "1", title: "Chess Tournament", date: "Today, 12:30 PM" },
    { id: "2", title: "Cycling Club", date: "Wed, Jan 15, 2:00 PM" },
  ],
};

export default function ProfilePage() {
  const [isEditing, setIsEditing] = useState(false);
  const [profile, setProfile] = useState(userProfile);

  const handleSave = () => {
    setIsEditing(false);
    console.log("Profile updated:", profile);
    alert("Profile updated! (This is a prototype)");
  };

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Header Section */}
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-900">My Profile</h1>
        <p className="mt-2 text-gray-600">
          Manage your profile information and see your activity summary
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Profile Card */}
        <div className="lg:col-span-1">
          <Card className="transition-all duration-200 hover:shadow-lg">
            <CardContent className="p-6">
              <div className="text-center">
                <div className="mx-auto mb-4 flex h-24 w-24 items-center justify-center rounded-full bg-[#4a1040] text-white">
                  <User className="h-12 w-12" />
                </div>
                {isEditing ? (
                  <input
                    type="text"
                    value={profile.name}
                    onChange={(e) => setProfile({ ...profile, name: e.target.value })}
                    className="mb-2 text-center text-xl font-bold text-gray-900 focus:outline-none focus:ring-2 focus:ring-[#4a1040]"
                  />
                ) : (
                  <h2 className="mb-2 text-xl font-bold text-gray-900">{profile.name}</h2>
                )}
                <p className="text-sm text-gray-600">Level {profile.level}</p>
                <div className="mt-4">
                  <Progress value={(profile.xp / (profile.xp + profile.xpToNext)) * 100} className="h-2 [&>div]:bg-[#4a1040]" />
                  <p className="mt-2 text-sm text-gray-600">
                    {profile.xp.toLocaleString()} / {(profile.xp + profile.xpToNext).toLocaleString()} XP
                  </p>
                </div>
              </div>

              <div className="mt-6 space-y-3 border-t border-gray-200 pt-6">
                <div className="flex items-center gap-3 text-sm">
                  <Mail className="h-4 w-4 text-gray-400" />
                  {isEditing ? (
                    <input
                      type="email"
                      value={profile.email}
                      onChange={(e) => setProfile({ ...profile, email: e.target.value })}
                      className="flex-1 focus:outline-none focus:ring-2 focus:ring-[#4a1040]"
                    />
                  ) : (
                    <span className="text-gray-600">{profile.email}</span>
                  )}
                </div>
                <div className="flex items-center gap-3 text-sm">
                  <Phone className="h-4 w-4 text-gray-400" />
                  {isEditing ? (
                    <input
                      type="tel"
                      value={profile.phone}
                      onChange={(e) => setProfile({ ...profile, phone: e.target.value })}
                      className="flex-1 focus:outline-none focus:ring-2 focus:ring-[#4a1040]"
                    />
                  ) : (
                    <span className="text-gray-600">{profile.phone}</span>
                  )}
                </div>
                <div className="flex items-center gap-3 text-sm">
                  <MapPin className="h-4 w-4 text-gray-400" />
                  {isEditing ? (
                    <input
                      type="text"
                      value={profile.location}
                      onChange={(e) => setProfile({ ...profile, location: e.target.value })}
                      className="flex-1 focus:outline-none focus:ring-2 focus:ring-[#4a1040]"
                    />
                  ) : (
                    <span className="text-gray-600">{profile.location}</span>
                  )}
                </div>
              </div>

              <div className="mt-6">
                {isEditing ? (
                  <div className="flex gap-2">
                    <Button
                      variant="outline"
                      className="flex-1"
                      onClick={() => {
                        setIsEditing(false);
                        setProfile(userProfile);
                      }}
                    >
                      Cancel
                    </Button>
                    <Button
                      className="flex-1 bg-[#4a1040] text-white hover:bg-[#6b1a5a] transition-all duration-200"
                      onClick={handleSave}
                    >
                      Save
                    </Button>
                  </div>
                ) : (
                  <Button
                    className="w-full bg-[#4a1040] text-white hover:bg-[#6b1a5a] transition-all duration-200 hover:scale-105 active:scale-95"
                    onClick={() => setIsEditing(true)}
                  >
                    <Edit className="mr-2 h-4 w-4" />
                    Edit Profile
                  </Button>
                )}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content */}
        <div className="lg:col-span-2 space-y-6">
          {/* Bio Section */}
          <Card>
            <CardContent className="p-6">
              <h3 className="mb-4 text-lg font-bold text-gray-900">About</h3>
              {isEditing ? (
                <textarea
                  value={profile.bio}
                  onChange={(e) => setProfile({ ...profile, bio: e.target.value })}
                  rows={4}
                  className="w-full rounded-lg border border-gray-300 p-3 text-sm focus:border-[#4a1040] focus:outline-none focus:ring-2 focus:ring-[#4a1040]/20"
                />
              ) : (
                <p className="text-gray-600">{profile.bio}</p>
              )}
            </CardContent>
          </Card>

          {/* Interests */}
          <Card>
            <CardContent className="p-6">
              <h3 className="mb-4 text-lg font-bold text-gray-900">Interests</h3>
              <div className="flex flex-wrap gap-2">
                {profile.interests.map((interest) => (
                  <span
                    key={interest}
                    className="rounded-full bg-[#4a1040]/10 px-3 py-1 text-sm font-medium text-[#4a1040]"
                  >
                    {interest}
                  </span>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Stats Grid */}
          <div className="grid gap-4 md:grid-cols-3">
            <Card className="transition-all duration-200 hover:shadow-lg">
              <CardContent className="p-4 text-center">
                <Calendar className="mx-auto h-8 w-8 text-[#4a1040]" />
                <p className="mt-2 text-2xl font-bold text-[#4a1040]">{profile.eventsAttended}</p>
                <p className="text-sm text-gray-600">Events Attended</p>
              </CardContent>
            </Card>
            <Card className="transition-all duration-200 hover:shadow-lg">
              <CardContent className="p-4 text-center">
                <Award className="mx-auto h-8 w-8 text-[#ff7043]" />
                <p className="mt-2 text-2xl font-bold text-[#ff7043]">{profile.badges}</p>
                <p className="text-sm text-gray-600">Badges Earned</p>
              </CardContent>
            </Card>
            <Card className="transition-all duration-200 hover:shadow-lg">
              <CardContent className="p-4 text-center">
                <TrendingUp className="mx-auto h-8 w-8 text-[#4a1040]" />
                <p className="mt-2 text-2xl font-bold text-[#4a1040]">{profile.xp.toLocaleString()}</p>
                <p className="text-sm text-gray-600">Total XP</p>
              </CardContent>
            </Card>
          </div>

          {/* Recent Achievements */}
          <Card>
            <CardContent className="p-6">
              <h3 className="mb-4 text-lg font-bold text-gray-900">Recent Achievements</h3>
              <div className="space-y-4">
                {profile.recentAchievements.map((achievement) => (
                  <div
                    key={achievement.id}
                    className="flex items-start gap-4 rounded-lg border border-gray-200 p-4 transition-all duration-200 hover:shadow-md"
                  >
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#ff7043] text-white">
                      <Award className="h-5 w-5" />
                    </div>
                    <div className="flex-1">
                      <h4 className="font-semibold text-gray-900">{achievement.title}</h4>
                      <p className="mt-1 text-sm text-gray-600">{achievement.description}</p>
                      <p className="mt-1 text-xs text-gray-500">{achievement.date}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Upcoming Events */}
          <Card>
            <CardContent className="p-6">
              <h3 className="mb-4 text-lg font-bold text-gray-900">Upcoming Events</h3>
              <div className="space-y-3">
                {profile.upcomingEvents.map((event) => (
                  <div
                    key={event.id}
                    className="flex items-center justify-between rounded-lg border border-gray-200 p-4 transition-all duration-200 hover:bg-gray-50"
                  >
                    <div>
                      <h4 className="font-semibold text-gray-900">{event.title}</h4>
                      <p className="mt-1 text-sm text-gray-600">{event.date}</p>
                    </div>
                    <Button
                      size="sm"
                      variant="outline"
                      className="border-[#4a1040] text-[#4a1040] hover:bg-[#4a1040] hover:text-white"
                    >
                      View Details
                    </Button>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

