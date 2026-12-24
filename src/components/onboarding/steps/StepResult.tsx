"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ReadingScoresPanel } from "@/components/onboarding/ReadingScores";
import { ScoreOtterWithBubble } from "@/components/otter/ScoreOtterWithBubble";
import type { AiReadingResponse } from "@/lib/ai/types";
import { trackResultPageView, trackShareClick } from "@/lib/analytics/events";
import { ShareToast } from "@/components/ui/ShareToast";
import { pickScoreOtterFromSeed } from "@/lib/otter/score-images";
import { loadReading, type SaveState } from "@/lib/reading-store";
import { useOnboarding } from "@/context/OnboardingContext";

function getShareUrl(): string {
  if (typeof window === "undefined") return "/";
  return `${window.location.origin}/`;
}

export function StepResult() {
  const router = useRouter();
  const { data, reset } = useOnboarding();
  const [reading, setReading] = useState<AiReadingResponse | null>(null);
  const [otterImageSrc, setOtterImageSrc] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [toastVisible, setToastVisible] = useState(false);
  const [toastKey, setToastKey] = useState(0);
  const [saveState, setSaveState] = useState<SaveState>("guest");

  const fetchReading = useCallback(async () => {
    setLoading(true);
    setError(null);

    try {
      const { reading: result, key, saveState } = await loadReading(data, async () => {
        const res = await fetch("/api/reading", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(data),
        });

        const json = (await res.json()) as {
          reading?: AiReadingResponse;
          error?: string;
        };

        if (!res.ok) {
          throw new Error(json.error ?? "리딩을 불러오지 못했어요.");
        }

        if (!json.reading) {
          throw new Error("응답 형식이 올바르지 않아요.");
        }

        return json.reading;
      });

      setReading(result);
      setSaveState(saveState);
      setOtterImageSrc(pickScoreOtterFromSeed(result.scores.전체, key));
      trackResultPageView();
    } catch (err) {
      setError(err instanceof Error ? err.message : "알 수 없는 오류가 발생했어요.");
    } finally {
      setLoading(false);
    }
  }, [data]);

  useEffect(() => {
    fetchReading();
  }, [fetchReading]);

  const handleShare = useCallback(async (location: "header" | "bottom_nav") => {
    try {
      await navigator.clipboard.writeText(getShareUrl());
      trackShareClick(location);
      setToastKey((k) => k + 1);
      setToastVisible(true);
      window.setTimeout(() => setToastVisible(false), 2000);
    } catch {
      setError("링크를 복사하지 못했어요. 다시 시도해줘.");
    }
  }, []);

  const handleRedo = () => {
    reset();
    router.push("/onboarding");
  };

  if (loading) {
    return (
      <div className="flex flex-1 flex-col items-center justify-center gap-6 py-16 text-center">
        <p className="text-sm text-brown-muted">
          꼬물해달이 오늘의 흐름을 읽고 있어요...
          <br />
          잠시만 기다려줘 🦦
        </p>
        <div
          className="h-8 w-8 animate-spin rounded-full border-2 border-salmon-soft border-t-salmon-dark"
          aria-hidden
        />
      </div>
    );
  }

  if (error || !reading) {
    return (
      <div className="flex flex-1 flex-col items-center justify-center gap-4 py-16 text-center">
        <p className="text-sm text-brown-muted">{error ?? "결과를 불러올 수 없어요."}</p>
        <button type="button" onClick={fetchReading} className="btn-primary max-w-xs">
          다시 시도
        </button>
        <button
          type="button"
          onClick={handleRedo}
          className="text-sm text-brown-light underline"
        >
          처음부터 다시하기
        </button>
      </div>
    );
  }

  return (
    <>
      <ShareToast key={toastKey} visible={toastVisible} />
      <div className="mb-4 flex items-center justify-between">
        <h2 className="font-display text-lg font-bold text-brown-text">
          오늘의 흐름 리딩
        </h2>
        <button
          type="button"
          onClick={() => handleShare("header")}
          className="flex h-10 w-10 items-center justify-center rounded-full text-brown-muted hover:bg-cream-200"
          aria-label="공유하기"
        >
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <path d="M4 12v8a2 2 0 002 2h12a2 2 0 002-2v-8M16 6l-4-4-4 4M12 2v13" />
          </svg>
        </button>
      </div>

      <article className="flex-1 space-y-5 overflow-y-auto pb-4">
        <h3 className="font-display text-xl font-bold leading-snug text-salmon-dark">
          {reading.title}
        </h3>

        <p className="text-sm leading-relaxed text-brown-muted whitespace-pre-line">
          {reading.reading}
        </p>

        {otterImageSrc && reading.bubble && (
          <ScoreOtterWithBubble
            overallScore={reading.scores.전체}
            bubble={reading.bubble}
            imageSrc={otterImageSrc}
          />
        )}

        <ReadingScoresPanel scores={reading.scores} />

        <p className="text-center text-xs text-brown-light">
          {saveState === "saved" && "이 풀이는 내 기록에 저장돼요. 기록보기에서 삭제할 수 있어요."}
          {saveState === "failed" && "이번 풀이는 기록에 저장하지 못했어요."}
          {saveState === "guest" && "로그인하면 풀이가 기록에 저장돼요."}
        </p>
      </article>

      <nav className="grid grid-cols-4 gap-2 border-t border-cream-200 pt-4 safe-bottom">
        <NavItem icon="🔄" label="다시하기" onClick={handleRedo} />
        <NavItem icon="📖" label="기록보기" onClick={() => router.push("/history")} />
        <NavItem
          icon="📤"
          label="공유하기"
          onClick={() => handleShare("bottom_nav")}
        />
        <Link
          href="/"
          className="flex flex-col items-center gap-1 rounded-card py-2 text-xs text-brown-muted transition-colors hover:bg-cream-200"
        >
          <span className="text-lg">🏠</span>
          <span>홈으로</span>
        </Link>
      </nav>
    </>
  );
}

function NavItem({
  icon,
  label,
  onClick,
  disabled,
}: {
  icon: string;
  label: string;
  onClick?: () => void;
  disabled?: boolean;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className="flex flex-col items-center gap-1 rounded-card py-2 text-xs text-brown-muted transition-colors hover:bg-cream-200 disabled:opacity-40"
    >
      <span className="text-lg">{icon}</span>
      <span>{label}</span>
    </button>
  );
}
