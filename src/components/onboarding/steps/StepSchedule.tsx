"use client";

import { ScheduleClassificationTest } from "@/components/onboarding/ScheduleClassificationTest";
import { StepTitle } from "@/components/onboarding/StepTitle";
import { OnboardingOtterCorner } from "@/components/otter/OnboardingOtter";
import { useOnboarding } from "@/context/OnboardingContext";
import { ONBOARDING_OTTER_IMAGES } from "@/lib/otter/onboarding-images";
import type { CategoryId } from "@/lib/schedule/types";

const MAX_PICK = 2;

/** 캘린더를 연동하지 않은 사람용: 입력 없이 탭으로 고름 */
const OPTIONS: { category: CategoryId; label: string; icon: string }[] = [
  { category: "work", label: "업무 / 미팅", icon: "💻" },
  { category: "study", label: "공부", icon: "📚" },
  { category: "interview", label: "면접", icon: "💼" },
  { category: "dating", label: "소개팅 / 데이트", icon: "💕" },
  { category: "social", label: "친구 / 약속", icon: "👯" },
  { category: "family", label: "가족 / 집안 일", icon: "🏠" },
  { category: "exercise", label: "운동 / 자기관리", icon: "👟" },
  { category: "decision", label: "중요한 결정", icon: "⭐" },
  { category: "rest", label: "혼자 쉬기", icon: "🛋️" },
  { category: "other", label: "기타", icon: "✨" },
];

export function StepSchedule() {
  const { data, addEvent, removeEvent } = useOnboarding();
  const full = data.events.length >= MAX_PICK;

  return (
    <div className="relative flex flex-1 flex-col pb-28">
      <StepTitle>
        오늘 어떤 일정이 있어?
        <br />
        최대 2개까지 골라줘!
      </StepTitle>

      <div className="grid grid-cols-2 gap-2">
        {OPTIONS.map((option) => {
          const selected = data.events.some((e) => e.category === option.category);
          return (
            <button
              key={option.category}
              type="button"
              aria-pressed={selected}
              disabled={full && !selected}
              onClick={() =>
                selected
                  ? removeEvent(option.category)
                  : addEvent({
                      id: option.category,
                      title: option.label,
                      time: "",
                      category: option.category,
                      confident: true,
                    })
              }
              className={`btn-outline flex flex-col items-center gap-1 py-3 disabled:opacity-40 ${
                selected ? "btn-outline-selected" : ""
              }`}
            >
              <span className="text-lg">{option.icon}</span>
              <span className="text-xs leading-tight">{option.label}</span>
            </button>
          );
        })}
      </div>

      <p className="mt-3 text-center text-xs text-brown-light">일정이 없으면 그냥 다음을 눌러줘.</p>

      {process.env.NODE_ENV === "development" && <ScheduleClassificationTest />}

      <OnboardingOtterCorner src={ONBOARDING_OTTER_IMAGES.step2} />
    </div>
  );
}
