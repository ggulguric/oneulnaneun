"use client";

import { useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { classifyByRules, normalizeTitle } from "@/lib/schedule/rules";
import {
  CATEGORY_LABELS,
  MAX_TITLE,
  isCategoryId,
  type CategoryId,
} from "@/lib/schedule/types";

type Result = {
  title: string;
  category: CategoryId;
  confident: boolean;
  source: string;
  userId: string | null;
  hasRule: boolean;
};

async function titleKey(userId: string, title: string) {
  const bytes = new TextEncoder().encode(
    userId + ":" + normalizeTitle(title)
  );
  const hash = await crypto.subtle.digest("SHA-256", bytes);
  return Array.from(new Uint8Array(hash))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

export function ScheduleClassificationTest() {
  const [supabase] = useState(() => createClient());
  const [title, setTitle] = useState("");
  const [result, setResult] = useState<Result | null>(null);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");

  async function classify() {
    const text = title.trim();
    if (!text || busy) return;

    setBusy(true);
    setMessage("");
    setResult(null);

    try {
      const { data, error } = await supabase.auth.getUser();

      if (error && error.name !== "AuthSessionMissingError") {
        throw error;
      }

      const userId = data.user?.id ?? null;
      const base = { title: text, userId, hasRule: false };

      if (userId) {
        const key = await titleKey(userId, text);

        const { data: rule, error: ruleError } = await supabase
          .from("schedule_rules")
          .select("category")
          .eq("user_id", userId)
          .eq("title_key", key)
          .maybeSingle();

        if (ruleError) throw ruleError;

        if (rule && isCategoryId(rule.category)) {
          setResult({
            ...base,
            category: rule.category,
            confident: true,
            source: "저장된 분류",
            hasRule: true,
          });
          return;
        }
      }

      const byRule = classifyByRules(text);

      if (byRule) {
        setResult({
          ...base,
          category: byRule,
          confident: true,
          source: "키워드 자동 분류",
        });
        return;
      }

      try {
        const { data: sessionData } =
          await supabase.auth.getSession();

        const token = sessionData.session?.access_token;

        if (!token) throw new Error("Login required");

        const response = await fetch("/api/classify", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: "Bearer " + token,
          },
          body: JSON.stringify({ title: text }),
        });

        if (!response.ok) throw new Error("AI error");

        const ai = await response.json();

        setResult({
          ...base,
          category: isCategoryId(ai.category) ? ai.category : "other",
          confident: isCategoryId(ai.category) && ai.confident === true,
          source: "Claude AI 분류",
        });
      } catch {
        setResult({
          ...base,
          category: "other",
          confident: false,
          source: "AI 분류 실패",
        });
        setMessage("AI 분류에 실패했어요. 직접 선택할 수 있어요.");
      }
    } catch {
      setMessage("분류 정보를 불러오지 못했어요. 다시 시도해 주세요.");
    } finally {
      setBusy(false);
    }
  }

  async function remember(remove = false) {
    if (!result?.userId || busy) return;

    setBusy(true);
    setMessage("");

    try {
      const { data, error: authError } = await supabase.auth.getUser();
      if (authError || data.user?.id !== result.userId) {
        throw new Error("로그인 상태가 변경되었어요.");
      }

      const key = await titleKey(result.userId, result.title);

      const { error } = remove
        ? await supabase.from("schedule_rules").delete()
            .eq("user_id", result.userId)
            .eq("title_key", key)
        : await supabase.from("schedule_rules").upsert({
            user_id: result.userId,
            title_key: key,
            category: result.category,
          }, { onConflict: "user_id,title_key" });

      if (error) throw error;

      setResult({ ...result, hasRule: !remove });

      setMessage(remove
        ? "저장했던 분류를 삭제했어요."
        : "앞으로 이 일정을 기억할게!");
    } catch {
      setMessage("저장 또는 삭제에 실패했어요.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <section className="mt-6 space-y-3 rounded-2xl border bg-white/70 p-4">
      <h3 className="text-sm font-bold">일정 자동 분류 테스트</h3>

      <input
        aria-label="테스트 일정 제목"
        value={title}
        maxLength={MAX_TITLE}
        disabled={busy}
        onChange={(e) => {
          setTitle(e.target.value);
          setResult(null);
          setMessage("");
        }}
        placeholder="예: 민지, 필라테스, 줌 미팅"
        className="w-full rounded-xl border bg-white p-3 text-sm"
      />

      <p className="text-xs text-brown-muted">
        기억된 분류나 키워드가 없으면 제목을 Claude에 보내 분류해요.
        테스트용 일정만 입력해 주세요.
      </p>

      <button
        type="button"
        disabled={busy || !title.trim()}
        onClick={classify}
        className="btn-primary w-full disabled:opacity-40"
      >
        {busy ? "잠시만 기다려줘" : "자동 분류하기"}
      </button>

      {result && (
        <div className="space-y-3">
          <p className="text-xs">
            {result.source} · {result.confident
              ? "분류 완료"
              : "직접 확인 필요"}
          </p>

          <select
            aria-label="일정 분류"
            value={result.category}
            disabled={busy}
            onChange={(e) => {
              const category = e.target.value;
              if (isCategoryId(category)) {
                setResult({
                  ...result,
                  category,
                  confident: true,
                });
                setMessage("");
              }
            }}
            className="w-full rounded-xl border bg-white p-3 text-sm"
          >
            {Object.entries(CATEGORY_LABELS).map(([id, label]) => (
              <option key={id} value={id}>{label}</option>
            ))}
          </select>

          <button
            type="button"
            disabled={busy || !result.userId}
            onClick={() => remember()}
            className="btn-outline w-full disabled:opacity-40"
          >
            앞으로 기억하기
          </button>

          {result.hasRule && (
            <button
              type="button"
              disabled={busy}
              onClick={() => remember(true)}
              className="w-full text-xs underline"
            >
              기억한 분류 삭제
            </button>
          )}

          {!result.userId && (
            <p className="text-xs">로그인하면 분류를 기억할 수 있어요.</p>
          )}
        </div>
      )}

      {message && <p role="status" className="text-xs">{message}</p>}
    </section>
  );
}
