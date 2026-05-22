import { getStarSign, getTodayInfo, getZodiacAnimal } from "@/lib/astrology";
import {
  BODY_STATE_OPTIONS,
  GENDER_OPTIONS,
  SCHEDULE_LABELS,
} from "@/lib/onboarding/constants";
import type { OnboardingData } from "@/lib/onboarding/types";

function labelGender(gender: OnboardingData["gender"]): string {
  return GENDER_OPTIONS.find((g) => g.id === gender)?.label ?? "미입력";
}

function labelBodyState(bodyState: OnboardingData["bodyState"]): string {
  if (!bodyState) return "해당 없음";
  return BODY_STATE_OPTIONS.find((b) => b.id === bodyState)?.label ?? "해당 없음";
}

function labelSchedule(schedule: OnboardingData["schedule"]): string {
  if (!schedule) return "미입력";
  return SCHEDULE_LABELS[schedule];
}

export type ReadingPromptContext = {
  todayDate: string;
  todayWeekday: string;
  birthdate: string;
  zodiacAnimal: string;
  starSign: string;
  schedule: string;
  gender: string;
  bodyState: string;
  conditionScore: number;
};

export function buildReadingPromptContext(
  data: OnboardingData,
): ReadingPromptContext {
  const today = getTodayInfo();
  const zodiacAnimal = getZodiacAnimal(data.birthdate);
  const starSign = getStarSign(data.birthdate);

  return {
    todayDate: today.dateLabel,
    todayWeekday: today.weekday,
    birthdate: data.birthdate,
    zodiacAnimal,
    starSign,
    schedule: labelSchedule(data.schedule),
    gender: labelGender(data.gender),
    bodyState: labelBodyState(data.bodyState),
    conditionScore: data.condition ?? 3,
  };
}

export function buildUserPrompt(data: OnboardingData): string {
  const ctx = buildReadingPromptContext(data);

  return `아래 변수를 모두 참고해서 오늘의 흐름 리딩을 작성해줘.
각 항목은 프롬프트 변수이며, 유저에게 입력값을 그대로 읊지 말고 해석에만 활용해.

## 프롬프트 변수
- 오늘_날짜: ${ctx.todayDate}
- 오늘_요일: ${ctx.todayWeekday}
- 생년월일: ${ctx.birthdate}
- 띠: ${ctx.zodiacAnimal}띠
- 별자리: ${ctx.starSign}
- 오늘_일정: ${ctx.schedule}
- 성별: ${ctx.gender}
- 생리주기_상태: ${ctx.bodyState}
- 컨디션_점수: ${ctx.conditionScore} (0=완전 무기력 ~ 5=최고)

## 참고 (내부 해석용)
- 띠와 별자리는 생년월일에서 미리 계산된 값이야.
- 생리주기_상태는 여성이 아니거나 해당 없으면 "해당 없음"이야.
- 컨디션이 낮을수록 쉬어가는 흐름으로, 높을수록 도전의 에너지로 풀어줘.
- 운세 점수는 서버가 생년월일+오늘 날짜로 자동 계산해. 오늘_일정·컨디션은 점수가 아니라 reading·bubble 문장에만 반영해.

반드시 시스템 프롬프트에 명시된 JSON 형식만 출력해 (scores 필드 없음).`;
}
