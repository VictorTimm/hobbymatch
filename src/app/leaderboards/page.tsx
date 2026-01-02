"use client";

import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Trophy, Medal, Award, TrendingUp, Star } from "lucide-react";
import { cn } from "@/lib/utils";

type LeaderboardEntry = {
  rank: number;
  name: string;
  xp: number;
  level: number;
  eventsAttended: number;
  badges: number;
  change: number; // position change
};

const mockLeaderboard: LeaderboardEntry[] = [
  {
    rank: 1,
    name: "Sarah Chen",
    xp: 15420,
    level: 12,
    eventsAttended: 45,
    badges: 18,
    change: 0,
  },
  {
    rank: 2,
    name: "Mike Johnson",
    xp: 14230,
    level: 11,
    eventsAttended: 38,
    badges: 15,
    change: 1,
  },
  {
    rank: 3,
    name: "Emma Wilson",
    xp: 13890,
    level: 11,
    eventsAttended: 42,
    badges: 16,
    change: -1,
  },
  {
    rank: 4,
    name: "Alex Rivera",
    xp: 12560,
    level: 10,
    eventsAttended: 35,
    badges: 12,
    change: 2,
  },
  {
    rank: 5,
    name: "John Doe",
    xp: 11240,
    level: 9,
    eventsAttended: 28,
    badges: 10,
    change: 0,
  },
  {
    rank: 6,
    name: "Lisa Park",
    xp: 10890,
    level: 9,
    eventsAttended: 32,
    badges: 11,
    change: -2,
  },
  {
    rank: 7,
    name: "David Kim",
    xp: 9870,
    level: 8,
    eventsAttended: 26,
    badges: 9,
    change: 1,
  },
  {
    rank: 8,
    name: "Maria Garcia",
    xp: 9450,
    level: 8,
    eventsAttended: 24,
    badges: 8,
    change: -1,
  },
  {
    rank: 9,
    name: "Robert Taylor",
    xp: 8920,
    level: 7,
    eventsAttended: 22,
    badges: 7,
    change: 0,
  },
  {
    rank: 10,
    name: "Jennifer Lee",
    xp: 8560,
    level: 7,
    eventsAttended: 20,
    badges: 6,
    change: 3,
  },
];

const categories = ["Overall", "Events", "XP", "Badges"];

