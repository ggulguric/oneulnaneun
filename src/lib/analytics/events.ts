import { trackEvent } from "./gtag";

export const ONBOARDING_STEP_NAMES: Record<number, string> = {
  1: "birthdate",
  2: "schedule",
  3: "gender",
  4: "condition",
  5: "result",
};

/** 온보딩 단계 진입 (퍼널 분석용) */
export function trackOnboardingStepView(step: number) {
  trackEvent("onboarding_step_view", {
    step_number: step,
    step_name: ONBOARDING_STEP_NAMES[step] ?? `step_${step}`,
  });
}

/** 온보딩 단계 완료 — 다음 버튼으로 진행 시 */
export function trackOnboardingStepComplete(step: number) {
  trackEvent("onboarding_step_complete", {
    step_number: step,
    step_name: ONBOARDING_STEP_NAMES[step] ?? `step_${step}`,
  });
}

/** 결과 페이지(5단계) 진입 */
export function trackResultPageReach() {
  trackEvent("result_page_reach", {
    step_number: 5,
    step_name: "result",
  });
}

/** AI 리딩 로드 성공 후 결과 화면 표시 */
export function trackResultPageView() {
  trackEvent("result_page_view");
}

export function trackShareClick(location: "header" | "bottom_nav") {
  trackEvent("share_click", {
    click_location: location,
  });
}
