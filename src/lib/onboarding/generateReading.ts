import { SCHEDULE_LABELS } from "./constants";
import type { OnboardingData, ReadingResult } from "./types";

const SCHEDULE_READINGS: Record<string, { highlight: string; body: string }> = {
  dating: {
    highlight: "마음을 열고",
    body: "오늘은 관계에서 진심이 통하는 날이에요. 상대의 말에 귀 기울이고, 나의 감정도 솔직하게 표현해보세요. 작은 배려가 큰 인연으로 이어질 수 있어요.",
  },
  interview: {
    highlight: "집중력을 살리며",
    body: "오늘은 준비한 것을 차분히 보여주면 좋은 날이에요. 긴장하지 말고, 한 번에 하나씩 답해보세요. 당신의 진정성이 가장 큰 무기예요.",
  },
  decision: {
    highlight: "내면의 목소리를 듣고",
    body: "중요한 선택의 날이에요. 서두르지 말고, 잠시 멈춰서 나에게 맞는지 되물어보세요. 직감과 이성이 함께 가리키는 방향을 믿어보세요.",
  },
  exercise: {
    highlight: "몸의 리듬을 따라",
    body: "오늘은 몸을 움직이며 에너지를 회복하기 좋은 날이에요. 무리한 목표보다, 지금 할 수 있는 만큼만 해도 충분해요.",
  },
  family: {
    highlight: "따뜻한 마음으로",
    body: "가족과의 시간이 소중한 날이에요. 완벽한 대화보다, 함께 있는 것만으로도 충분해요. 작은 관심이 집안의 분위기를 바꿀 거예요.",
  },
  friends: {
    highlight: "즐거운 에너지를 나누며",
    body: "친구와의 만남이 기분을 밝게 해줄 거예요. 오늘은 웃음과 가벼운 이야기가 좋은 약이 될 수 있어요.",
  },
  alone: {
    highlight: "나를 위한 시간을 가지며",
    body: "혼자만의 시간이 필요한 날이에요. 쉬고, 좋아하는 것을 하며 에너지를 채워보세요. 나를 돌보는 것도 중요한 일이에요.",
  },
  other: {
    highlight: "유연하게 흐름을 타며",
    body: "오늘은 정해진 틀보다, 지금 느끼는 대로 움직이면 좋아요. 작은 변화에도 마음을 열어두세요.",
  },
};

const CONDITION_TIPS: Record<number, string> = {
  0: "오늘은 쉬어가는 게 최선이에요. 할 일 목록을 줄이고, 나에게 관대해지세요.",
  1: "무리하지 말고, 꼭 필요한 것만 해보세요. 저녁에는 일찍 쉬어도 좋아요.",
  2: "감정 기복이 있을 수 있어요. 스스로를 탓하지 말고, 천천히 가세요.",
  3: "평범한 하루가 오히려 안정적이에요. 리듬을 유지하는 데 집중해보세요.",
  4: "좋은 컨디션! 하고 싶었던 일을 하나 시작해보세요.",
  5: "에너지가 넘치는 날! 중요한 일에 도전하기 좋아요.",
};

export function generateReading(data: OnboardingData): ReadingResult {
  const scheduleKey = data.schedule ?? "other";
  const scheduleReading = SCHEDULE_READINGS[scheduleKey];
  const conditionTip = CONDITION_TIPS[data.condition ?? 3];
  const scheduleLabel = SCHEDULE_LABELS[scheduleKey];

  let bodyNote = "";
  if (data.gender === "female" && data.bodyState && data.bodyState !== "none") {
    const bodyNotes: Record<string, string> = {
      period: "몸이 예민할 수 있으니, 따뜻하게 챙기고 무리하지 마세요.",
      pms: "감정이 요동칠 수 있어요. 나를 이해해주는 시간이 필요해요.",
      ovulation: "에너지가 오르내릴 수 있어요. 몸의 신호에 귀 기울여보세요.",
      pregnant: "오늘은 안정과 휴식이 가장 중요해요. 무리하지 마세요.",
    };
    bodyNote = bodyNotes[data.bodyState] ?? "";
  }

  const headlineHighlight = scheduleReading.highlight;
  const headline = `${headlineHighlight}, 흐름을 이어가는 날`;

  const paragraphs = [
    `오늘 가장 중요한 일정은 「${scheduleLabel}」이에요. ${scheduleReading.body}`,
    conditionTip,
    ...(bodyNote ? [bodyNote] : []),
    "오늘 하루, 나만의 속도로 천천히 가도 괜찮아요. 꼬물해달이 응원할게요 🦦",
  ];

  const oneLiners = [
    "결과보다, 나의 리듬을 잃지 않는 게 더 중요해요. ♡",
    "완벽한 하루보다, 나다운 하루가 더 값져요. ♡",
    "오늘의 나를 있는 그대로 안아주세요. ♡",
    "작은 한 걸음도, 충분히 의미 있어요. ♡",
  ];

  return {
    headline,
    headlineHighlight,
    paragraphs,
    oneLiner: oneLiners[(data.condition ?? 0) % oneLiners.length],
  };
}