export default function LeaderboardsPage() {
  const [selectedCategory, setSelectedCategory] = useState("Overall");
  const currentUser = mockLeaderboard.find(entry => entry.name === "John Doe") || mockLeaderboard[4];

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Header Section */}
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-900">Leaderboards</h1>
        <p className="mt-2 text-gray-600">
          See who's leading the way in events, XP, and community engagement
        </p>
      </div>

      {/* Category Tabs */}
      <div className="flex flex-wrap gap-2">
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => setSelectedCategory(category)}
            className={cn(
              "rounded-lg px-4 py-2 text-sm font-medium transition-all duration-200 hover:scale-105 active:scale-95",
              selectedCategory === category
                ? "bg-[#4a1040] text-white shadow-md"
                : "bg-gray-100 text-gray-700 hover:bg-gray-200"
            )}
          >
            {category}
          </button>
        ))}
      </div>

      {/* Top 3 Podium */}
      <div className="grid gap-4 md:grid-cols-3">
        {mockLeaderboard.slice(0, 3).map((entry, index) => {
          const medals = [Trophy, Medal, Award];
          const MedalIcon = medals[index];
          const colors = [
            "bg-gradient-to-b from-yellow-400 to-yellow-600",
            "bg-gradient-to-b from-gray-300 to-gray-500",
            "bg-gradient-to-b from-orange-400 to-orange-600",
          ];

          return (
            <Card
              key={entry.rank}
              className={cn(
                "transition-all duration-200 hover:shadow-lg hover:scale-105",
                index === 0 && "md:order-2",
                index === 1 && "md:order-1",
                index === 2 && "md:order-3"
              )}
            >
              <CardContent className="p-6 text-center">
                <div className={cn(
                  "mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full text-white",
                  colors[index]
                )}>
                  <MedalIcon className="h-8 w-8" />
                </div>
                <div className="mb-2 text-2xl font-bold text-[#4a1040]">#{entry.rank}</div>
                <h3 className="text-lg font-bold text-gray-900">{entry.name}</h3>
                <p className="mt-1 text-sm text-gray-600">Level {entry.level}</p>
                <div className="mt-4 space-y-1 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-600">XP:</span>
                    <span className="font-semibold text-[#4a1040]">{entry.xp.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Events:</span>
                    <span className="font-semibold">{entry.eventsAttended}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Badges:</span>
                    <span className="font-semibold text-[#ff7043]">{entry.badges}</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Full Leaderboard */}
      <Card>
        <CardContent className="p-6">
          <h2 className="mb-4 text-xl font-bold text-gray-900">Full Rankings</h2>
          <div className="space-y-2">
            {mockLeaderboard.map((entry, index) => (
              <div
                key={entry.rank}
                className={cn(
                  "flex items-center gap-4 rounded-lg p-4 transition-all duration-200 hover:bg-gray-50 hover:scale-[1.01]",
                  entry.name === "John Doe" && "bg-[#4a1040]/10 border-2 border-[#4a1040]"
                )}
                style={{ animationDelay: `${index * 0.05}s` }}
              >
                <div className="flex w-12 items-center justify-center">
                  <span className={cn(
                    "text-lg font-bold",
                    entry.rank <= 3 ? "text-[#4a1040]" : "text-gray-400"
                  )}>
                    #{entry.rank}
                  </span>
                </div>
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#4a1040] text-white">
                  <span className="text-sm font-bold">
                    {entry.name.split(" ").map(n => n[0]).join("")}
                  </span>
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <h3 className="font-semibold text-gray-900">{entry.name}</h3>
                    {entry.name === "John Doe" && (
                      <span className="rounded-full bg-[#ff7043] px-2 py-0.5 text-xs font-medium text-white">
                        You
                      </span>
                    )}
                    {entry.change !== 0 && (
                      <div className={cn(
                        "flex items-center gap-1 text-xs",
                        entry.change > 0 ? "text-green-600" : "text-red-600"
                      )}>
                        <TrendingUp className={cn(
                          "h-3 w-3",
                          entry.change < 0 && "rotate-180"
                        )} />
                        <span>{Math.abs(entry.change)}</span>
                      </div>
                    )}
                  </div>
                  <div className="mt-1 flex gap-4 text-sm text-gray-600">
                    <span>Level {entry.level}</span>
                    <span>{entry.xp.toLocaleString()} XP</span>
                    <span>{entry.eventsAttended} events</span>
                    <span className="flex items-center gap-1">
                      <Star className="h-3 w-3 text-[#ff7043]" />
                      {entry.badges} badges
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Your Stats Card */}
      <Card className="bg-gradient-to-r from-[#4a1040] to-[#6b1a5a] text-white">
        <CardContent className="p-6">
          <h2 className="mb-4 text-xl font-bold">Your Current Standing</h2>
          <div className="grid gap-4 md:grid-cols-4">
            <div>
              <p className="text-sm opacity-90">Rank</p>
              <p className="mt-1 text-2xl font-bold">#{currentUser.rank}</p>
            </div>
            <div>
              <p className="text-sm opacity-90">Level</p>
              <p className="mt-1 text-2xl font-bold">{currentUser.level}</p>
            </div>
            <div>
              <p className="text-sm opacity-90">Total XP</p>
              <p className="mt-1 text-2xl font-bold">{currentUser.xp.toLocaleString()}</p>
            </div>
            <div>
              <p className="text-sm opacity-90">Badges</p>
              <p className="mt-1 text-2xl font-bold">{currentUser.badges}</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

