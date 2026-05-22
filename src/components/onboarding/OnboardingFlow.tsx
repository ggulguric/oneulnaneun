"use client";

import { AppShell } from "@/components/layout/AppShell";
import { StepHeader } from "@/components/layout/StepHeader";
import { PrimaryButton } from "@/components/ui/PrimaryButton";
import { StepBirthdate } from "@/components/onboarding/steps/StepBirthdate";
import { StepCondition } from "@/components/onboarding/steps/StepCondition";
import { StepGender } from "@/components/onboarding/steps/StepGender";
import { StepResult } from "@/components/onboarding/steps/StepResult";
import { StepSchedule } from "@/components/onboarding/steps/StepSchedule";
import { useOnboarding } from "@/context/OnboardingContext";

function StepContent({ step }: { step: number }) {
  switch (step) {
    case 1:
      return <StepBirthdate />;
    case 2:
      return <StepSchedule />;
    case 3:
      return <StepGender />;
    case 4:
      return <StepCondition />;
    case 5:
      return <StepResult />;
    default:
      return null;
  }
}

export function OnboardingFlow() {
  const { step, nextStep, prevStep, canGoNext } = useOnboarding();
  const isResult = step === 5;

  const footer = !isResult ? (
    <PrimaryButton onClick={nextStep} disabled={!canGoNext}>
      다음
    </PrimaryButton>
  ) : null;

  return (
    <AppShell
      className={isResult ? "pb-0" : ""}
      footer={footer}
    >
      {!isResult && (
        <StepHeader step={step} onBack={step > 1 ? prevStep : undefined} />
      )}
      <div className="flex flex-1 flex-col">{<StepContent step={step} />}</div>
    </AppShell>
  );
}
