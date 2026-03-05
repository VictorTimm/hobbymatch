import type {
  FilteredAnalytics,
  InitiativeType,
  TimePeriod,
  TrendPoint,
} from "@/components/manager/types";

export type ManagerInitiative = {
  id: string;
  name: string;
  owner: string;
  notes: string[];
  baseParticipants: number;
  baseBudgetAllocated: number;
  baseBudgetSpent: number;
  baseSatisfaction: number;
  participantTrendLabels: string[];
};

export const analyticsData: Record<
  InitiativeType,
  Record<TimePeriod, FilteredAnalytics>
> = {
  all: {
    weekly: {
      participation: [
        { label: "Wellness", participants: 38 },
        { label: "Learning", participants: 29 },
        { label: "Community", participants: 34 },
        { label: "Innovation", participants: 22 },
      ],
      satisfactionTrend: [
        { label: "W1", value: 78 },
        { label: "W2", value: 81 },
        { label: "W3", value: 79 },
        { label: "W4", value: 83 },
      ],
      budgetAllocation: [
        { label: "HR Programs", value: 25000 },
        { label: "Employee Initiatives", value: 18000 },
        { label: "Rewards", value: 9000 },
        { label: "Ops", value: 7000 },
      ],
      activitiesCreated: 46,
    },
    monthly: {
      participation: [
        { label: "Wellness", participants: 41 },
        { label: "Learning", participants: 35 },
        { label: "Community", participants: 39 },
        { label: "Innovation", participants: 28 },
      ],
      satisfactionTrend: [
        { label: "Jan", value: 76 },
        { label: "Feb", value: 79 },
        { label: "Mar", value: 82 },
        { label: "Apr", value: 84 },
      ],
      budgetAllocation: [
        { label: "HR Programs", value: 93000 },
        { label: "Employee Initiatives", value: 71000 },
        { label: "Rewards", value: 32000 },
        { label: "Ops", value: 24000 },
      ],
      activitiesCreated: 182,
    },
    quarterly: {
      participation: [
        { label: "Wellness", participants: 44 },
        { label: "Learning", participants: 38 },
        { label: "Community", participants: 42 },
        { label: "Innovation", participants: 31 },
      ],
      satisfactionTrend: [
        { label: "Q1", value: 77 },
        { label: "Q2", value: 80 },
        { label: "Q3", value: 83 },
        { label: "Q4", value: 86 },
      ],
      budgetAllocation: [
        { label: "HR Programs", value: 275000 },
        { label: "Employee Initiatives", value: 214000 },
        { label: "Rewards", value: 98000 },
        { label: "Ops", value: 76000 },
      ],
      activitiesCreated: 538,
    },
  },
  "hr-driven": {
    weekly: {
      participation: [
        { label: "Wellness", participants: 26 },
        { label: "Learning", participants: 22 },
        { label: "Community", participants: 18 },
        { label: "Innovation", participants: 10 },
      ],
      satisfactionTrend: [
        { label: "W1", value: 80 },
        { label: "W2", value: 82 },
        { label: "W3", value: 81 },
        { label: "W4", value: 84 },
      ],
      budgetAllocation: [
        { label: "HR Programs", value: 21000 },
        { label: "Employee Initiatives", value: 5000 },
        { label: "Rewards", value: 7000 },
        { label: "Ops", value: 6000 },
      ],
      activitiesCreated: 27,
    },
    monthly: {
      participation: [
        { label: "Wellness", participants: 30 },
        { label: "Learning", participants: 25 },
        { label: "Community", participants: 22 },
        { label: "Innovation", participants: 14 },
      ],
      satisfactionTrend: [
        { label: "Jan", value: 79 },
        { label: "Feb", value: 81 },
        { label: "Mar", value: 83 },
        { label: "Apr", value: 85 },
      ],
      budgetAllocation: [
        { label: "HR Programs", value: 76000 },
        { label: "Employee Initiatives", value: 21000 },
        { label: "Rewards", value: 26000 },
        { label: "Ops", value: 18000 },
      ],
      activitiesCreated: 104,
    },
    quarterly: {
      participation: [
        { label: "Wellness", participants: 33 },
        { label: "Learning", participants: 28 },
        { label: "Community", participants: 24 },
        { label: "Innovation", participants: 17 },
      ],
      satisfactionTrend: [
        { label: "Q1", value: 80 },
        { label: "Q2", value: 82 },
        { label: "Q3", value: 84 },
        { label: "Q4", value: 87 },
      ],
      budgetAllocation: [
        { label: "HR Programs", value: 236000 },
        { label: "Employee Initiatives", value: 67000 },
        { label: "Rewards", value: 82000 },
        { label: "Ops", value: 64000 },
      ],
      activitiesCreated: 301,
    },
  },
  "employee-initiated": {
    weekly: {
      participation: [
        { label: "Wellness", participants: 12 },
        { label: "Learning", participants: 7 },
        { label: "Community", participants: 16 },
        { label: "Innovation", participants: 12 },
      ],
      satisfactionTrend: [
        { label: "W1", value: 74 },
        { label: "W2", value: 79 },
        { label: "W3", value: 77 },
        { label: "W4", value: 82 },
      ],
      budgetAllocation: [
        { label: "HR Programs", value: 4000 },
        { label: "Employee Initiatives", value: 13000 },
        { label: "Rewards", value: 2000 },
        { label: "Ops", value: 1000 },
      ],
      activitiesCreated: 19,
    },
    monthly: {
      participation: [
        { label: "Wellness", participants: 11 },
        { label: "Learning", participants: 10 },
        { label: "Community", participants: 17 },
        { label: "Innovation", participants: 14 },
      ],
      satisfactionTrend: [
        { label: "Jan", value: 72 },
        { label: "Feb", value: 76 },
        { label: "Mar", value: 80 },
        { label: "Apr", value: 83 },
      ],
      budgetAllocation: [
        { label: "HR Programs", value: 17000 },
        { label: "Employee Initiatives", value: 50000 },
        { label: "Rewards", value: 6000 },
        { label: "Ops", value: 6000 },
      ],
      activitiesCreated: 78,
    },
    quarterly: {
      participation: [
        { label: "Wellness", participants: 11 },
        { label: "Learning", participants: 10 },
        { label: "Community", participants: 18 },
        { label: "Innovation", participants: 14 },
      ],
      satisfactionTrend: [
        { label: "Q1", value: 73 },
        { label: "Q2", value: 77 },
        { label: "Q3", value: 81 },
        { label: "Q4", value: 84 },
      ],
      budgetAllocation: [
        { label: "HR Programs", value: 39000 },
        { label: "Employee Initiatives", value: 147000 },
        { label: "Rewards", value: 16000 },
        { label: "Ops", value: 12000 },
      ],
      activitiesCreated: 237,
    },
  },
};

