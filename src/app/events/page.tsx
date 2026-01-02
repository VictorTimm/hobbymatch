"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { EventCard } from "@/components/event-card";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Calendar, MapPin, Users, Search, Filter, Clock } from "lucide-react";
import { cn } from "@/lib/utils";

type Event = {
  id: string;
  title: string;
  description: string;
  date: string;
  time: string;
  location: string;
  category: string;
  participants: number;
  maxParticipants?: number;
  organizer: string;
  isJoined?: boolean;
};

const mockEvents: Event[] = [
  {
    id: "1",
    title: "Morning Yoga Session",
    description: "Start your day with a peaceful yoga session. All levels welcome. Bring your own mat.",
    date: "Today",
    time: "9:00 AM",
    location: "Conference Room A",
    category: "Fitness",
    participants: 5,
    maxParticipants: 15,
    organizer: "Sarah Chen",
    isJoined: false,
  },
  {
    id: "2",
    title: "Chess Tournament",
    description: "Join us for a friendly chess tournament. Beginners and experts both welcome!",
    date: "Today",
    time: "12:30 PM",
    location: "Break Room",
    category: "Games",
    participants: 8,
    maxParticipants: 12,
    organizer: "Mike Johnson",
    isJoined: true,
  },
  {
    id: "3",
    title: "Cycling Club Ride",
    description: "Weekend cycling adventure through scenic routes. Bring your bike and helmet!",
    date: "Wed, Jan 15",
    time: "2:00 PM",
    location: "Central Park",
    category: "Sports",
    participants: 12,
    maxParticipants: 20,
    organizer: "Alex Rivera",
    isJoined: false,
  },
  {
    id: "4",
    title: "Art Workshop: Watercolor Basics",
    description: "Learn the fundamentals of watercolor painting. Materials provided for first-time attendees.",
    date: "Thu, Jan 16",
    time: "5:00 PM",
    location: "Creative Studio",
    category: "Arts",
    participants: 6,
    maxParticipants: 10,
    organizer: "Emma Wilson",
    isJoined: false,
  },
  {
    id: "5",
    title: "Band Practice Session",
    description: "Weekly band practice for musicians of all skill levels. Bring your instrument!",
    date: "Fri, Jan 17",
    time: "6:00 PM",
    location: "Music Room",
    category: "Music",
    participants: 4,
    maxParticipants: 8,
    organizer: "David Kim",
    isJoined: false,
  },
  {
    id: "6",
    title: "Photography Walk",
    description: "Explore the city with fellow photographers. Capture stunning urban landscapes.",
    date: "Sat, Jan 18",
    time: "10:00 AM",
    location: "Downtown District",
    category: "Photography",
    participants: 9,
    maxParticipants: 15,
    organizer: "Lisa Park",
    isJoined: false,
  },
  {
    id: "7",
    title: "Book Club Discussion",
    description: "Join our monthly book club discussion. This month: 'The Midnight Library' by Matt Haig.",
    date: "Mon, Jan 20",
    time: "7:00 PM",
    location: "Library Conference Room",
    category: "Reading",
    participants: 11,
    maxParticipants: 15,
    organizer: "Robert Taylor",
    isJoined: false,
  },
  {
    id: "8",
    title: "Cooking Class: Italian Cuisine",
    description: "Learn to make authentic Italian pasta dishes from scratch. Tasting included!",
    date: "Tue, Jan 21",
    time: "6:30 PM",
    location: "Company Kitchen",
    category: "Cooking",
    participants: 7,
    maxParticipants: 12,
    organizer: "Maria Garcia",
    isJoined: false,
  },
];

const categories = ["All", "Fitness", "Games", "Sports", "Arts", "Music", "Photography", "Reading", "Cooking"];

