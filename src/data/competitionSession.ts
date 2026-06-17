import type { Athlete } from "./athletes";
import type { CompetitionEvent } from "./events";

export interface CompetitionSession {
  athlete: Athlete;
  event: CompetitionEvent;
}

export interface CompetitionDisplayData {
  competitionTitle: string;
  athleteName: string;
  countryName: string;
  countryFlagImage: string;
  athleteImageUrl: string;
  weightCategory: string;
  kbWeight: string;
  platform: string;
  event: CompetitionEvent;
  remainingTime: string;
}

export const COMPETITION_TITLE = "WORLD CHAMPIONSHIP, KETTLEBELL SPORT, 2026";

export function buildDisplayData(session: CompetitionSession): CompetitionDisplayData {
  return {
    competitionTitle: COMPETITION_TITLE,
    athleteName: session.athlete.name,
    countryName: session.athlete.country,
    countryFlagImage: session.athlete.flagImage,
    athleteImageUrl: session.athlete.image,
    weightCategory: session.athlete.bodyweightCategory,
    kbWeight: session.athlete.kbWeight,
    platform: "Platform 1",
    event: session.event,
    remainingTime: "10:00",
  };
}
