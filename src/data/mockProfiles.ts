export type ViewableProfile = {
  name: string;
  bio: string;
  interests: string[];
  department?: string;
  team?: string;
  level: number;
  xp: number;
  xpToNext: number;
  eventsAttended: number;
  badges: number;
  recentAchievements: Array<{
    id: string;
    title: string;
    description: string;
    date: string;
  }>;
  upcomingEvents: Array<{
    id: string;
    title: string;
    date: string;
  }>;
};

export const mockProfiles: Record<string, ViewableProfile> = {
  "1": {
    name: "Emma Wilson",
    bio: "Love running, yoga, and weekend hikes. Always looking for new fitness buddies and book recommendations. Recently got into watercolor!",
    interests: ["Fitness", "Running", "Yoga", "Reading", "Art"],
    department: "People & Culture",
    team: "Wellness",
    level: 6,
    xp: 3120,
    xpToNext: 880,
    eventsAttended: 18,
    badges: 7,
    recentAchievements: [
      { id: "1", title: "Marathon Finisher", description: "Completed first half-marathon", date: "3 weeks ago" },
      { id: "2", title: "Community Champion", description: "Organized 3 group runs", date: "1 month ago" },
      { id: "3", title: "Wellness Advocate", description: "Joined 15+ wellness events", date: "2 months ago" },
    ],
    upcomingEvents: [
      { id: "1", title: "Morning Yoga", date: "Tomorrow, 9:00 AM" },
      { id: "2", title: "Photography Walk", date: "Sat, 10:00 AM" },
    ],
  },
  "2": {
    name: "Alex Chen",
    bio: "Software engineer by day, chess and cooking enthusiast by night. I host monthly game nights and love trying new recipes with colleagues.",
    interests: ["Chess", "Cooking", "Games", "Tech", "Music"],
    department: "Engineering",
    team: "Platform",
    level: 4,
    xp: 1890,
    xpToNext: 1110,
    eventsAttended: 9,
    badges: 3,
    recentAchievements: [
      { id: "1", title: "Chess Club Regular", description: "Attended 10 chess sessions", date: "2 weeks ago" },
      { id: "2", title: "Recipe Sharer", description: "Brought dish to 5 potlucks", date: "1 month ago" },
      { id: "3", title: "Event Host", description: "Hosted 2 game nights", date: "6 weeks ago" },
    ],
    upcomingEvents: [
      { id: "1", title: "Chess Tournament", date: "Today, 12:30 PM" },
      { id: "2", title: "Cooking Class: Italian", date: "Fri, 6:30 PM" },
    ],
  },
  "3": {
    name: "Sara Hansson",
    bio: "Product lead and outdoor enthusiast. I run the customer discovery team and love connecting people across the company for hackathons and learning sessions.",
    interests: ["Product", "Outdoor", "Hiking", "Learning", "Innovation"],
    department: "Product",
    team: "Discovery",
    level: 7,
    xp: 4100,
    xpToNext: 900,
    eventsAttended: 24,
    badges: 9,
    recentAchievements: [
      { id: "1", title: "Discovery Lead", description: "Led 10+ customer discovery sessions", date: "2 weeks ago" },
      { id: "2", title: "Hackathon Host", description: "Organized company hackathon", date: "1 month ago" },
      { id: "3", title: "Mentor", description: "Mentored 5 colleagues this quarter", date: "6 weeks ago" },
    ],
    upcomingEvents: [
      { id: "1", title: "Hiking Trip", date: "Sat, 8:00 AM" },
      { id: "2", title: "Product Brown Bag", date: "Tue, 12:00 PM" },
    ],
  },
  "4": {
    name: "Erik Svensson",
    bio: "Engineer who loves long-distance running and helping others get into an active routine. Always up for a lunchtime run or training plan chat.",
    interests: ["Running", "Fitness", "Outdoors", "Engineering"],
    department: "Engineering",
    team: "Platform",
    level: 5,
    xp: 2600,
    xpToNext: 900,
    eventsAttended: 14,
    badges: 5,
    recentAchievements: [
      { id: "1", title: "Run Leader", description: "Organized weekly office run club", date: "3 weeks ago" },
      { id: "2", title: "Streak Keeper", description: "Ran 5km every day for a month", date: "1 month ago" },
      { id: "3", title: "Mentor Runner", description: "Helped 3 colleagues train for their first race", date: "2 months ago" },
    ],
    upcomingEvents: [
      { id: "1", title: "Lunchtime 5K", date: "Wed, 12:00 PM" },
      { id: "2", title: "Weekend Trail Run", date: "Sun, 9:00 AM" },
    ],
  },
  "5": {
    name: "Maria Garcia",
    bio: "Designer and photography enthusiast. I run our design system and love documenting team outings and office culture.",
    interests: ["Design", "Photography", "Art", "Travel"],
    department: "Design",
    team: "UX",
    level: 5,
    xp: 2450,
    xpToNext: 550,
    eventsAttended: 12,
    badges: 4,
    recentAchievements: [
      { id: "1", title: "Design System Lead", description: "Shipped new component library", date: "2 weeks ago" },
      { id: "2", title: "Photo Club Founder", description: "Started office photography club", date: "1 month ago" },
      { id: "3", title: "Workshop Host", description: "Ran 3 design critique sessions", date: "6 weeks ago" },
    ],
    upcomingEvents: [
      { id: "1", title: "Photo Walk", date: "Fri, 4:00 PM" },
      { id: "2", title: "Design Review", date: "Mon, 10:00 AM" },
    ],
  },
  "6": {
    name: "James Okonkwo",
    bio: "Backend engineer and board game collector. Always happy to explain distributed systems or break out a new game at lunch.",
    interests: ["Tech", "Games", "Board Games", "Reading"],
    department: "Engineering",
    team: "Backend",
    level: 6,
    xp: 3200,
    xpToNext: 800,
    eventsAttended: 16,
    badges: 6,
    recentAchievements: [
      { id: "1", title: "Game Night Regular", description: "Hosted 8 board game sessions", date: "3 weeks ago" },
      { id: "2", title: "Tech Talk Speaker", description: "Presented on event-driven systems", date: "1 month ago" },
      { id: "3", title: "Mentor", description: "Onboarded 2 new engineers", date: "2 months ago" },
    ],
    upcomingEvents: [
      { id: "1", title: "Board Game Lunch", date: "Thu, 12:30 PM" },
      { id: "2", title: "Tech Brown Bag", date: "Tue, 1:00 PM" },
    ],
  },
  "7": {
    name: "Yuki Tanaka",
    bio: "Product manager who loves data and running. I organize our product metrics reviews and morning run club.",
    interests: ["Product", "Running", "Data", "Fitness"],
    department: "Product",
    team: "Growth",
    level: 5,
    xp: 2700,
    xpToNext: 300,
    eventsAttended: 14,
    badges: 5,
    recentAchievements: [
      { id: "1", title: "Run Club Lead", description: "Led 20+ morning runs", date: "3 weeks ago" },
      { id: "2", title: "Metrics Champion", description: "Drove adoption of new dashboards", date: "1 month ago" },
      { id: "3", title: "Cross-team Collab", description: "Shipped feature with Engineering", date: "6 weeks ago" },
    ],
    upcomingEvents: [
      { id: "1", title: "Morning 5K", date: "Tomorrow, 7:00 AM" },
      { id: "2", title: "Product Sync", date: "Wed, 9:00 AM" },
    ],
  },
  "8": {
    name: "Liam O'Brien",
    bio: "Sales lead and cycling nut. I close deals by day and lead weekend bike rides. Always recruiting for the cycling club.",
    interests: ["Cycling", "Fitness", "Outdoors", "Music"],
    department: "Sales",
    team: "Enterprise",
    level: 7,
    xp: 4300,
    xpToNext: 700,
    eventsAttended: 22,
    badges: 8,
    recentAchievements: [
      { id: "1", title: "Cycling Club Founder", description: "50+ members in office club", date: "2 weeks ago" },
      { id: "2", title: "Top Closer", description: "Hit Q3 target 120%", date: "1 month ago" },
      { id: "3", title: "Event Sponsor", description: "Organized charity ride", date: "2 months ago" },
    ],
    upcomingEvents: [
      { id: "1", title: "Lunch Ride", date: "Fri, 12:00 PM" },
      { id: "2", title: "Weekend Gran Fondo", date: "Sun, 8:00 AM" },
    ],
  },
  "9": {
    name: "Priya Sharma",
    bio: "Data analyst and yoga instructor. I help teams make sense of numbers and run weekly lunch yoga in the atrium.",
    interests: ["Yoga", "Data", "Wellness", "Reading"],
    department: "Finance",
    team: "Analytics",
    level: 4,
    xp: 1950,
    xpToNext: 1050,
    eventsAttended: 11,
    badges: 4,
    recentAchievements: [
      { id: "1", title: "Yoga Instructor", description: "20+ lunch yoga sessions", date: "3 weeks ago" },
      { id: "2", title: "Report Hero", description: "Automated 5 monthly reports", date: "1 month ago" },
      { id: "3", title: "Wellness Advocate", description: "Promoted mental health week", date: "6 weeks ago" },
    ],
    upcomingEvents: [
      { id: "1", title: "Lunch Yoga", date: "Wed, 12:15 PM" },
      { id: "2", title: "Analytics Office Hours", date: "Thu, 2:00 PM" },
    ],
  },
  "10": {
    name: "Marcus Johnson",
    bio: "Marketing manager and home chef. I run our employer brand campaigns and love cooking for team potlucks.",
    interests: ["Cooking", "Marketing", "Writing", "Food"],
    department: "Marketing",
    team: "Brand",
    level: 5,
    xp: 2550,
    xpToNext: 450,
    eventsAttended: 13,
    badges: 5,
    recentAchievements: [
      { id: "1", title: "Potluck King", description: "Brought dish to 10 events", date: "2 weeks ago" },
      { id: "2", title: "Campaign Lead", description: "Launched careers site refresh", date: "1 month ago" },
      { id: "3", title: "Content Creator", description: "Wrote 5 blog posts", date: "6 weeks ago" },
    ],
    upcomingEvents: [
      { id: "1", title: "International Potluck", date: "Fri, 12:00 PM" },
      { id: "2", title: "Brand Workshop", date: "Mon, 3:00 PM" },
    ],
  },
  "11": {
    name: "Nina Kowalski",
    bio: "Frontend engineer and amateur musician. I build our design system components and play guitar in the office band.",
    interests: ["Tech", "Music", "Guitar", "Art"],
    department: "Engineering",
    team: "Frontend",
    level: 4,
    xp: 2100,
    xpToNext: 900,
    eventsAttended: 10,
    badges: 3,
    recentAchievements: [
      { id: "1", title: "Band Practice", description: "Played at 3 office events", date: "3 weeks ago" },
      { id: "2", title: "Component Library", description: "Shipped 12 new components", date: "1 month ago" },
      { id: "3", title: "Code Review Champion", description: "100+ reviews this quarter", date: "2 months ago" },
    ],
    upcomingEvents: [
      { id: "1", title: "Band Practice", date: "Fri, 6:00 PM" },
      { id: "2", title: "Frontend Sync", date: "Tue, 11:00 AM" },
    ],
  },
  "12": {
    name: "David Kim",
    bio: "Operations lead and hiking enthusiast. I keep our offices running and organize monthly trail hikes for the team.",
    interests: ["Hiking", "Outdoors", "Travel", "Fitness"],
    department: "Operations",
    team: "Workplace",
    level: 6,
    xp: 3050,
    xpToNext: 950,
    eventsAttended: 19,
    badges: 7,
    recentAchievements: [
      { id: "1", title: "Hike Organizer", description: "Led 6 weekend hikes", date: "2 weeks ago" },
      { id: "2", title: "Office Guru", description: "Rolled out new desk booking", date: "1 month ago" },
      { id: "3", title: "Sustainability Lead", description: "Green office initiative", date: "2 months ago" },
    ],
    upcomingEvents: [
      { id: "1", title: "Trail Hike", date: "Sat, 9:00 AM" },
      { id: "2", title: "Office Tour", date: "Wed, 10:00 AM" },
    ],
  },
  "13": {
    name: "Sofia Rodriguez",
    bio: "HR business partner and dance lover. I support Engineering and run our weekly salsa class in the cafeteria.",
    interests: ["Dance", "Wellness", "People", "Music"],
    department: "People & Culture",
    team: "HRBP",
    level: 5,
    xp: 2600,
    xpToNext: 400,
    eventsAttended: 15,
    badges: 5,
    recentAchievements: [
      { id: "1", title: "Salsa Instructor", description: "Taught 15 salsa sessions", date: "3 weeks ago" },
      { id: "2", title: "Engagement Champion", description: "Pulse score +10% in Eng", date: "1 month ago" },
      { id: "3", title: "Culture Ambassador", description: "Onboarded 20 new hires", date: "2 months ago" },
    ],
    upcomingEvents: [
      { id: "1", title: "Salsa Class", date: "Thu, 5:30 PM" },
      { id: "2", title: "New Hire Lunch", date: "Mon, 12:00 PM" },
    ],
  },
  "14": {
    name: "Oliver Berg",
    bio: "Security engineer and climber. I protect our systems and run the office bouldering group after work.",
    interests: ["Tech", "Climbing", "Outdoors", "Games"],
    department: "Engineering",
    team: "Security",
    level: 6,
    xp: 3350,
    xpToNext: 650,
    eventsAttended: 17,
    badges: 6,
    recentAchievements: [
      { id: "1", title: "Climbing Club", description: "Weekly bouldering sessions", date: "2 weeks ago" },
      { id: "2", title: "Security Champion", description: "Led phishing awareness", date: "1 month ago" },
      { id: "3", title: "Bug Bounty", description: "Found critical vuln in prod", date: "6 weeks ago" },
    ],
    upcomingEvents: [
      { id: "1", title: "Bouldering", date: "Tue, 6:00 PM" },
      { id: "2", title: "Security Review", date: "Fri, 9:00 AM" },
    ],
  },
  "15": {
    name: "Aisha Patel",
    bio: "Customer success lead who loves books and running. I host our book club and 5K training group.",
    interests: ["Reading", "Running", "Customer Success", "Writing"],
    department: "Product",
    team: "Customer Success",
    level: 5,
    xp: 2500,
    xpToNext: 500,
    eventsAttended: 14,
    badges: 5,
    recentAchievements: [
      { id: "1", title: "Book Club Host", description: "12 book club meetings", date: "3 weeks ago" },
      { id: "2", title: "CSAT Leader", description: "NPS +15 in region", date: "1 month ago" },
      { id: "3", title: "5K Training", description: "Coached 8 colleagues", date: "2 months ago" },
    ],
    upcomingEvents: [
      { id: "1", title: "Book Club", date: "Wed, 5:00 PM" },
      { id: "2", title: "5K Practice", date: "Sat, 8:00 AM" },
    ],
  },
  "16": {
    name: "Thomas Mueller",
    bio: "QA engineer and chess player. I ensure quality in our releases and run the lunchtime chess ladder.",
    interests: ["Chess", "Tech", "Games", "Reading"],
    department: "Engineering",
    team: "QA",
    level: 4,
    xp: 1850,
    xpToNext: 1150,
    eventsAttended: 9,
    badges: 3,
    recentAchievements: [
      { id: "1", title: "Chess Ladder Lead", description: "Organized 20+ games", date: "2 weeks ago" },
      { id: "2", title: "Bug Hunter", description: "Caught 50+ bugs pre-release", date: "1 month ago" },
      { id: "3", title: "Test Automation", description: "Added 100 new E2E tests", date: "6 weeks ago" },
    ],
    upcomingEvents: [
      { id: "1", title: "Chess at Lunch", date: "Today, 12:30 PM" },
      { id: "2", title: "QA Sync", date: "Thu, 10:00 AM" },
    ],
  },
  "17": {
    name: "Zara Williams",
    bio: "Content designer and illustrator. I write UX copy and run the office sketch club and zine.",
    interests: ["Writing", "Art", "Design", "Reading"],
    department: "Design",
    team: "Content",
    level: 4,
    xp: 2050,
    xpToNext: 950,
    eventsAttended: 11,
    badges: 4,
    recentAchievements: [
      { id: "1", title: "Sketch Club", description: "Weekly drawing sessions", date: "3 weeks ago" },
      { id: "2", title: "Voice & Tone", description: "Updated style guide", date: "1 month ago" },
      { id: "3", title: "Zine Editor", description: "Published 2 office zines", date: "2 months ago" },
    ],
    upcomingEvents: [
      { id: "1", title: "Sketch Club", date: "Fri, 4:00 PM" },
      { id: "2", title: "Content Review", date: "Mon, 2:00 PM" },
    ],
  },
  "18": {
    name: "Ravi Gupta",
    bio: "DevOps engineer and home brewer. I keep our pipelines green and share brews at our monthly tasting nights.",
    interests: ["Tech", "Cooking", "Music", "Games"],
    department: "Engineering",
    team: "Infrastructure",
    level: 6,
    xp: 3400,
    xpToNext: 600,
    eventsAttended: 18,
    badges: 7,
    recentAchievements: [
      { id: "1", title: "Brew Club", description: "Hosted 4 tasting nights", date: "2 weeks ago" },
      { id: "2", title: "CI/CD Lead", description: "Cut deploy time by 40%", date: "1 month ago" },
      { id: "3", title: "On-call Hero", description: "Zero P0s this quarter", date: "2 months ago" },
    ],
    upcomingEvents: [
      { id: "1", title: "Brew Tasting", date: "Fri, 5:00 PM" },
      { id: "2", title: "Infra Review", date: "Tue, 9:00 AM" },
    ],
  },
  "19": {
    name: "Emma Lindqvist",
    bio: "Product designer and outdoor enthusiast. I own our discovery workflows and love ski trips and trail runs.",
    interests: ["Design", "Outdoor", "Hiking", "Innovation"],
    department: "Product",
    team: "Discovery",
    level: 5,
    xp: 2650,
    xpToNext: 350,
    eventsAttended: 13,
    badges: 5,
    recentAchievements: [
      { id: "1", title: "Ski Trip Organizer", description: "Annual team ski weekend", date: "3 weeks ago" },
      { id: "2", title: "Discovery Workshops", description: "Ran 6 user interviews", date: "1 month ago" },
      { id: "3", title: "Design Sprint", description: "Led 2 design sprints", date: "6 weeks ago" },
    ],
    upcomingEvents: [
      { id: "1", title: "Trail Run", date: "Sun, 9:00 AM" },
      { id: "2", title: "Design Critique", date: "Wed, 11:00 AM" },
    ],
  },
  "20": {
    name: "Chris Foster",
    bio: "Sales development rep and gym enthusiast. I book meetings and lead our lunchtime strength sessions in the gym.",
    interests: ["Fitness", "Sales", "Running", "Cooking"],
    department: "Sales",
    team: "SDR",
    level: 3,
    xp: 1200,
    xpToNext: 800,
    eventsAttended: 7,
    badges: 2,
    recentAchievements: [
      { id: "1", title: "Gym Crew", description: "Led 15 lunch workouts", date: "2 weeks ago" },
      { id: "2", title: "Top SDR", description: "Hit 150% of quota", date: "1 month ago" },
      { id: "3", title: "Recipe Swap", description: "Shared meal prep tips", date: "6 weeks ago" },
    ],
    upcomingEvents: [
      { id: "1", title: "Lunch Workout", date: "Mon, 12:00 PM" },
      { id: "2", title: "SDR Standup", date: "Daily, 9:00 AM" },
    ],
  },
  "21": {
    name: "Fatima Al-Hassan",
    bio: "Finance analyst and yoga practitioner. I run our forecasting models and teach restorative yoga on Fridays.",
    interests: ["Yoga", "Finance", "Wellness", "Reading"],
    department: "Finance",
    team: "FP&A",
    level: 4,
    xp: 1980,
    xpToNext: 1020,
    eventsAttended: 10,
    badges: 4,
    recentAchievements: [
      { id: "1", title: "Yoga Friday", description: "12 restorative sessions", date: "3 weeks ago" },
      { id: "2", title: "Forecast Accuracy", description: "Best in team this quarter", date: "1 month ago" },
      { id: "3", title: "Process Improvement", description: "Streamlined close process", date: "2 months ago" },
    ],
    upcomingEvents: [
      { id: "1", title: "Restorative Yoga", date: "Fri, 4:30 PM" },
      { id: "2", title: "Budget Review", date: "Thu, 10:00 AM" },
    ],
  },
  "22": {
    name: "Jake Morrison",
    bio: "Support engineer and gaming enthusiast. I fix customer issues and run our esports and board game events.",
    interests: ["Games", "Tech", "Music", "Cooking"],
    department: "Engineering",
    team: "Support",
    level: 4,
    xp: 1720,
    xpToNext: 1280,
    eventsAttended: 8,
    badges: 3,
    recentAchievements: [
      { id: "1", title: "Game Night", description: "Hosted 6 game nights", date: "2 weeks ago" },
      { id: "2", title: "CS Hero", description: "Top resolution time", date: "1 month ago" },
      { id: "3", title: "Doc Writer", description: "Updated 20 help articles", date: "6 weeks ago" },
    ],
    upcomingEvents: [
      { id: "1", title: "Board Game Night", date: "Thu, 6:00 PM" },
      { id: "2", title: "Support Sync", date: "Tue, 2:00 PM" },
    ],
  },
  "23": {
    name: "Leah Cohen",
    bio: "Recruiter and running enthusiast. I hire for Engineering and organize our Couch to 5K program.",
    interests: ["Running", "People", "Fitness", "Wellness"],
    department: "People & Culture",
    team: "Talent",
    level: 5,
    xp: 2400,
    xpToNext: 600,
    eventsAttended: 14,
    badges: 5,
    recentAchievements: [
      { id: "1", title: "Couch to 5K", description: "20 people completed program", date: "3 weeks ago" },
      { id: "2", title: "Hire Velocity", description: "Cut time-to-fill by 20%", date: "1 month ago" },
      { id: "3", title: "Diversity Champion", description: "Increased diverse hires", date: "2 months ago" },
    ],
    upcomingEvents: [
      { id: "1", title: "C25K Run", date: "Wed, 7:00 AM" },
      { id: "2", title: "Interview Training", date: "Fri, 11:00 AM" },
    ],
  },
  "24": {
    name: "Andre Silva",
    bio: "Marketing analyst and soccer player. I run our growth experiments and captain the office soccer team.",
    interests: ["Fitness", "Marketing", "Games", "Outdoors"],
    department: "Marketing",
    team: "Growth",
    level: 4,
    xp: 2150,
    xpToNext: 850,
    eventsAttended: 12,
    badges: 4,
    recentAchievements: [
      { id: "1", title: "Soccer Captain", description: "Led 10 matches", date: "2 weeks ago" },
      { id: "2", title: "Experiment Lead", description: "Shipped 8 A/B tests", date: "1 month ago" },
      { id: "3", title: "Team Builder", description: "Recruited for soccer league", date: "6 weeks ago" },
    ],
    upcomingEvents: [
      { id: "1", title: "Soccer Match", date: "Tue, 5:30 PM" },
      { id: "2", title: "Growth Review", date: "Mon, 1:00 PM" },
    ],
  },
};

