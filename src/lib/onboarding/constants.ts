import type { BodyState, ScheduleId } from "./types";

export const TOTAL_STEPS = 5;

export const SCHEDULE_OPTIONS: {
  id: ScheduleId;
  label: string;
  icon: string;
}[] = [
  { id: "dating", label: "소개팅 / 데이트", icon: "💕" },
  { id: "interview", label: "면접 / 미팅", icon: "💼" },
  { id: "decision", label: "중요한 결정", icon: "⭐" },
  { id: "exercise", label: "운동 / 자기관리", icon: "👟" },
  { id: "family", label: "가족 / 집안 일", icon: "🏠" },
  { id: "friends", label: "친구 / 약속", icon: "👯" },
  { id: "alone", label: "혼자 쉬기", icon: "🛋️" },
  { id: "other", label: "기타", icon: "✨" },
];

export const GENDER_OPTIONS = [
  { id: "male" as const, label: "남" },
  { id: "female" as const, label: "여" },
  { id: "other" as const, label: "기타 / 답변 안함" },
];

export const BODY_STATE_OPTIONS: {
  id: BodyState;
  label: string;
  icon: string;
}[] = [
  { id: "period", label: "생리 중", icon: "💧" },
  { id: "pms", label: "PMS", icon: "☁️" },
  { id: "ovulation", label: "배란기", icon: "✨" },
  { id: "pregnant", label: "임신 중", icon: "💗" },
  { id: "none", label: "해당 없음", icon: "—" },
];

export const CONDITION_LEVELS = [
  {
    level: 0,
    title: "0. 완전 무기력",
    description:
      "에너지가 거의 없는 날이에요. 쉬어가며 무리하지 않는 게 좋아요.",
  },
  {
    level: 1,
    title: "1. 많이 지침",
    description:
      "몸과 마음이 무거울 수 있어요. 작은 일 하나에 집중해보세요.",
  },
  {
    level: 2,
    title: "2. 약간 다운",
    description:
      "조금 지치고, 예민해질 수 있어요. 너무 무리하지 않는 게 좋아요!",
  },
  {
    level: 3,
    title: "3. 보통",
    description: "무난한 하루예요. 리듬에 맞춰 천천히 움직이면 좋아요.",
  },
  {
    level: 4,
    title: "4. 괜찮음",
    description: "에너지가 올라오는 날! 하고 싶은 일에 도전해보세요.",
  },
  {
    level: 5,
    title: "5. 최고!",
    description: "활력이 넘치는 날이에요. 중요한 일정에 잘 맞을 거예요!",
  },
];

export const SCHEDULE_LABELS: Record<ScheduleId, string> =
  Object.fromEntries(
    SCHEDULE_OPTIONS.map((o) => [o.id, o.label]),
  ) as Record<ScheduleId, string>;
