import type { BodyState } from "./types";

export const TOTAL_STEPS = 5;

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
    level: 1,
    title: "1. 많이 지침",
    description: "몸과 마음이 무거울 수 있어. 작은 일 하나만 해도 충분해.",
  },
  {
    level: 2,
    title: "2. 약간 다운",
    description: "조금 지치고 예민할 수 있어. 너무 무리하지 마!",
  },
  {
    level: 3,
    title: "3. 보통",
    description: "무난한 하루야. 네 리듬대로 천천히 가자.",
  },
  {
    level: 4,
    title: "4. 괜찮음",
    description: "에너지가 올라오는 날! 하고 싶던 거 해봐.",
  },
  {
    level: 5,
    title: "5. 최고!",
    description: "활력이 넘치네! 중요한 일정에도 딱이야.",
  },
];
