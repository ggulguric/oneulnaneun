import type { AiReadingResponse } from "./types";

export function parseAiReadingResponse(text: string): Omit<AiReadingResponse, "scores"> {
  const trimmed = text.trim();
  const jsonMatch = trimmed.match(/\{[\s\S]*\}/);
  if (!jsonMatch) {
    throw new Error("AI 응답에서 JSON을 찾을 수 없습니다.");
  }

  const parsed = JSON.parse(jsonMatch[0]) as Record<string, unknown>;

  const title = String(parsed.title ?? "").trim();
  const reading = String(parsed.reading ?? "").trim();
  const bubble = String(parsed.bubble ?? "").trim();

  if (!title || !reading || !bubble) {
    throw new Error("AI 응답 필드가 비어 있습니다.");
  }

  return {
    title,
    reading,
    one_line: "",
    tip: "",
    bubble: bubble.slice(0, 32),
  };
}
