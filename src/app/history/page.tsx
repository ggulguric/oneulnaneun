"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ReadingScoresPanel } from "@/components/onboarding/ReadingScores";
import type { AiReadingResponse } from "@/lib/ai/types";
import { CATEGORY_LABELS, isCategoryId } from "@/lib/schedule/types";
import { createClient } from "@/lib/supabase/client";

type Row = {
  id: string;
  reading_date: string;
  schedule: string | null;
  reading: AiReadingResponse;
};

function clearBrowserCache() {
  try {
    Object.keys(window.localStorage)
      .filter((key) => key.startsWith("oneul-reading:"))
      .forEach((key) => window.localStorage.removeItem(key));
  } catch {}
}

export default function HistoryPage() {
  const [rows, setRows] = useState<Row[]>([]);
  const [status, setStatus] = useState<"loading" | "guest" | "ready" | "error">("loading");
  const [message, setMessage] = useState("");

  useEffect(() => {
    async function load() {
      const supabase = createClient();
      const { data: auth } = await supabase.auth.getSession();
      if (!auth.session) return setStatus("guest");
      const { data, error } = await supabase
        .from("readings")
        .select("id,reading_date,schedule,reading")
        .order("reading_date", { ascending: false })
        .order("created_at", { ascending: false })
        .limit(60);
      if (error) return setStatus("error");
      setRows(data as Row[]);
      setStatus("ready");
    }
    void load();
  }, []);

  async function remove(id: string) {
    if (!window.confirm("이 기록을 삭제할까요? 되돌릴 수 없어요.")) return;
    setMessage("");
    const { error } = await createClient().from("readings").delete().eq("id", id);
    if (error) return setMessage("삭제하지 못했어요. 다시 시도해 주세요.");
    clearBrowserCache();
    setRows((prev) => prev.filter((row) => row.id !== id));
  }

  return (
    <main className="mx-auto min-h-dvh w-full max-w-md px-6 py-10">
      <div className="mb-6 flex items-center justify-between">
        <h1 className="font-display text-xl font-bold text-brown-text">운세 기록</h1>
        <Link href="/" className="text-sm text-brown-light underline">홈으로</Link>
      </div>

      {message && <p role="alert" className="mb-3 text-sm text-brown-muted">{message}</p>}
      {status === "loading" && <p className="text-sm text-brown-muted">기록을 불러오고 있어요...</p>}
      {status === "error" && <p className="text-sm text-brown-muted">기록을 불러오지 못했어요.</p>}
      {status === "guest" && (
        <p className="text-sm text-brown-muted">
          기록은 <Link href="/login" className="underline">로그인</Link> 후에 볼 수 있어요.
        </p>
      )}
      {status === "ready" && rows.length === 0 && (
        <p className="text-sm text-brown-muted">아직 저장된 기록이 없어요.</p>
      )}

      <ul className="space-y-3">
        {rows.map((row) => (
          <li key={row.id} className="rounded-card-lg border border-cream-200 bg-white p-4 shadow-soft">
            <details>
              <summary className="cursor-pointer">
                <span className="text-xs text-brown-light">
                  {row.reading_date}
                  {row.schedule?.split(",").filter(isCategoryId).map((id) => ` · ${CATEGORY_LABELS[id]}`).join("")}
                </span>
                <span className="mt-1 block text-sm font-bold text-brown-text">{row.reading.title}</span>
              </summary>
              <div className="mt-3 space-y-3">
                <p className="whitespace-pre-line text-sm leading-relaxed text-brown-muted">
                  {row.reading.reading}
                </p>
                <p className="text-sm text-salmon-dark">🦦 {row.reading.bubble}</p>
                <ReadingScoresPanel scores={row.reading.scores} />
                <button type="button" onClick={() => remove(row.id)} className="text-xs text-brown-light underline">
                  이 기록 삭제
                </button>
              </div>
            </details>
          </li>
        ))}
      </ul>
    </main>
  );
}
