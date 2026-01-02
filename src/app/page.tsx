"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { EventCard } from "@/components/event-card";
import { cn } from "@/lib/utils";
import { 
  User, 
  Award,
  Info
} from "lucide-react";

// Mock data types
type Activity = {
  id: string;
  title: string;
  time: string;
  location: string;
  participants: number;
  isJoined?: boolean;
};

type Event = {
  id: string;
  title: string;
  date: string;
  time: string;
  joined: number;
};

type Match = {
  id: string;
  name: string;
  matchPercentage: number;
  isConnected?: boolean;
};

type FeedActivity = {
  id: string;
  type: 'event_created' | 'badge_earned' | 'event_joined';
  message: string;
  timestamp: string;
};

export default function Dashboard() {
  const router = useRouter();
  
  // Mock data
  const todaysActivities: Activity[] = [
    {
      id: "1",
      title: "Morning Yoga",
      time: "9:00 AM",
      location: "Conference Room A",
      participants: 5,
      isJoined: false,
    },
    {
      id: "2",
      title: "Chess Tournament",
      time: "12:30 PM",
      location: "Break Room",
      participants: 8,
      isJoined: true,
    },
  ];

  const thisWeekEvents: Event[] = [
    {
      id: "3",
      title: "Cycling Club",
      date: "Wed",
      time: "2:00 PM",
      joined: 12,
    },
    {
      id: "4",
      title: "Art Workshop",
      date: "Thu",
      time: "5:00 PM",
      joined: 6,
    },
    {
      id: "5",
      title: "Band Practice",
      date: "Fri",
      time: "6:00 PM",
      joined: 4,
    },
  ];

  const suggestedMatches: Match[] = [
    {
      id: "1",
      name: "Emma Wilson",
      matchPercentage: 85,
      isConnected: false,
    },
    {
      id: "2",
      name: "Alex Chen",
      matchPercentage: 78,
      isConnected: false,
    },
  ];

  const activityFeed: FeedActivity[] = [
    {
      id: "1",
      type: "event_created",
      message: "Sarah created a new event",
      timestamp: "2 hours ago",
    },
    {
      id: "2",
      type: "badge_earned",
      message: "You earned a badge!",
      timestamp: "4 hours ago",
    },
    {
      id: "3",
      type: "event_joined",
      message: "Mike joined your event",
      timestamp: "6 hours ago",
    },
  ];

  // State for join/connect actions
  const [activities, setActivities] = useState<Activity[]>(todaysActivities);
  const [matches, setMatches] = useState<Match[]>(suggestedMatches);

  const handleJoinActivity = (id: string) => {
    setActivities(activities.map(activity => 
      activity.id === id 
        ? { ...activity, isJoined: !activity.isJoined }
        : activity
    ));
    console.log(`Toggled join status for activity ${id}`);
  };

  const handleConnect = (id: string) => {
    setMatches(matches.map(match =>
      match.id === id
        ? { ...match, isConnected: !match.isConnected }
        : match
    ));
    console.log(`Toggled connection status for match ${id}`);
  };

  const handleEventClick = (id: string) => {
    router.push(`/events/${id}`);
    console.log(`Navigating to event ${id}`);
  };

  const handleViewChallenge = () => {
    router.push("/company-challenge");
    console.log("Navigating to company challenge");
  };

  const handleRecommendationClick = (type: string, item: string) => {
    console.log(`Clicked recommendation: ${type} - ${item}`);
    // Navigate to relevant page based on type
    if (type === "Events Near Office") {
      router.push("/events");
    } else {
      router.push("/communities");
    }
  };

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Greeting Section */}
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-900">Good morning, John</h1>
        <p className="mt-2 text-gray-600">Ready for today's activities?</p>
      </div>

      {/* Today's Activities */}
      <section className="animate-fadeIn" style={{ animationDelay: "0.1s" }}>
        <h2 className="mb-4 text-xl font-bold text-gray-900">Today's Activities</h2>
        <div className="grid gap-4 md:grid-cols-2">
          {activities.map((activity) => (
            <EventCard
              key={activity.id}
              id={activity.id}
              title={activity.title}
              time={activity.time}
              location={activity.location}
              participants={activity.participants}
              isJoined={activity.isJoined}
              showJoinButton={true}
              onJoin={handleJoinActivity}
              variant="detailed"
            />
          ))}
        </div>
      </section>

      {/* This Week */}
      <section className="animate-fadeIn" style={{ animationDelay: "0.2s" }}>
        <h2 className="mb-4 text-xl font-bold text-gray-900">This Week</h2>
        <div className="grid gap-4 md:grid-cols-3">
          {thisWeekEvents.map((event) => (
            <EventCard
              key={event.id}
              id={event.id}
              title={event.title}
              date={event.date}
              time={event.time}
              joined={event.joined}
              variant="compact"
            />
          ))}
        </div>
      </section>

      {/* Activity Feed and Suggested Matches - Side by Side */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Activity Feed */}
        <section className="animate-fadeIn" style={{ animationDelay: "0.3s" }}>
          <h2 className="mb-4 text-xl font-bold text-gray-900">Activity Feed</h2>
          <Card>
            <CardContent className="space-y-4 p-4">
              {activityFeed.map((activity) => (
                <div key={activity.id} className="flex items-start gap-3">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gray-100">
                    {activity.type === 'event_created' && <User className="h-4 w-4 text-gray-600" />}
                    {activity.type === 'badge_earned' && <Award className="h-4 w-4 text-gray-600" />}
                    {activity.type === 'event_joined' && <Info className="h-4 w-4 text-gray-600" />}
                  </div>
                  <div className="flex-1">
                    <p className="text-sm text-gray-900">{activity.message}</p>
                    <p className="mt-1 text-xs text-gray-500">{activity.timestamp}</p>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </section>

        {/* Suggested Matches */}
        <section className="animate-fadeIn" style={{ animationDelay: "0.4s" }}>
          <h2 className="mb-4 text-xl font-bold text-gray-900">Suggested Matches</h2>
          <Card>
            <CardContent className="space-y-4 p-4">
              {matches.map((match) => (
                <div key={match.id} className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gray-200">
                      <User className="h-5 w-5 text-gray-600" />
                    </div>
                    <div>
                      <p className="font-medium text-gray-900">{match.name}</p>
                      <p className="text-sm text-gray-500">{match.matchPercentage}% match</p>
                    </div>
                  </div>
                  <Button
                    variant={match.isConnected ? "secondary" : "default"}
                    size="sm"
                    className={cn(
                      "transition-all duration-200 hover:scale-105 active:scale-95",
                      match.isConnected 
                        ? "bg-[#ff7043] text-white hover:bg-[#ff8a65] shadow-md" 
                        : "bg-[#4a1040] text-white hover:bg-[#6b1a5a] shadow-md"
                    )}
                    onClick={() => handleConnect(match.id)}
                  >
                    {match.isConnected ? "Connected" : "Connect"}
                  </Button>
                </div>
              ))}
            </CardContent>
          </Card>
        </section>
      </div>

      {/* Bottom Row: Recommendations, Company Challenge, Your Progress */}
      <div className="grid gap-6 lg:grid-cols-3">
        {/* Recommendations */}
        <section className="animate-fadeIn" style={{ animationDelay: "0.5s" }}>
          <h2 className="mb-4 text-xl font-bold text-gray-900">Recommendations</h2>
          <Card>
            <CardContent className="space-y-4 p-4">
              <div 
                className="cursor-pointer rounded-lg p-3 transition-all duration-200 hover:bg-gray-50 hover:scale-[1.02] active:scale-95"
                onClick={() => handleRecommendationClick("Events Near Office", "Photography Walk")}
              >
                <p className="font-medium text-gray-900">Events Near Office</p>
                <p className="mt-1 text-sm text-gray-600">Photography Walk</p>
              </div>
              <div 
                className="cursor-pointer rounded-lg p-3 transition-all duration-200 hover:bg-gray-50 hover:scale-[1.02] active:scale-95"
                onClick={() => handleRecommendationClick("Seasonal Hobbies", "Winter Sports Club")}
              >
                <p className="font-medium text-gray-900">Seasonal Hobbies</p>
                <p className="mt-1 text-sm text-gray-600">Winter Sports Club</p>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Company Challenge */}
        <section className="animate-fadeIn" style={{ animationDelay: "0.6s" }}>
          <h2 className="mb-4 text-xl font-bold text-gray-900">Company Challenge</h2>
          <Card className="transition-all duration-200 hover:shadow-lg">
            <CardContent className="p-4">
              <h3 className="font-bold text-gray-900">December Fitness</h3>
              <div className="mt-4">
                <Progress value={75} className="h-2 [&>div]:bg-[#ff7043]" />
                <p className="mt-2 text-sm text-gray-600">Your team: 75% complete</p>
              </div>
              <Button
                variant="outline"
                className="mt-4 w-full border-[#4a1040] text-[#4a1040] hover:bg-[#4a1040] hover:text-white transition-all duration-200 hover:scale-105 active:scale-95"
                onClick={handleViewChallenge}
              >
                View Details
              </Button>
            </CardContent>
          </Card>
        </section>

        {/* Your Progress */}
        <section className="animate-fadeIn" style={{ animationDelay: "0.7s" }}>
          <h2 className="mb-4 text-xl font-bold text-gray-900">Your Progress</h2>
          <Card className="transition-all duration-200 hover:shadow-lg">
            <CardContent className="p-4">
              <div className="mb-4">
                <p className="text-2xl font-bold text-[#4a1040]">Level 5</p>
                <p className="mt-1 text-sm text-gray-600">2,340 XP</p>
              </div>
              <Progress value={65} className="h-2 [&>div]:bg-[#4a1040]" />
              <div className="mt-4 grid grid-cols-2 gap-4">
                <div>
                  <p className="text-2xl font-bold text-[#4a1040]">12</p>
                  <p className="text-sm text-gray-600">Events</p>
                </div>
                <div>
                  <p className="text-2xl font-bold text-[#ff7043]">5</p>
                  <p className="text-sm text-gray-600">Badges</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </section>
      </div>
    </div>
  );
}
