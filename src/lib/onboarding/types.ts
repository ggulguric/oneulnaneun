import type { ScheduleEvent } from "@/lib/schedule/types";

export type Gender = "male" | "female" | "other";

export type BodyState =
  | "period"
  | "pms"
  | "ovulation"
  | "pregnant"
  | "none";

export type OnboardingData = {
  birthdate: string;
  events: ScheduleEvent[];
  gender: Gender | null;
  bodyState: BodyState | null;
  condition: number | null;
};

export type ReadingResult = {
  headline: string;
  headlineHighlight: string;
  paragraphs: string[];
  oneLiner: string;
};

export const INITIAL_ONBOARDING_DATA: OnboardingData = {
  birthdate: "",
  events: [],
  gender: null,
  bodyState: null,
  condition: null,
};
