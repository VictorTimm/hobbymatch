"use client";

import { useParams, useRouter } from "next/navigation";
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";
import { User, Award, Calendar, TrendingUp } from "lucide-react";
import { getMockProfile } from "@/data/mockProfiles";

export default function ViewProfilePage() {
  const params = useParams();
  const router = useRouter();
  const id = params.id as string;
  const profile = getMockProfile(id);

  if (!profile) {
    return (
      <div className="space-y-6 animate-fadeIn">
        <h1 className="text-3xl font-bold text-gray-900">Profile not found</h1>
        <p className="text-gray-600">This profile is not available.</p>
        <Button
          className="bg-[#4a1040] text-white hover:bg-[#6b1a5a]"
          onClick={() => router.push("/")}
        >
          Back to dashboard
        </Button>
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-fadeIn">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Profile</h1>
          <p className="mt-2 text-gray-600">View colleague profile and activity</p>
        </div>
        <div className="flex gap-2">
          <Button
            variant="outline"
            className="border-[#4a1040] text-[#4a1040] hover:bg-[#4a1040] hover:text-white"
            onClick={() => router.push("/")}
          >
            Back to dashboard
          </Button>
          <Button className="bg-[#4a1040] text-white hover:bg-[#6b1a5a]">
            Connect
          </Button>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-1">
          <Card className="transition-all duration-200 hover:shadow-lg">
            <CardContent className="p-6">
              <div className="text-center">
                <div className="mx-auto mb-4 flex h-24 w-24 items-center justify-center rounded-full bg-[#4a1040] text-white">
                  <User className="h-12 w-12" />
                </div>
                <h2 className="mb-2 text-xl font-bold text-gray-900">{profile.name}</h2>
                <p className="text-sm text-gray-600">Level {profile.level}</p>
                <div className="mt-4">
                  <Progress
                    value={(profile.xp / (profile.xp + profile.xpToNext)) * 100}
                    className="h-2 [&>div]:bg-[#4a1040]"
                  />
                  <p className="mt-2 text-sm text-gray-600">
                    {profile.xp.toLocaleString()} /{" "}
                    {(profile.xp + profile.xpToNext).toLocaleString()} XP
                  </p>
                </div>
              </div>
              <p className="mt-6 border-t border-gray-200 pt-6 text-center text-sm text-gray-500">
                Contact via Connect
              </p>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6 lg:col-span-2">
          <Card>
            <CardContent className="p-6">
              <h3 className="mb-4 text-lg font-bold text-gray-900">About</h3>
              <p className="text-gray-600">{profile.bio}</p>
            </CardContent>
          </Card>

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

          <div className="grid gap-4 md:grid-cols-3">
            <Card className="transition-all duration-200 hover:shadow-lg">
              <CardContent className="p-4 text-center">
                <Calendar className="mx-auto h-8 w-8 text-[#4a1040]" />
                <p className="mt-2 text-2xl font-bold text-[#4a1040]">
                  {profile.eventsAttended}
                </p>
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
                <p className="mt-2 text-2xl font-bold text-[#4a1040]">
                  {profile.xp.toLocaleString()}
                </p>
                <p className="text-sm text-gray-600">Total XP</p>
              </CardContent>
            </Card>
          </div>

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
                      <p className="mt-1 text-sm text-gray-600">
                        {achievement.description}
                      </p>
                      <p className="mt-1 text-xs text-gray-500">{achievement.date}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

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
