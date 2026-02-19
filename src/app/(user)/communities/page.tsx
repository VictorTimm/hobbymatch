"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Users, UserPlus, MessageSquare, TrendingUp, Search } from "lucide-react";
import { cn } from "@/lib/utils";

type Community = {
  id: string;
  name: string;
  description: string;
  category: string;
  members: number;
  recentActivity: string;
  isJoined: boolean;
  image?: string;
};

const mockCommunities: Community[] = [
  {
    id: "1",
    name: "Fitness Enthusiasts",
    description: "A community for people who love staying active. Share workout tips, organize group exercises, and motivate each other to reach your fitness goals.",
    category: "Fitness",
    members: 245,
    recentActivity: "12 new posts today",
    isJoined: true,
  },
  {
    id: "2",
    name: "Photography Club",
    description: "Connect with fellow photographers, share your work, get feedback, and participate in photo walks and challenges.",
    category: "Photography",
    members: 189,
    recentActivity: "8 new posts today",
    isJoined: false,
  },
  {
    id: "3",
    name: "Book Lovers Circle",
    description: "Join our book club for monthly discussions, reading challenges, and recommendations. All genres welcome!",
    category: "Reading",
    members: 156,
    recentActivity: "5 new posts today",
    isJoined: true,
  },
  {
    id: "4",
    name: "Chess Masters",
    description: "For chess players of all levels. Practice games, tournaments, strategy discussions, and friendly matches.",
    category: "Games",
    members: 98,
    recentActivity: "3 new posts today",
    isJoined: false,
  },
  {
    id: "5",
    name: "Art & Creativity Hub",
    description: "A space for artists, designers, and creative minds to share inspiration, collaborate on projects, and showcase their work.",
    category: "Arts",
    members: 312,
    recentActivity: "15 new posts today",
    isJoined: false,
  },
  {
    id: "6",
    name: "Music Makers",
    description: "Musicians, singers, and music lovers unite! Share your compositions, find band members, and organize jam sessions.",
    category: "Music",
    members: 178,
    recentActivity: "9 new posts today",
    isJoined: true,
  },
  {
    id: "7",
    name: "Cooking Adventures",
    description: "Explore new recipes, share cooking tips, organize potlucks, and discover cuisines from around the world.",
    category: "Cooking",
    members: 201,
    recentActivity: "11 new posts today",
    isJoined: false,
  },
  {
    id: "8",
    name: "Cycling Squad",
    description: "Join fellow cyclists for group rides, route sharing, gear discussions, and cycling events throughout the year.",
    category: "Sports",
    members: 134,
    recentActivity: "6 new posts today",
    isJoined: false,
  },
];

export default function CommunitiesPage() {
  const router = useRouter();
  const [communities, setCommunities] = useState<Community[]>(mockCommunities);
  const [searchQuery, setSearchQuery] = useState("");

  const handleJoin = (id: string) => {
    setCommunities(communities.map(community =>
      community.id === id ? { ...community, isJoined: !community.isJoined } : community
    ));
    console.log(`Toggled join for community ${id}`);
  };

  const filteredCommunities = communities.filter(community =>
    community.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    community.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const joinedCount = communities.filter(c => c.isJoined).length;

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Header Section */}
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-900">Communities</h1>
        <p className="mt-2 text-gray-600">
          Join communities that match your interests and connect with like-minded colleagues
        </p>
      </div>

      {/* Stats Bar */}
      <div className="grid gap-4 md:grid-cols-3">
        <Card className="transition-all duration-200 hover:shadow-lg">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Total Communities</p>
                <p className="mt-1 text-2xl font-bold text-[#4a1040]">{communities.length}</p>
              </div>
              <Users className="h-8 w-8 text-[#4a1040]" />
            </div>
          </CardContent>
        </Card>
        <Card className="transition-all duration-200 hover:shadow-lg">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">You&apos;ve Joined</p>
                <p className="mt-1 text-2xl font-bold text-[#ff7043]">{joinedCount}</p>
              </div>
              <UserPlus className="h-8 w-8 text-[#ff7043]" />
            </div>
          </CardContent>
        </Card>
        <Card className="transition-all duration-200 hover:shadow-lg">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Total Members</p>
                <p className="mt-1 text-2xl font-bold text-[#4a1040]">
                  {communities.reduce((sum, c) => sum + c.members, 0)}
                </p>
              </div>
              <TrendingUp className="h-8 w-8 text-[#4a1040]" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Search Bar */}
      <div className="relative max-w-md">
        <Search className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400" />
        <input
          type="text"
          placeholder="Search communities..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full rounded-lg border border-gray-300 bg-white py-2 pl-10 pr-4 text-sm focus:border-[#4a1040] focus:outline-none focus:ring-2 focus:ring-[#4a1040]/20"
        />
      </div>

      {/* Communities Grid */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filteredCommunities.map((community, index) => (
          <div
            key={community.id}
            className="animate-fadeIn"
            style={{ animationDelay: `${index * 0.1}s` }}
          >
            <Card className="h-full cursor-pointer transition-all duration-200 hover:shadow-lg hover:scale-[1.02] active:scale-95">
              <CardContent className="p-6">
                <div className="mb-4 flex items-start justify-between">
                  <div className="flex-1">
                    <div className="mb-2 flex h-12 w-12 items-center justify-center rounded-lg bg-[#4a1040] text-white">
                      <Users className="h-6 w-6" />
                    </div>
                    <h3 className="text-lg font-bold text-gray-900">{community.name}</h3>
                    <p className="mt-1 text-sm text-gray-500">{community.category}</p>
                  </div>
                  {community.isJoined && (
                    <span className="rounded-full bg-[#ff7043] px-2 py-1 text-xs font-medium text-white">
                      Joined
                    </span>
                  )}
                </div>

                <p className="mb-4 line-clamp-3 text-sm text-gray-600">{community.description}</p>

                <div className="mb-4 space-y-2">
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <Users className="h-4 w-4 text-[#4a1040]" />
                    <span>{community.members.toLocaleString()} members</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-500">
                    <MessageSquare className="h-4 w-4" />
                    <span>{community.recentActivity}</span>
                  </div>
                </div>

                <div className="flex gap-2">
                  <Button
                    variant={community.isJoined ? "secondary" : "default"}
                    className={cn(
                      "flex-1 transition-all duration-200 hover:scale-105 active:scale-95",
                      community.isJoined
                        ? "bg-[#ff7043] text-white hover:bg-[#ff8a65]"
                        : "bg-[#4a1040] text-white hover:bg-[#6b1a5a]"
                    )}
                    onClick={(e) => {
                      e.stopPropagation();
                      handleJoin(community.id);
                    }}
                  >
                    {community.isJoined ? "Leave" : "Join Community"}
                  </Button>
                  <Button
                    variant="outline"
                    className="border-[#4a1040] text-[#4a1040] hover:bg-[#4a1040] hover:text-white transition-all duration-200"
                    onClick={() => router.push(`/communities/${community.id}`)}
                  >
                    View
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        ))}
      </div>

      {filteredCommunities.length === 0 && (
        <Card className="animate-fadeIn">
          <CardContent className="p-12 text-center">
            <p className="text-lg text-gray-600">No communities found</p>
            <p className="mt-2 text-sm text-gray-500">
              Try adjusting your search
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
