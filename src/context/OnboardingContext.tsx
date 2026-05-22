"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import {
  trackOnboardingStepComplete,
  trackOnboardingStepView,
  trackResultPageReach,
} from "@/lib/analytics/events";
import { TOTAL_STEPS } from "@/lib/onboarding/constants";
import {
  INITIAL_ONBOARDING_DATA,
  type OnboardingData,
} from "@/lib/onboarding/types";

type OnboardingContextValue = {
  step: number;
  data: OnboardingData;
  setStep: (step: number) => void;
  updateData: (patch: Partial<OnboardingData>) => void;
  reset: () => void;
  nextStep: () => void;
  prevStep: () => void;
  canGoNext: boolean;
};

const OnboardingContext = createContext<OnboardingContextValue | null>(null);

function canProceed(step: number, data: OnboardingData): boolean {
  switch (step) {
    case 1:
      return Boolean(data.birthdate);
    case 2:
      return data.schedule !== null;
    case 3:
      if (!data.gender) return false;
      if (data.gender === "female") return data.bodyState !== null;
      return true;
    case 4:
      return data.condition !== null;
    default:
      return true;
  }
}

export function OnboardingProvider({ children }: { children: ReactNode }) {
  const [step, setStep] = useState(1);
  const [data, setData] = useState<OnboardingData>(INITIAL_ONBOARDING_DATA);

  const updateData = useCallback((patch: Partial<OnboardingData>) => {
    setData((prev) => ({ ...prev, ...patch }));
  }, []);

  const reset = useCallback(() => {
    setStep(1);
    setData(INITIAL_ONBOARDING_DATA);
  }, []);

  const nextStep = useCallback(() => {
    setStep((current) => {
      trackOnboardingStepComplete(current);
      const next = Math.min(current + 1, TOTAL_STEPS);
      if (next === TOTAL_STEPS) {
        trackResultPageReach();
      }
      return next;
    });
  }, []);

  useEffect(() => {
    trackOnboardingStepView(step);
  }, [step]);

  const prevStep = useCallback(() => {
    setStep((s) => Math.max(s - 1, 1));
  }, []);

  const canGoNext = canProceed(step, data);

  const value = useMemo(
    () => ({
      step,
      data,
      setStep,
      updateData,
      reset,
      nextStep,
      prevStep,
      canGoNext,
    }),
    [step, data, updateData, reset, nextStep, prevStep, canGoNext],
  );

  return (
    <OnboardingContext.Provider value={value}>
      {children}
    </OnboardingContext.Provider>
  );
}

export function useOnboarding() {
  const ctx = useContext(OnboardingContext);
  if (!ctx) {
    throw new Error("useOnboarding must be used within OnboardingProvider");
  }
  return ctx;
}