export function getMockProfile(id: string): ViewableProfile | null {
  return mockProfiles[id] ?? null;
}

export type SearchableColleague = { id: string; profile: ViewableProfile };

export function getAllSearchableColleagues(): SearchableColleague[] {
  return Object.entries(mockProfiles).map(([id, profile]) => ({ id, profile }));
}

export function searchColleagues(
  query: string,
  filters?: { interest?: string; department?: string }
): SearchableColleague[] {
  const q = query.trim().toLowerCase();
  let list = getAllSearchableColleagues();

  if (q) {
    list = list.filter(({ profile }) => {
      const nameMatch = profile.name.toLowerCase().includes(q);
      const interestMatch = profile.interests.some((i) => i.toLowerCase().includes(q));
      const deptMatch = (profile.department ?? "").toLowerCase().includes(q);
      const teamMatch = (profile.team ?? "").toLowerCase().includes(q);
      return nameMatch || interestMatch || deptMatch || teamMatch;
    });
  }

  if (filters?.interest) {
    const tag = filters.interest.toLowerCase();
    list = list.filter(({ profile }) =>
      profile.interests.some((i) => i.toLowerCase() === tag)
    );
  }

  if (filters?.department) {
    const dept = filters.department.toLowerCase();
    list = list.filter(
      ({ profile }) => (profile.department ?? "").toLowerCase() === dept
    );
  }

  return list;
}
