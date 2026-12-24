import type { AiReadingResponse } from "@/lib/ai/types";
import type { OnboardingData } from "@/lib/onboarding/types";
import { getOrCreateReading, readingCacheKey } from "@/lib/reading-cache";
import { createClient } from "@/lib/supabase/client";

/** 조건을 그대로 저장하지 않도록 짧은 식별값으로 바꿈 (암호화는 아님) */
function shortHash(value: string): string {
  return [2166136261, 3141592653]
    .map((seed) => {
      let hash = seed;
      for (let i = 0; i < value.length; i++) {
        hash ^= value.charCodeAt(i);
        hash = Math.imul(hash, 16777619);
      }
      return (hash >>> 0).toString(16).padStart(8, "0");
    })
    .join("");
}

export type SaveState = "guest" | "saved" | "failed";

/** 로그인 상태면 DB 기록을 먼저 찾고, 없으면 만들어서 저장 */
export async function loadReading(
  data: OnboardingData,
  create: () => Promise<AiReadingResponse>,
): Promise<{ reading: AiReadingResponse; key: string; saveState: SaveState }> {
  const key = readingCacheKey(data);
  const supabase = createClient();
  const { data: auth } = await supabase.auth.getSession();

  if (!auth.session) {
    return { reading: await getOrCreateReading(key, create), key, saveState: "guest" };
  }

  // 계정별로 저장 공간을 분리
  const userKey = `${key}|${auth.session.user.id}`;
  const inputKey = shortHash(key);
  const find = () =>
    supabase.from("readings").select("reading").eq("input_key", inputKey).maybeSingle();

  const existing = await find();
  if (existing.data) {
    return { reading: existing.data.reading as AiReadingResponse, key, saveState: "saved" };
  }

  const reading = await getOrCreateReading(userKey, create);
  const { error } = await supabase.from("readings").insert({
    reading_date: key.split(":")[2],
    input_key: inputKey,
    // 일정 제목은 저장하지 않고 카테고리만 저장
    schedule: [...new Set(data.events.map((e) => e.category))].join(",") || null,
    reading,
  });

  if (!error) return { reading, key, saveState: "saved" };

  // 이미 저장돼 있으면(중복) 먼저 저장된 결과를 사용
  if (error.code === "23505") {
    const first = await find();
    if (first.data) {
      return { reading: first.data.reading as AiReadingResponse, key, saveState: "saved" };
    }
  }
  return { reading, key, saveState: "failed" };
}
