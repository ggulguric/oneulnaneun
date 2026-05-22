"use client";

import { StepTitle } from "@/components/onboarding/StepTitle";
import { OnboardingOtterCorner } from "@/components/otter/OnboardingOtter";
import { SCHEDULE_OPTIONS } from "@/lib/onboarding/constants";
import { useOnboarding } from "@/context/OnboardingContext";
import { ONBOARDING_OTTER_IMAGES } from "@/lib/otter/onboarding-images";
import type { ScheduleId } from "@/lib/onboarding/types";

export function StepSchedule() {
  const { data, updateData } = useOnboarding();

  const select = (id: ScheduleId) => updateData({ schedule: id });

  return (
    <div className="relative flex flex-1 flex-col pb-28">
      <StepTitle>
        오늘 가장 중요한 일정은?
        <br />
        가장 집중할 상황을 골라줘!
      </StepTitle>

      <div className="grid grid-cols-2 gap-3">
        {SCHEDULE_OPTIONS.map((option) => {
          const selected = data.schedule === option.id;
          return (
            <button
              key={option.id}
              type="button"
              onClick={() => select(option.id)}
              className={`btn-outline flex flex-col items-center gap-1.5 py-4 ${
                selected ? "btn-outline-selected" : ""
              }`}
            >
              <span className="text-xl">{option.icon}</span>
              <span className="text-xs leading-tight">{option.label}</span>
            </button>
          );
        })}
      </div>

      <OnboardingOtterCorner src={ONBOARDING_OTTER_IMAGES.step2} />
    </div>
  );
}
