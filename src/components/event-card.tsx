"use client";

import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Calendar, MapPin, Users, Info } from "lucide-react";
import { cn } from "@/lib/utils";

export type EventCardProps = {
  id: string;
  time?: string;
  location?: string;
  participants?: number;
  date?: string;
  joined?: number;
  isJoined?: boolean;
  showJoinButton?: boolean;
  onJoin?: (id: string) => void;
  className?: string;
  variant?: "detailed" | "compact";
  title: string;
};

export function EventCard({
  id,
  title,
  time,
  location,
  participants,
  date,
  joined,
  isJoined = false,
  showJoinButton = false,
  onJoin,
  className,
  variant = "detailed",
}: EventCardProps) {
  const router = useRouter();

  const handleCardClick = () => {
    router.push(`/events/${id}`);
    console.log(`Navigating to event ${id}`);
  };

  const handleJoinClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (onJoin) {
      onJoin(id);
    }
    console.log(`Toggled join status for event ${id}`);
  };

  return (
    <Card
      className={cn(
        "animate-fadeIn cursor-pointer transition-all duration-200 ease-in-out hover:scale-[1.02] hover:shadow-lg active:scale-95",
        className,
      )}
      onClick={handleCardClick}
    >
      <CardContent
        className={cn(
          "p-4",
          variant === "detailed" ? "flex items-center justify-between" : "",
        )}
      >
        <div className="flex min-w-0 flex-1 items-center gap-3 lg:gap-4">
          <div
            className={cn(
              "flex items-center justify-center rounded-lg border border-gray-200 bg-gray-50",
              variant === "detailed" ? "h-12 w-12" : "h-10 w-10",
            )}
          >
            <Info
              className={cn(
                "text-gray-600",
                variant === "detailed" ? "h-6 w-6" : "h-5 w-5",
              )}
            />
          </div>
          <div className="min-w-0 flex-1">
            <h3 className="truncate font-semibold text-gray-900">{title}</h3>

            {variant === "detailed" ? (
              <>
                {(time || location) && (
                  <div className="mt-1 flex flex-wrap items-center gap-2 text-sm text-gray-600">
                    {time && (
                      <>
                        <Calendar className="h-4 w-4 shrink-0" />
                        <span>{time}</span>
                      </>
                    )}
                    {time && location && <span className="mx-1 text-gray-400">•</span>}
                    {location && (
                      <>
                        <MapPin className="h-4 w-4 shrink-0" />
                        <span className="truncate">{location}</span>
                      </>
                    )}
                  </div>
                )}
                {participants !== undefined && (
                  <div className="mt-1 flex items-center gap-1 text-sm text-gray-500">
                    <Users className="h-4 w-4" />
                    <span>{participants} participants</span>
                  </div>
                )}
              </>
            ) : (
              <>
                {(date || time) && (
                  <p className="mt-1 text-sm text-gray-600">
                    {date && <span>{date} </span>}
                    {time && <span>{time}</span>}
                  </p>
                )}
                {joined !== undefined && (
                  <p className="mt-1 text-sm text-gray-500">{joined} joined</p>
                )}
              </>
            )}
          </div>
        </div>

        {showJoinButton && (
          <Button
            variant={isJoined ? "secondary" : "default"}
            className={cn(
              "ml-4 shrink-0 transition-all duration-200 hover:scale-105 active:scale-95",
              isJoined
                ? "bg-[#ff7043] text-white shadow-md hover:bg-[#ff8a65]"
                : "bg-[#4a1040] text-white shadow-md hover:bg-[#6b1a5a]",
            )}
            onClick={handleJoinClick}
          >
            {isJoined ? "Joined" : "Join"}
          </Button>
        )}
      </CardContent>
    </Card>
  );
}
