import type { AiReadingResponse } from "@/lib/ai/types";
import type { OnboardingData } from "@/lib/onboarding/types";

/** 지시문(프롬프트)을 바꾸면 숫자를 올려서 예전 저장 결과를 무시 */
const VERSION = "v6";
const PREFIX = "oneul-reading";

function todayKst(): string {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Seoul" }).format(new Date());
}

export function readingCacheKey(data: OnboardingData): string {
  const conditions = [
    data.birthdate,
    data.gender,
    JSON.stringify(data.events.map((e) => [e.time, e.title, e.category]).sort()),
    data.condition,
    data.bodyState,
  ].join("|");
  return `${PREFIX}:${VERSION}:${todayKst()}:${conditions}`;
}

const pending = new Map<string, Promise<AiReadingResponse>>();

/** 같은 날 + 같은 조건이면 저장해 둔 결과를 반환 (이 브라우저에만 저장) */
export async function getOrCreateReading(
  key: string,
  create: () => Promise<AiReadingResponse>,
): Promise<AiReadingResponse> {
  try {
    const saved = window.localStorage.getItem(key);
    if (saved) return JSON.parse(saved) as AiReadingResponse;
  } catch {
    // 저장소를 못 쓰는 환경이면 새로 생성
  }

  // 동시에 두 번 요청되어도 API는 한 번만 호출
  let request = pending.get(key);
  if (!request) {
    request = create()
      .then((reading) => {
        try {
          // 지난 날짜의 기록은 지움
          const today = `${PREFIX}:${VERSION}:${todayKst()}:`;
          Object.keys(window.localStorage)
            .filter((k) => k.startsWith(`${PREFIX}:`) && !k.startsWith(today))
            .forEach((k) => window.localStorage.removeItem(k));
          window.localStorage.setItem(key, JSON.stringify(reading));
        } catch {
          // 저장 실패해도 결과는 보여줌
        }
        return reading;
      })
      .finally(() => pending.delete(key));
    pending.set(key, request);
  }
  return request;
}
