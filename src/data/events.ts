export const competitionEvents = [
  "Kettlebell Snatch",
  "Kettlebell Jerk",
  "Long Cycle",
  "Half Marathon",
  "Pentathlon",
] as const;

export type CompetitionEvent = (typeof competitionEvents)[number];
