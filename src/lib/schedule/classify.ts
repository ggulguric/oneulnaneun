import { classifyByRules, normalizeTitle } from "./rules";
import type { CategoryId } from "./types";

export type Classification = { category: CategoryId; confident: boolean };

/**
 * 분류 순서: 사용자가 알려준 것 → 단어 규칙 → AI.
 * userRules 는 3단계(사용자별 기억)에서 채운다. 키는 normalizeTitle(제목).
 */
export async function classifyTitle(
  title: string,
  askAi: (title: string) => Promise<Classification>,
  userRules: Record<string, CategoryId> = {},
): Promise<Classification> {
  const key = normalizeTitle(title);
  if (Object.prototype.hasOwnProperty.call(userRules, key)) {
    return { category: userRules[key], confident: true };
  }
  const byRule = classifyByRules(title);
  if (byRule) return { category: byRule, confident: true };
  return askAi(title);
}
