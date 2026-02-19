"use client";

import { useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Calendar, MapPin, Users, Clock, User, Share2 } from "lucide-react";
import { cn } from "@/lib/utils";

type EventAgendaItem = {
  time: string;
  activity: string;
};

type EventDetail = {
  id: string;
  title: string;
  description: string;
  fullDescription: string;
  date: string;
  time: string;
  location: string;
  category: string;
  participants: number;
  maxParticipants: number;
  organizer: {
    name: string;
    email: string;
    bio: string;
  };
  isJoined: boolean;
  requirements: string[];
  agenda: EventAgendaItem[];
};

const mockEventDetails: Record<string, EventDetail> = {
  "1": {
    id: "1",
    title: "Morning Yoga Session",
    description: "Start your day with a peaceful yoga session designed to energize your body and calm your mind. This session is perfect for all levels, from complete beginners to experienced practitioners. We'll focus on gentle stretches, breathing exercises, and mindfulness techniques.",
    fullDescription: "Join us for an invigorating morning yoga session that combines physical movement with mental clarity. Our experienced instructor will guide you through a series of poses that will help you build strength, improve flexibility, and reduce stress. Whether you're looking to start a new fitness routine or deepen your existing practice, this session is designed to meet you where you are.",
    date: "Today",
    time: "9:00 AM - 10:00 AM",
    location: "Conference Room A, 3rd Floor",
    category: "Fitness",
    participants: 5,
    maxParticipants: 15,
    organizer: {
      name: "Sarah Chen",
      email: "sarah.chen@company.com",
      bio: "Certified yoga instructor with 5+ years of experience",
    },
    isJoined: false,
    requirements: ["Yoga mat (provided if needed)", "Comfortable clothing", "Water bottle"],
    agenda: [
      { time: "9:00 AM", activity: "Welcome & Introduction" },
      { time: "9:05 AM", activity: "Warm-up & Breathing Exercises" },
      { time: "9:15 AM", activity: "Main Yoga Flow" },
      { time: "9:45 AM", activity: "Cool-down & Meditation" },
      { time: "9:55 AM", activity: "Closing & Q&A" },
    ],
  },
  "2": {
    id: "2",
    title: "Chess Tournament",
    description: "Join us for a friendly chess tournament. Beginners and experts both welcome!",
    fullDescription: "Test your strategic thinking in our monthly chess tournament. Players of all skill levels are welcome to participate. The tournament will be conducted in a Swiss-style format, ensuring everyone gets multiple games regardless of their performance. Prizes will be awarded to the top three players!",
    date: "Today",
    time: "12:30 PM - 2:30 PM",
    location: "Break Room, 2nd Floor",
    category: "Games",
    participants: 8,
    maxParticipants: 12,
    organizer: {
      name: "Mike Johnson",
      email: "mike.johnson@company.com",
      bio: "Chess enthusiast and tournament organizer",
    },
    isJoined: true,
    requirements: ["Basic chess knowledge", "Enthusiasm to learn"],
    agenda: [
      { time: "12:30 PM", activity: "Registration & Pairing" },
      { time: "12:45 PM", activity: "Round 1" },
      { time: "1:15 PM", activity: "Round 2" },
      { time: "1:45 PM", activity: "Round 3" },
      { time: "2:15 PM", activity: "Final Round & Awards" },
    ],
  },
};

const mockParticipants = [
  { id: "1", name: "Sarah Chen", joinedAt: "2 days ago" },
  { id: "2", name: "Mike Johnson", joinedAt: "1 day ago" },
  { id: "3", name: "Emma Wilson", joinedAt: "3 days ago" },
  { id: "4", name: "Alex Rivera", joinedAt: "1 day ago" },
  { id: "5", name: "John Doe", joinedAt: "Just now" },
];