export const managerInitiatives: ManagerInitiative[] = [
  {
    id: "wellness-week",
    name: "Wellness Week",
    owner: "HR Program Team",
    notes: [
      "Participation lift correlated with team-led signups.",
      "Mid-week drop was recovered after manager prompts.",
    ],
    baseParticipants: 180,
    baseBudgetAllocated: 42000,
    baseBudgetSpent: 36600,
    baseSatisfaction: 82,
    participantTrendLabels: ["P1", "P2", "P3", "P4"],
  },
  {
    id: "hack-labs",
    name: "Hack Labs",
    owner: "Innovation Office",
    notes: [
      "Cross-functional teams reported high engagement quality.",
      "Budget largely consumed by facilitator and software licenses.",
    ],
    baseParticipants: 132,
    baseBudgetAllocated: 58000,
    baseBudgetSpent: 47900,
    baseSatisfaction: 79,
    participantTrendLabels: ["P1", "P2", "P3", "P4"],
  },
  {
    id: "community-clubs",
    name: "Community Clubs",
    owner: "Employee Council",
    notes: [
      "Strong growth in employee-initiated club launches.",
      "Recommend extending quarterly budget by 8-10%.",
    ],
    baseParticipants: 156,
    baseBudgetAllocated: 36000,
    baseBudgetSpent: 31200,
    baseSatisfaction: 84,
    participantTrendLabels: ["P1", "P2", "P3", "P4"],
  },
];

const periodMultiplier: Record<TimePeriod, number> = {
  weekly: 0.34,
  monthly: 1,
  quarterly: 2.8,
};

const typeParticipantFactor: Record<InitiativeType, number> = {
  all: 1,
  "hr-driven": 0.74,
  "employee-initiated": 0.61,
};

const typeBudgetFactor: Record<InitiativeType, number> = {
  all: 1,
  "hr-driven": 0.78,
  "employee-initiated": 0.59,
};

const typeSatisfactionOffset: Record<InitiativeType, number> = {
  all: 0,
  "hr-driven": 2,
  "employee-initiated": -1,
};

export function getInitiativeDrilldownData(
  initiativeId: string,
  timePeriod: TimePeriod,
  initiativeType: InitiativeType,
) {
  const initiative = managerInitiatives.find((item) => item.id === initiativeId);
  if (!initiative) {
    return null;
  }

  const participants = Math.round(
    initiative.baseParticipants *
      periodMultiplier[timePeriod] *
      typeParticipantFactor[initiativeType],
  );
  const budgetAllocated = Math.round(
    initiative.baseBudgetAllocated *
      periodMultiplier[timePeriod] *
      typeBudgetFactor[initiativeType],
  );
  const budgetSpent = Math.round(
    initiative.baseBudgetSpent *
      periodMultiplier[timePeriod] *
      typeBudgetFactor[initiativeType],
  );
  const satisfactionScore = Math.max(
    0,
    Math.min(100, initiative.baseSatisfaction + typeSatisfactionOffset[initiativeType]),
  );

  const trend: TrendPoint[] = initiative.participantTrendLabels.map((label, index) => {
    const factor = 0.82 + index * 0.11;
    return {
      label,
      value: Math.round(participants * factor),
    };
  });

  return {
    initiative,
    participants,
    participantTrend: trend,
    budgetAllocated,
    budgetSpent,
    satisfactionScore,
  };
}

