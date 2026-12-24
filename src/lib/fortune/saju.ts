/** 일주(태어난 날)와 일진(오늘)의 관계를 코드로 계산 */
const STEMS = ["갑", "을", "병", "정", "무", "기", "경", "신", "임", "계"];
const BRANCHES = ["자", "축", "인", "묘", "진", "사", "오", "미", "신", "유", "술", "해"];

/** 60갑자 번호 (0 = 갑자). 양력 YYYY-MM-DD 기준 */
function dayPillarIndex(iso: string): number {
  const [y, m, d] = iso.split("-").map(Number);
  const julianDay = Math.floor(Date.UTC(y, m - 1, d) / 86400000) + 2440588;
  return (julianDay + 49) % 60;
}

export function getDayPillar(iso: string): string {
  const i = dayPillarIndex(iso);
  return STEMS[i % 10] + BRANCHES[i % 12];
}

/** 내 일간 기준으로 본 오늘 천간 (십성) */
const TEN_GODS = [
  // [음양이 같을 때, 다를 때]
  ["비견: 내 페이스, 독립심, 고집", "겁재: 경쟁, 나눔, 지출"],
  ["식신: 여유, 즐거움, 꾸준한 표현", "상관: 재치, 솔직한 말, 말실수 주의"],
  ["편재: 뜻밖의 기회, 활동적인 소비", "정재: 계획적인 돈 관리, 성실함"],
  ["편관: 압박, 책임, 도전", "정관: 질서, 약속, 신뢰"],
  ["편인: 직감, 혼자 생각하기", "정인: 도움, 배움, 정리"],
];

/** 지지 육합 / 충 */
const HARMONY = [[0, 1], [2, 11], [3, 10], [4, 9], [5, 8], [6, 7]];

export function getDailyRelation(birthIso: string, todayIso: string) {
  const me = dayPillarIndex(birthIso);
  const today = dayPillarIndex(todayIso);

  // 오행 순서(목화토금수)에서 내 일간으로부터의 거리
  const distance = (Math.floor((today % 10) / 2) - Math.floor((me % 10) / 2) + 5) % 5;
  const samePolarity = me % 2 === today % 2;
  const tenGod = TEN_GODS[distance][samePolarity ? 0 : 1];

  const a = me % 12;
  const b = today % 12;
  let branch = "특별한 합·충 없음";
  if (Math.abs(a - b) === 6) branch = "충: 변화, 일정 변동, 부딪힘에 유연하게";
  else if (HARMONY.some(([x, y]) => (a === x && b === y) || (a === y && b === x)))
    branch = "합: 협력, 대화, 마음이 맞는 흐름";

  return {
    myPillar: getDayPillar(birthIso),
    todayPillar: getDayPillar(todayIso),
    tenGod,
    branch,
  };
}