export default function EventDetailPage() {
  const params = useParams();
  const router = useRouter();
  const eventId = params.id as string;
  const [event, setEvent] = useState(mockEventDetails[eventId] || mockEventDetails["1"]);
  const [isJoined, setIsJoined] = useState(event.isJoined);

  const handleJoin = () => {
    setIsJoined(!isJoined);
    setEvent({ ...event, isJoined: !isJoined, participants: isJoined ? event.participants - 1 : event.participants + 1 });
    console.log(`${isJoined ? "Left" : "Joined"} event ${eventId}`);
  };

  const handleShare = () => {
    console.log("Sharing event:", eventId);
    if (navigator.share) {
      navigator.share({
        title: event.title,
        text: event.description,
        url: window.location.href,
      });
    } else {
      navigator.clipboard.writeText(window.location.href);
      alert("Event link copied to clipboard!");
    }
  };

  if (!event) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <Card>
          <CardContent className="p-12 text-center">
            <h2 className="text-2xl font-bold text-gray-900">Event Not Found</h2>
            <p className="mt-2 text-gray-600">The event you&apos;re looking for doesn&apos;t exist.</p>
            <Button
              className="mt-4 bg-[#4a1040] text-white hover:bg-[#6b1a5a]"
              onClick={() => router.push("/events")}
            >
              Back to Events
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Header */}
      <div className="mb-6">
        <Button
          variant="outline"
          onClick={() => router.back()}
          className="mb-4 border-[#4a1040] text-[#4a1040] hover:bg-[#4a1040] hover:text-white"
        >
          ← Back
        </Button>
        <div className="flex items-start justify-between">
          <div>
            <div className="mb-2 flex items-center gap-2">
              <span className="rounded-full bg-[#4a1040]/10 px-3 py-1 text-sm font-medium text-[#4a1040]">
                {event.category}
              </span>
              {isJoined && (
                <span className="rounded-full bg-[#ff7043] px-3 py-1 text-sm font-medium text-white">
                  Joined
                </span>
              )}
            </div>
            <h1 className="text-3xl font-bold text-gray-900">{event.title}</h1>
            <p className="mt-2 text-lg text-gray-600">{event.description}</p>
          </div>
          <Button
            variant="outline"
            onClick={handleShare}
            className="border-[#4a1040] text-[#4a1040] hover:bg-[#4a1040] hover:text-white transition-all duration-200 hover:scale-105 active:scale-95"
          >
            <Share2 className="mr-2 h-4 w-4" />
            Share
          </Button>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-6">
          {/* Full Description */}
          <Card>
            <CardContent className="p-6">
              <h2 className="mb-4 text-xl font-bold text-gray-900">About This Event</h2>
              <p className="text-gray-600 leading-relaxed">{event.fullDescription}</p>
            </CardContent>
          </Card>

          {/* Event Details */}
          <Card>
            <CardContent className="p-6">
              <h2 className="mb-4 text-xl font-bold text-gray-900">Event Details</h2>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <Calendar className="mt-0.5 h-5 w-5 text-[#4a1040]" />
                  <div>
                    <p className="font-semibold text-gray-900">Date & Time</p>
                    <p className="text-gray-600">{event.date}</p>
                    <p className="text-gray-600">{event.time}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-5 w-5 text-[#4a1040]" />
                  <div>
                    <p className="font-semibold text-gray-900">Location</p>
                    <p className="text-gray-600">{event.location}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Users className="mt-0.5 h-5 w-5 text-[#4a1040]" />
                  <div>
                    <p className="font-semibold text-gray-900">Participants</p>
                    <p className="text-gray-600">
                      {event.participants} of {event.maxParticipants} spots filled
                    </p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Agenda */}
          <Card>
            <CardContent className="p-6">
              <h2 className="mb-4 text-xl font-bold text-gray-900">Agenda</h2>
              <div className="space-y-3">
                {event.agenda.map((item: EventAgendaItem, index: number) => (
                  <div
                    key={index}
                    className="flex gap-4 rounded-lg border border-gray-200 p-4 transition-all duration-200 hover:bg-gray-50"
                  >
                    <div className="flex-shrink-0">
                      <Clock className="h-5 w-5 text-[#4a1040]" />
                    </div>
                    <div className="flex-1">
                      <p className="font-semibold text-gray-900">{item.time}</p>
                      <p className="text-gray-600">{item.activity}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Requirements */}
          <Card>
            <CardContent className="p-6">
              <h2 className="mb-4 text-xl font-bold text-gray-900">What to Bring</h2>
              <ul className="space-y-2">
                {event.requirements.map((req: string, index: number) => (
                  <li key={index} className="flex items-center gap-2 text-gray-600">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#4a1040]" />
                    {req}
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Join Card */}
          <Card className="sticky top-24">
            <CardContent className="p-6">
              <div className="mb-4 text-center">
                <div className="mx-auto mb-2 flex h-16 w-16 items-center justify-center rounded-full bg-[#4a1040] text-white">
                  <Calendar className="h-8 w-8" />
                </div>
                <p className="text-sm text-gray-600">
                  {event.participants} of {event.maxParticipants} spots available
                </p>
              </div>
              <Button
                className={cn(
                  "w-full transition-all duration-200 hover:scale-105 active:scale-95",
                  isJoined
                    ? "bg-[#ff7043] text-white hover:bg-[#ff8a65]"
                    : "bg-[#4a1040] text-white hover:bg-[#6b1a5a]"
                )}
                onClick={handleJoin}
              >
                {isJoined ? "Leave Event" : "Join Event"}
              </Button>
              <Button
                variant="outline"
                className="mt-3 w-full border-[#4a1040] text-[#4a1040] hover:bg-[#4a1040] hover:text-white"
                onClick={() => console.log("Add to calendar")}
              >
                Add to Calendar
              </Button>
            </CardContent>
          </Card>

          {/* Organizer */}
          <Card>
            <CardContent className="p-6">
              <h3 className="mb-4 text-lg font-bold text-gray-900">Organizer</h3>
              <div className="flex items-start gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#4a1040] text-white">
                  <User className="h-6 w-6" />
                </div>
                <div className="flex-1">
                  <h4 className="font-semibold text-gray-900">{event.organizer.name}</h4>
                  <p className="mt-1 text-sm text-gray-600">{event.organizer.bio}</p>
                  <Button
                    variant="outline"
                    size="sm"
                    className="mt-3 border-[#4a1040] text-[#4a1040] hover:bg-[#4a1040] hover:text-white"
                    onClick={() => console.log("Contact organizer")}
                  >
                    Contact
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Participants */}
          <Card>
            <CardContent className="p-6">
              <h3 className="mb-4 text-lg font-bold text-gray-900">Participants</h3>
              <div className="space-y-3">
                {mockParticipants.map((participant) => (
                  <div
                    key={participant.id}
                    className="flex items-center gap-3 rounded-lg p-2 transition-all duration-200 hover:bg-gray-50"
                  >
                    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#4a1040] text-white text-xs font-bold">
                      {participant.name.split(" ").map(n => n[0]).join("")}
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-semibold text-gray-900">{participant.name}</p>
                      <p className="text-xs text-gray-500">{participant.joinedAt}</p>
                    </div>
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
