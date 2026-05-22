"use client";

import { StepTitle } from "@/components/onboarding/StepTitle";
import { OnboardingOtterCorner } from "@/components/otter/OnboardingOtter";
import { CONDITION_LEVELS } from "@/lib/onboarding/constants";
import { useOnboarding } from "@/context/OnboardingContext";
import { ONBOARDING_OTTER_IMAGES } from "@/lib/otter/onboarding-images";

export function StepCondition() {
  const { data, updateData } = useOnboarding();
  const selected = CONDITION_LEVELS.find((c) => c.level === data.condition);

  return (
    <div className="relative flex flex-1 flex-col pb-28">
      <StepTitle>
        오늘 컨디션은 어때?
        <br />
        지금의 에너지를 골라줘!
      </StepTitle>

      <div className="mb-6 flex justify-between gap-2">
        {CONDITION_LEVELS.map((item) => {
          const isSelected = data.condition === item.level;
          return (
            <button
              key={item.level}
              type="button"
              onClick={() => updateData({ condition: item.level })}
              className={`flex h-12 w-12 items-center justify-center rounded-full text-lg font-bold transition-all ${
                isSelected
                  ? "bg-salmon-dark text-white shadow-button scale-110"
                  : "border-2 border-cream-200 bg-white text-brown-muted"
              }`}
            >
              {item.level}
            </button>
          );
        })}
      </div>

      {selected && (
        <div className="card-surface rounded-card bg-salmon-soft/50 p-4">
          <p className="text-sm font-semibold text-salmon-dark">
            {selected.title}
          </p>
          <p className="mt-1 text-sm leading-relaxed text-brown-muted">
            {selected.description}
          </p>
        </div>
      )}

      <OnboardingOtterCorner src={ONBOARDING_OTTER_IMAGES.step4} />
    </div>
  );
}
