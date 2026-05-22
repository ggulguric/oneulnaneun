"use client";

import { useRouter } from "next/navigation";
import { TOTAL_STEPS } from "@/lib/onboarding/constants";

type StepHeaderProps = {
  step: number;
  onBack?: () => void;
};

export function StepHeader({ step, onBack }: StepHeaderProps) {
  const router = useRouter();
  const progress = (step / TOTAL_STEPS) * 100;

  const handleBack = () => {
    if (onBack) {
      onBack();
    } else {
      router.push("/");
    }
  };

  return (
    <header className="mb-6">
      <div className="mb-4 flex items-center justify-between">
        <button
          type="button"
          onClick={handleBack}
          className="flex h-10 w-10 items-center justify-center rounded-full text-brown-text transition-colors hover:bg-cream-200"
          aria-label="뒤로 가기"
        >
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M15 18l-6-6 6-6" />
          </svg>
        </button>
        <span className="text-sm font-medium text-brown-muted">
          {step}/{TOTAL_STEPS}
        </span>
        <div className="w-10" aria-hidden />
      </div>
      <div className="h-1 overflow-hidden rounded-pill bg-cream-200">
        <div
          className="h-full rounded-pill bg-salmon-dark transition-all duration-300"
          style={{ width: `${progress}%` }}
        />
      </div>
    </header>
  );
}
