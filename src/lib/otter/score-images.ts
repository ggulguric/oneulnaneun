export type ScoreTier = "85plus" | "75_84" | "60_74" | "40_59";

const SCORE_BASE = "/images/otter";
const IMAGES_PER_TIER = 20;

const TIER_FOLDER: Record<ScoreTier, string> = {
  "85plus": "score_85plus",
  "75_84": "score_75_84",
  "60_74": "score_60_74",
  "40_59": "score_40_59",
};

function buildTierImages(tier: ScoreTier): readonly string[] {
  const folder = TIER_FOLDER[tier];
  return Array.from({ length: IMAGES_PER_TIER }, (_, i) => {
    const num = String(i + 1).padStart(2, "0");
    return `${SCORE_BASE}/${folder}/${folder}_${num}.png`;
  });
}

export const SCORE_OTTER_IMAGES: Record<ScoreTier, readonly string[]> = {
  "85plus": buildTierImages("85plus"),
  "75_84": buildTierImages("75_84"),
  "60_74": buildTierImages("60_74"),
  "40_59": buildTierImages("40_59"),
};

export function getScoreTier(overallScore: number): ScoreTier {
  if (overallScore >= 85) return "85plus";
  if (overallScore >= 75) return "75_84";
  if (overallScore >= 60) return "60_74";
  return "40_59";
}

function assertScoreImagePath(path: string): string {
  const filename = path.split("/").pop() ?? "";
  if (!filename.startsWith("score_")) {
    throw new Error(`Invalid otter image (must start with score_): ${path}`);
  }
  return path;
}

function fnv1a(str: string): number {
  let hash = 2166136261;
  for (let i = 0; i < str.length; i++) {
    hash ^= str.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return hash >>> 0;
}

/** 생년월일+오늘 시드로 같은 날에는 같은 이미지 */
export function pickScoreOtterFromSeed(
  overallScore: number,
  seed: string,
): string {
  const tier = getScoreTier(overallScore);
  const images = SCORE_OTTER_IMAGES[tier];
  const index = fnv1a(`${seed}:${tier}`) % images.length;
  return assertScoreImagePath(images[index]);
}

export function pickRandomScoreOtter(overallScore: number): string {
  const tier = getScoreTier(overallScore);
  const images = SCORE_OTTER_IMAGES[tier];
  const path = images[Math.floor(Math.random() * images.length)];
  return assertScoreImagePath(path);
}
