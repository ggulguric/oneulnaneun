import { getTodayInfo } from "@/lib/astrology";
import type { ReadingScores } from "@/lib/ai/types";

const SCORE_MIN = 40;
const SCORE_MAX = 95;

/** FNV-1a — 동일 시드면 항상 동일 해시 */
function fnv1a(str: string): number {
  let hash = 2166136261;
  for (let i = 0; i < str.length; i++) {
    hash ^= str.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return hash >>> 0;
}

function clampScore(n: number): number {
  return Math.min(SCORE_MAX, Math.max(SCORE_MIN, Math.round(n)));
}

/** 시드 + offset으로 [min, max] 구간의 정수 점수 (결정론적) */
function scoreInRange(
  seed: string,
  offset: number,
  min: number,
  max: number,
): number {
  const span = max - min + 1;
  const h = fnv1a(`${seed}:${offset}`);
  return min + (h % span);
}

type ScoreCategory = keyof ReadingScores;

const CATEGORY_KEYS: ScoreCategory[] = [
  "연애",
  "대인관계",
  "재물일",
  "건강",
];

/**
 * 생년월일 + 오늘 날짜(한국 시간)만으로 운세 점수를 계산.
 * 같은 생년월일·같은 날이면 새로고침해도 항상 동일한 점수.
 */
export function calculateDailyScores(
  birthdate: string,
  todayIso?: string,
): ReadingScores {
  const today = todayIso ?? getTodayInfo().dateIso;
  const baseSeed = `${birthdate}#${today}`;

  const 전체 = scoreInRange(baseSeed, 0, SCORE_MIN, SCORE_MAX);

  const categoryScores = {} as Record<ScoreCategory, number>;
  for (let i = 0; i < CATEGORY_KEYS.length; i++) {
    const category = CATEGORY_KEYS[i];
    categoryScores[category] = scoreInRange(baseSeed, i + 1, SCORE_MIN, SCORE_MAX);
  }

  return {
    전체,
    연애: categoryScores.연애,
    대인관계: categoryScores.대인관계,
    재물일: categoryScores.재물일,
    건강: categoryScores.건강,
  };
}
