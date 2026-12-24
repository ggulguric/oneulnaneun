import type { CategoryId } from "./types";

/** 위에서부터 먼저 맞는 규칙을 적용 (순서가 중요) */
const RULES: [CategoryId, RegExp][] = [
  ["interview", /면접|interview/],
  ["dating", /소개팅|데이트/],
  ["other", /병원|치과|은행|미용실/],
  ["exercise", /운동|헬스|필라테스|요가|러닝|런닝|수영|등산|클라이밍|테니스|골프/],
  ["work", /회의|미팅|업무|출근|야근|출장|회식|촬영|마감|발표|근무/],
  ["study", /공부|스터디|수업|강의|시험|과제|학원/],
  ["family", /가족|엄마|아빠|부모님|할머니|할아버지|집안일|청소|빨래/],
  ["travel", /여행|비행|공항/],
  ["social", /친구|동창|모임|생일파티|술약속/],
  ["rest", /휴식|혼자 쉬|낮잠|휴가/],
  ["decision", /계약|중요한 결정/],
];

export function normalizeTitle(title: string): string {
  return title.trim().replace(/\s+/g, " ").toLowerCase();
}

/** 확실한 단어가 있을 때만 분류하고, 아니면 null (→ AI에게) */
export function classifyByRules(title: string): CategoryId | null {
  const text = normalizeTitle(title);
  return RULES.find(([, pattern]) => pattern.test(text))?.[0] ?? null;
}
