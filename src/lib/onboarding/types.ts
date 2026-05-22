export type Gender = "male" | "female" | "other";

export type BodyState =
  | "period"
  | "pms"
  | "ovulation"
  | "pregnant"
  | "none";

export type ScheduleId =
  | "dating"
  | "interview"
  | "decision"
  | "exercise"
  | "family"
  | "friends"
  | "alone"
  | "other";

export type OnboardingData = {
  birthdate: string;
  schedule: ScheduleId | null;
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
  schedule: null,
  gender: null,
  bodyState: null,
  condition: null,
};
