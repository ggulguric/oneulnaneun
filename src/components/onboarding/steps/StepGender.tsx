"use client";

import { StepTitle } from "@/components/onboarding/StepTitle";
import { OnboardingOtterCorner } from "@/components/otter/OnboardingOtter";
import {
  BODY_STATE_OPTIONS,
  GENDER_OPTIONS,
} from "@/lib/onboarding/constants";
import { useOnboarding } from "@/context/OnboardingContext";
import { ONBOARDING_OTTER_IMAGES } from "@/lib/otter/onboarding-images";
import type { BodyState, Gender } from "@/lib/onboarding/types";

export function StepGender() {
  const { data, updateData, profileLocked } = useOnboarding();

  const selectGender = (gender: Gender) => {
    updateData({
      gender,
      bodyState: gender === "female" ? data.bodyState : null,
    });
  };

  const selectBodyState = (bodyState: BodyState) => updateData({ bodyState });

  return (
    <div className="relative flex flex-1 flex-col pb-28">
      <StepTitle>{profileLocked ? "오늘 몸 상태는 어때?" : "성별을 선택해줘!"}</StepTitle>

      {!profileLocked && <div className="mb-8 flex rounded-card-lg border border-cream-200 bg-white p-1 shadow-soft">
        {GENDER_OPTIONS.map((option) => {
          const selected = data.gender === option.id;
          return (
            <button
              key={option.id}
              type="button"
              onClick={() => selectGender(option.id)}
              className={`flex-1 rounded-card py-3 text-sm font-medium transition-all ${
                selected
                  ? "bg-salmon-dark text-white shadow-soft"
                  : "text-brown-muted"
              }`}
            >
              {option.label}
            </button>
          );
        })}
      </div>}

      {data.gender === "female" && (
        <>
          {!profileLocked && (
            <p className="mb-4 text-sm font-medium text-brown-muted">
              현재 몸 상태는 어때? <span className="text-brown-light">(여성만)</span>
            </p>
          )}
          <div className="flex flex-col gap-2.5">
            {BODY_STATE_OPTIONS.map((option) => {
              const selected = data.bodyState === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  onClick={() => selectBodyState(option.id)}
                  className={`btn-outline flex items-center gap-3 px-5 py-3.5 text-left ${
                    selected ? "btn-outline-selected" : ""
                  }`}
                >
                  <span className="w-6 text-center text-lg">{option.icon}</span>
                  <span>{option.label}</span>
                </button>
              );
            })}
          </div>
        </>
      )}

      <OnboardingOtterCorner src={ONBOARDING_OTTER_IMAGES.step3} />
    </div>
  );
}
