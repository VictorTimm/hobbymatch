export type TimePeriod = "weekly" | "monthly" | "quarterly";
export type InitiativeType = "all" | "hr-driven" | "employee-initiated";

export type ParticipationPoint = {
  label: string;
  participants: number;
};

export type TrendPoint = {
  label: string;
  value: number;
};

export type BudgetSlice = {
  label: string;
  value: number;
};

export type FilteredAnalytics = {
  participation: ParticipationPoint[];
  satisfactionTrend: TrendPoint[];
  budgetAllocation: BudgetSlice[];
  activitiesCreated: number;
};
