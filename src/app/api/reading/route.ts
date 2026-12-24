import Anthropic from "@anthropic-ai/sdk";
import { NextResponse } from "next/server";
import { buildUserPrompt } from "@/lib/ai/build-user-prompt";
import { parseAiReadingResponse } from "@/lib/ai/parse-response";
import { SYSTEM_PROMPT } from "@/lib/ai/system-prompt";
import { calculateDailyScores } from "@/lib/fortune/calculateScores";
import type { OnboardingData } from "@/lib/onboarding/types";
import { isCategoryId, MAX_EVENTS } from "@/lib/schedule/types";

const MODEL = "claude-sonnet-5-6";

function isValidOnboardingData(body: unknown): body is OnboardingData {
  if (!body || typeof body !== "object") return false;
  const d = body as OnboardingData;
  return (
    typeof d.birthdate === "string" &&
    d.birthdate.length > 0 &&
    Array.isArray(d.events) &&
    d.events.length <= MAX_EVENTS &&
    d.events.every(
      (e) => typeof e?.title === "string" && typeof e.time === "string" && isCategoryId(e.category),
    ) &&
    d.gender !== null &&
    d.condition !== null &&
    typeof d.condition === "number" &&
    d.condition >= 1 &&
    d.condition <= 5
  );
}

export async function POST(request: Request) {
  const apiKey = process.env.ANTHROPIC_API_KEY;
  if (!apiKey) {
    return NextResponse.json(
      { error: "ANTHROPIC_API_KEY가 설정되지 않았습니다." },
      { status: 500 },
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "잘못된 요청입니다." }, { status: 400 });
  }

  if (!isValidOnboardingData(body)) {
    return NextResponse.json(
      { error: "온보딩 정보가 완전하지 않습니다." },
      { status: 400 },
    );
  }

  if (body.gender === "female" && body.bodyState === null) {
    return NextResponse.json(
      { error: "몸 상태 정보가 필요합니다." },
      { status: 400 },
    );
  }

  const scores = calculateDailyScores(body.birthdate);
  const userPrompt = buildUserPrompt(body, scores);

  try {
    const client = new Anthropic({ apiKey });
    const message = await client.messages.create({
      model: MODEL,
      max_tokens: 4096,
      system: SYSTEM_PROMPT,
      messages: [{ role: "user", content: userPrompt }],
    });

    const textBlock = message.content.find((block) => block.type === "text");
    if (!textBlock || textBlock.type !== "text") {
      throw new Error("텍스트 응답이 없습니다.");
    }

    const parsed = parseAiReadingResponse(textBlock.text);

    const reading = { ...parsed, scores };

    return NextResponse.json({ reading });
  } catch (err) {
    console.error("[reading API]", err);
    const message =
      err instanceof Error ? err.message : "리딩 생성에 실패했습니다.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