export default function EventsPage() {
  const router = useRouter();
  const [events, setEvents] = useState<Event[]>(mockEvents);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [showFilters, setShowFilters] = useState(false);

  const handleJoin = (id: string) => {
    setEvents(events.map(event =>
      event.id === id ? { ...event, isJoined: !event.isJoined } : event
    ));
    console.log(`Toggled join for event ${id}`);
  };

  const filteredEvents = events.filter(event => {
    const matchesSearch = event.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      event.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === "All" || event.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Header Section */}
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-900">Discover Events</h1>
        <p className="mt-2 text-gray-600">
          Find exciting activities and connect with colleagues who share your interests
        </p>
      </div>

      {/* Search and Filter Bar */}
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="Search events..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full rounded-lg border border-gray-300 bg-white py-2 pl-10 pr-4 text-sm focus:border-[#4a1040] focus:outline-none focus:ring-2 focus:ring-[#4a1040]/20"
          />
        </div>
        <Button
          variant="outline"
          onClick={() => setShowFilters(!showFilters)}
          className="border-[#4a1040] text-[#4a1040] hover:bg-[#4a1040] hover:text-white transition-all duration-200 hover:scale-105 active:scale-95"
        >
          <Filter className="mr-2 h-4 w-4" />
          Filters
        </Button>
      </div>

      {/* Category Filters */}
      {showFilters && (
        <Card className="animate-scaleIn">
          <CardContent className="p-4">
            <div className="flex flex-wrap gap-2">
              {categories.map((category) => (
                <Button
                  key={category}
                  variant={selectedCategory === category ? "default" : "outline"}
                  size="sm"
                  onClick={() => setSelectedCategory(category)}
                  className={cn(
                    "transition-all duration-200 hover:scale-105 active:scale-95",
                    selectedCategory === category
                      ? "bg-[#4a1040] text-white hover:bg-[#6b1a5a]"
                      : "border-gray-300 hover:border-[#4a1040]"
                  )}
                >
                  {category}
                </Button>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Events Grid */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filteredEvents.map((event, index) => (
          <div
            key={event.id}
            className="animate-fadeIn"
            style={{ animationDelay: `${index * 0.1}s` }}
          >
            <Card className="h-full cursor-pointer transition-all duration-200 hover:shadow-lg hover:scale-[1.02] active:scale-95">
              <CardContent className="p-6">
                <div className="mb-4 flex items-start justify-between">
                  <div className="flex-1">
                    <h3 className="text-lg font-bold text-gray-900">{event.title}</h3>
                    <p className="mt-1 text-sm text-gray-500">{event.category}</p>
                  </div>
                  {event.isJoined && (
                    <span className="rounded-full bg-[#ff7043] px-2 py-1 text-xs font-medium text-white">
                      Joined
                    </span>
                  )}
                </div>

                <p className="mb-4 line-clamp-2 text-sm text-gray-600">{event.description}</p>

                <div className="mb-4 space-y-2">
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <Calendar className="h-4 w-4 text-[#4a1040]" />
                    <span>{event.date}</span>
                    <Clock className="ml-2 h-4 w-4 text-[#4a1040]" />
                    <span>{event.time}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <MapPin className="h-4 w-4 text-[#4a1040]" />
                    <span>{event.location}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <Users className="h-4 w-4 text-[#4a1040]" />
                    <span>
                      {event.participants} / {event.maxParticipants} participants
                    </span>
                  </div>
                  <p className="text-xs text-gray-500">Organized by {event.organizer}</p>
                </div>

                <div className="flex gap-2">
                  <Button
                    variant={event.isJoined ? "secondary" : "default"}
                    className={cn(
                      "flex-1 transition-all duration-200 hover:scale-105 active:scale-95",
                      event.isJoined
                        ? "bg-[#ff7043] text-white hover:bg-[#ff8a65]"
                        : "bg-[#4a1040] text-white hover:bg-[#6b1a5a]"
                    )}
                    onClick={(e) => {
                      e.stopPropagation();
                      handleJoin(event.id);
                    }}
                  >
                    {event.isJoined ? "Leave" : "Join Event"}
                  </Button>
                  <Button
                    variant="outline"
                    className="border-[#4a1040] text-[#4a1040] hover:bg-[#4a1040] hover:text-white transition-all duration-200"
                    onClick={() => router.push(`/events/${event.id}`)}
                  >
                    Details
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        ))}
      </div>

      {filteredEvents.length === 0 && (
        <Card className="animate-fadeIn">
          <CardContent className="p-12 text-center">
            <p className="text-lg text-gray-600">No events found</p>
            <p className="mt-2 text-sm text-gray-500">
              Try adjusting your search or filters
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}