export type InitiativeGroup = "hr" | "company-challenge" | "employee";

export type EmployeeInitiativeAnalytics = {
  id: string;
  source: "event" | "community";
  title: string;
  participants: number;
  engagementRate: number;
  trendDelta: number;
  budgetAllocated: number;
  budgetSpent: number;
  drilldownId: string;
};

type EmployeeSourceItem = {
  id: string;
  source: "event" | "community";
  title: string;
  baseParticipants: number;
};

const employeeSourceInitiatives: EmployeeSourceItem[] = [
  { id: "event-1", source: "event", title: "Morning Yoga Session", baseParticipants: 5 },
  { id: "event-2", source: "event", title: "Chess Tournament", baseParticipants: 8 },
  { id: "event-3", source: "event", title: "Cycling Club Ride", baseParticipants: 12 },
  { id: "event-4", source: "event", title: "Art Workshop: Watercolor Basics", baseParticipants: 6 },
  { id: "event-5", source: "event", title: "Band Practice Session", baseParticipants: 4 },
  { id: "event-6", source: "event", title: "Photography Walk", baseParticipants: 9 },
  { id: "event-7", source: "event", title: "Book Club Discussion", baseParticipants: 11 },
  { id: "event-8", source: "event", title: "Cooking Class: Italian Cuisine", baseParticipants: 7 },
  { id: "community-1", source: "community", title: "Fitness Enthusiasts", baseParticipants: 245 },
  { id: "community-2", source: "community", title: "Photography Club", baseParticipants: 189 },
  { id: "community-3", source: "community", title: "Book Lovers Circle", baseParticipants: 156 },
  { id: "community-4", source: "community", title: "Chess Masters", baseParticipants: 98 },
  { id: "community-5", source: "community", title: "Art & Creativity Hub", baseParticipants: 312 },
  { id: "community-6", source: "community", title: "Music Makers", baseParticipants: 178 },
  { id: "community-7", source: "community", title: "Cooking Adventures", baseParticipants: 201 },
  { id: "community-8", source: "community", title: "Cycling Squad", baseParticipants: 134 },
];

export function getEmployeeInitiativeAnalytics(): EmployeeInitiativeAnalytics[] {
  return employeeSourceInitiatives.map((item, index) => {
    const trendDelta = (index % 7) - 3;
    const engagementRate = Math.max(
      40,
      Math.min(94, 58 + (index % 6) * 5 + (item.source === "community" ? 4 : 0)),
    );
    const budgetAllocated =
      item.source === "event"
        ? 3000 + item.baseParticipants * 210
        : 12000 + item.baseParticipants * 95;
    const budgetSpent = Math.round(budgetAllocated * (0.62 + (index % 4) * 0.07));

    return {
      id: item.id,
      source: item.source,
      title: item.title,
      participants: item.baseParticipants,
      engagementRate,
      trendDelta,
      budgetAllocated,
      budgetSpent,
      drilldownId: item.source === "event" ? "wellness-week" : "community-clubs",
    };
  });
}

export const hrInitiativeCatalog = [
  { id: "wellness-week", name: "Wellness Week", owner: "HR Program Team" },
  { id: "hack-labs", name: "Leadership Learning Sprint", owner: "HR Learning Team" },
];

export const companyChallengeMonitorData = {
  title: "December Fitness Challenge",
  teamProgress: 75,
  teamRank: 3,
  activeParticipants: 126,
  activities: [
    { label: "Morning Yoga", completed: 42, target: 55 },
    { label: "Cycling Club", completed: 34, target: 50 },
    { label: "Running Group", completed: 27, target: 45 },
    { label: "Swimming Session", completed: 19, target: 30 },
  ],
  riskAlerts: [
    "Participation pace is 8% behind weekly target.",
    "Two activities show lower completion than expected.",
  ],
};

export function getChartVisualTargets(
  timePeriod: TimePeriod,
  initiativeType: InitiativeType,
) {
  const periodScale = timePeriod === "weekly" ? 0.7 : timePeriod === "monthly" ? 1 : 1.15;
  const typeScale =
    initiativeType === "hr-driven"
      ? 1.05
      : initiativeType === "employee-initiated"
        ? 0.92
        : 1;

  return {
    participationBenchmark: Math.round(34 * periodScale * typeScale),
    satisfactionTarget: Math.round(80 * typeScale),
    healthyBand: {
      min: Math.round(77 * typeScale),
      max: Math.round(84 * typeScale),
    },
    budgetShareBenchmark: 25,
    benchmarkContext:
      timePeriod === "weekly"
        ? "Weekly benchmark"
        : timePeriod === "quarterly"
          ? "Quarterly benchmark"
          : "Monthly benchmark",
  };
}
