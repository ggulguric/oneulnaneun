/** 웹과 나중의 앱(Expo)이 함께 쓰는 일정 타입. 화면/서버 코드를 import 하지 않는다. */
export const CATEGORY_LABELS = {
  work: "업무",
  interview: "면접",
  study: "공부",
  exercise: "운동",
  social: "친구/사교",
  dating: "데이트/소개팅",
  family: "가족/집안",
  travel: "여행",
  rest: "휴식",
  decision: "중요한 결정",
  other: "기타",
} as const;

export type CategoryId = keyof typeof CATEGORY_LABELS;

export type ScheduleEvent = {
  id: string;
  title: string;
  /** "HH:MM", 없으면 빈 문자열 */
  time: string;
  /** null 이면 아직 분류 중 */
  category: CategoryId | null;
  /** false 면 나중에 사용자에게 물어볼 후보 */
  confident: boolean;
};

export const MAX_EVENTS = 10;
export const MAX_TITLE = 40;

export function isCategoryId(value: unknown): value is CategoryId {
  return typeof value === "string" && Object.prototype.hasOwnProperty.call(CATEGORY_LABELS, value);
}
