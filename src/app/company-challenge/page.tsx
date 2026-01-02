"use client";

import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";
import { Trophy, Users, Target, Calendar, Award, TrendingUp } from "lucide-react";
import { cn } from "@/lib/utils";

type TeamMember = {
  id: string;
  name: string;
  contribution: number;
  avatar?: string;
};

const mockTeamMembers: TeamMember[] = [
  { id: "1", name: "Sarah Chen", contribution: 1250 },
  { id: "2", name: "Mike Johnson", contribution: 980 },
  { id: "3", name: "Emma Wilson", contribution: 1120 },
  { id: "4", name: "Alex Rivera", contribution: 890 },
  { id: "5", name: "John Doe", contribution: 1050 },
  { id: "6", name: "Lisa Park", contribution: 750 },
];

const challengeDetails = {
  title: "December Fitness Challenge",
  description: "Join your team in a month-long fitness challenge! Complete daily activities, track your progress, and compete for the top spot. The team with the highest average participation wins amazing prizes.",
  startDate: "December 1, 2024",
  endDate: "December 31, 2024",
  teamProgress: 75,
  yourProgress: 68,
  teamGoal: 10000,
  teamCurrent: 7500,
  yourGoal: 1500,
  yourCurrent: 1050,
  teamRank: 3,
  totalTeams: 12,
  activities: [
    { name: "Morning Yoga", points: 50, completed: true },
    { name: "Cycling Club", points: 75, completed: true },
    { name: "Running Group", points: 100, completed: false },
    { name: "Swimming Session", points: 80, completed: false },
    { name: "Gym Workout", points: 60, completed: true },
  ],
};

