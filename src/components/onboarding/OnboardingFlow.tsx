"use client";

import Link from "next/link";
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
  const {
    step, nextStep, prevStep, canGoNext, canGoBack,
    profileLocked, profileLoading, profileError, saveError,
    savingProfile, willSaveProfile, reloadProfile, editProfile,
  } = useOnboarding();
  if (profileLoading || profileError) {
    return (
      <AppShell className="" footer={null}>
        <div className="flex flex-1 flex-col items-center justify-center gap-4 text-center">
          <p className="text-sm text-brown-muted">
            {profileError ?? "오늘의 정보를 준비하고 있어요..."}
          </p>
          {profileError && (
            <>
              <button type="button" className="btn-primary" onClick={reloadProfile}>다시 시도</button>
              <Link href="/" className="text-sm text-brown-light underline">홈으로</Link>
            </>
          )}
        </div>
      </AppShell>
    );
  }
  const isResult = step === 5;

  const footer = !isResult ? (
    <div className="space-y-2">
      {step === 3 && willSaveProfile && (
        <p className="text-center text-xs text-brown-muted">
          다음을 누르면 생년월일과 성별이 계정에 저장돼요. 오늘의 신체 상태는 프로필에 저장하지 않아요.
        </p>
      )}
      {saveError && <p role="alert" className="text-center text-sm text-brown-muted">{saveError}</p>}
      <PrimaryButton onClick={nextStep} disabled={!canGoNext}>
        {savingProfile ? "저장 중..." : "다음"}
      </PrimaryButton>
    </div>
  ) : null;

  return (
    <AppShell
      className={isResult ? "pb-0" : ""}
      footer={footer}
    >
      {!isResult && (
        <StepHeader step={step} onBack={canGoBack ? prevStep : undefined} />
      )}
      <div className="flex flex-1 flex-col">
        {step === 2 && profileLocked && (
          <button type="button" onClick={editProfile} className="self-end mb-2 text-xs text-brown-light underline">
            기본 정보 수정
          </button>
        )}
        <StepContent step={step} />
      </div>
    </AppShell>
  );
}
