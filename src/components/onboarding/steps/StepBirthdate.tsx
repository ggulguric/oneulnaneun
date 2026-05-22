"use client";

import { StepTitle } from "@/components/onboarding/StepTitle";
import { OnboardingOtterCorner } from "@/components/otter/OnboardingOtter";
import { useOnboarding } from "@/context/OnboardingContext";
import { ONBOARDING_OTTER_IMAGES } from "@/lib/otter/onboarding-images";

export function StepBirthdate() {
  const { data, updateData } = useOnboarding();

  return (
    <div className="relative flex flex-1 flex-col pb-32">
      <StepTitle>
        생년월일을 알려줘!
        <br />
        기본적인 흐름을 읽어볼게.
      </StepTitle>

      <label className="card-surface relative z-10 flex flex-col gap-2 p-5">
        <span className="text-sm font-medium text-brown-muted">생년월일</span>
        <input
          type="date"
          value={data.birthdate}
          onChange={(e) => updateData({ birthdate: e.target.value })}
          className="w-full bg-transparent text-lg font-medium text-brown-text outline-none [color-scheme:light]"
          max={new Date().toISOString().split("T")[0]}
        />
      </label>

      <OnboardingOtterCorner
        src={ONBOARDING_OTTER_IMAGES.step1}
        className="-bottom-6 translate-y-3"
      />
    </div>
  );
}