export default function CompanyChallengePage() {
  const [selectedTab, setSelectedTab] = useState<"overview" | "team" | "activities">("overview");

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Header Section */}
      <div className="mb-6">
        <div className="flex items-center gap-2 text-sm text-gray-600">
          <Calendar className="h-4 w-4" />
          <span>{challengeDetails.startDate} - {challengeDetails.endDate}</span>
        </div>
        <h1 className="mt-2 text-3xl font-bold text-gray-900">{challengeDetails.title}</h1>
        <p className="mt-2 text-gray-600">{challengeDetails.description}</p>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card className="transition-all duration-200 hover:shadow-lg">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Team Progress</p>
                <p className="mt-1 text-2xl font-bold text-[#4a1040]">{challengeDetails.teamProgress}%</p>
              </div>
              <Target className="h-8 w-8 text-[#4a1040]" />
            </div>
            <Progress value={challengeDetails.teamProgress} className="mt-2 h-2 [&>div]:bg-[#4a1040]" />
          </CardContent>
        </Card>
        <Card className="transition-all duration-200 hover:shadow-lg">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Your Progress</p>
                <p className="mt-1 text-2xl font-bold text-[#ff7043]">{challengeDetails.yourProgress}%</p>
              </div>
              <TrendingUp className="h-8 w-8 text-[#ff7043]" />
            </div>
            <Progress value={challengeDetails.yourProgress} className="mt-2 h-2 [&>div]:bg-[#ff7043]" />
          </CardContent>
        </Card>
        <Card className="transition-all duration-200 hover:shadow-lg">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Team Rank</p>
                <p className="mt-1 text-2xl font-bold text-[#4a1040]">#{challengeDetails.teamRank}</p>
              </div>
              <Trophy className="h-8 w-8 text-[#4a1040]" />
            </div>
            <p className="mt-2 text-xs text-gray-500">Out of {challengeDetails.totalTeams} teams</p>
          </CardContent>
        </Card>
        <Card className="transition-all duration-200 hover:shadow-lg">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Team Members</p>
                <p className="mt-1 text-2xl font-bold text-[#4a1040]">{mockTeamMembers.length}</p>
              </div>
              <Users className="h-8 w-8 text-[#4a1040]" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 border-b border-gray-200">
        {[
          { id: "overview", label: "Overview" },
          { id: "team", label: "Team" },
          { id: "activities", label: "Activities" },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setSelectedTab(tab.id as typeof selectedTab)}
            className={cn(
              "border-b-2 px-4 py-2 text-sm font-medium transition-colors",
              selectedTab === tab.id
                ? "border-[#4a1040] text-[#4a1040]"
                : "border-transparent text-gray-600 hover:text-gray-900"
            )}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      {selectedTab === "overview" && (
        <div className="grid gap-6 md:grid-cols-2">
          <Card>
            <CardContent className="p-6">
              <h3 className="mb-4 text-lg font-bold text-gray-900">Team Goal Progress</h3>
              <div className="mb-4">
                <div className="mb-2 flex justify-between text-sm">
                  <span className="text-gray-600">Team Total</span>
                  <span className="font-semibold text-[#4a1040]">
                    {challengeDetails.teamCurrent.toLocaleString()} / {challengeDetails.teamGoal.toLocaleString()} points
                  </span>
                </div>
                <Progress value={challengeDetails.teamProgress} className="h-3 [&>div]:bg-[#4a1040]" />
              </div>
              <p className="text-sm text-gray-600">
                Your team needs {challengeDetails.teamGoal - challengeDetails.teamCurrent} more points to reach the goal!
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <h3 className="mb-4 text-lg font-bold text-gray-900">Your Personal Goal</h3>
              <div className="mb-4">
                <div className="mb-2 flex justify-between text-sm">
                  <span className="text-gray-600">Your Points</span>
                  <span className="font-semibold text-[#ff7043]">
                    {challengeDetails.yourCurrent} / {challengeDetails.yourGoal} points
                  </span>
                </div>
                <Progress value={challengeDetails.yourProgress} className="h-3 [&>div]:bg-[#ff7043]" />
              </div>
              <p className="text-sm text-gray-600">
                You need {challengeDetails.yourGoal - challengeDetails.yourCurrent} more points to reach your personal goal!
              </p>
            </CardContent>
          </Card>
        </div>
      )}

      {selectedTab === "team" && (
        <Card>
          <CardContent className="p-6">
            <h3 className="mb-4 text-lg font-bold text-gray-900">Team Members</h3>
            <div className="space-y-3">
              {mockTeamMembers
                .sort((a, b) => b.contribution - a.contribution)
                .map((member, index) => (
                  <div
                    key={member.id}
                    className={cn(
                      "flex items-center gap-4 rounded-lg p-4 transition-all duration-200 hover:bg-gray-50",
                      member.name === "John Doe" && "bg-[#4a1040]/10 border border-[#4a1040]"
                    )}
                  >
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#4a1040] text-white">
                      <span className="text-sm font-bold">
                        {member.name.split(" ").map(n => n[0]).join("")}
                      </span>
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <span className="font-semibold text-gray-900">{member.name}</span>
                        {member.name === "John Doe" && (
                          <span className="rounded-full bg-[#ff7043] px-2 py-0.5 text-xs font-medium text-white">
                            You
                          </span>
                        )}
                      </div>
                      <div className="mt-1 flex items-center gap-2 text-sm text-gray-600">
                        <Award className="h-3 w-3 text-[#ff7043]" />
                        <span>{member.contribution} points</span>
                      </div>
                    </div>
                    <div className="text-lg font-bold text-[#4a1040]">#{index + 1}</div>
                  </div>
                ))}
            </div>
          </CardContent>
        </Card>
      )}

      {selectedTab === "activities" && (
        <Card>
          <CardContent className="p-6">
            <h3 className="mb-4 text-lg font-bold text-gray-900">Challenge Activities</h3>
            <div className="space-y-3">
              {challengeDetails.activities.map((activity, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between rounded-lg border border-gray-200 p-4 transition-all duration-200 hover:shadow-md"
                >
                  <div className="flex items-center gap-4">
                    <div className={cn(
                      "flex h-10 w-10 items-center justify-center rounded-full",
                      activity.completed ? "bg-[#4a1040] text-white" : "bg-gray-200 text-gray-600"
                    )}>
                      {activity.completed ? "✓" : index + 1}
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900">{activity.name}</h4>
                      <p className="text-sm text-gray-600">{activity.points} points</p>
                    </div>
                  </div>
                  {activity.completed ? (
                    <span className="rounded-full bg-[#ff7043] px-3 py-1 text-sm font-medium text-white">
                      Completed
                    </span>
                  ) : (
                    <Button
                      size="sm"
                      className="bg-[#4a1040] text-white hover:bg-[#6b1a5a] transition-all duration-200 hover:scale-105 active:scale-95"
                      onClick={() => console.log(`Join ${activity.name}`)}
                    >
                      Join Activity
                    </Button>
                  )}
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}

