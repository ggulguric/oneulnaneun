import type { ReadingScores } from "@/lib/ai/types";

const SCORE_ITEMS: { key: keyof ReadingScores; label: string }[] = [
  { key: "전체", label: "전체" },
  { key: "연애", label: "연애" },
  { key: "대인관계", label: "대인관계" },
  { key: "재물일", label: "재물" },
  { key: "건강", label: "건강" },
];

function ScoreRow({ label, value }: { label: string; value: number }) {
  return (
    <div>
      <div className="mb-1 flex justify-between text-xs">
        <span className="text-brown-muted">{label}</span>
        <span className="font-semibold text-brown-text">{value}</span>
      </div>
      <div className="h-2 overflow-hidden rounded-pill bg-cream-200">
        <div
          className="h-full rounded-pill bg-salmon-dark transition-all"
          style={{ width: `${value}%` }}
        />
      </div>
    </div>
  );
}

export function ReadingScoresPanel({ scores }: { scores: ReadingScores }) {
  return (
    <div className="card-surface space-y-3 p-4">
      <p className="text-xs font-semibold text-salmon-dark">오늘의 흐름 점수</p>
      <div className="space-y-2.5">
        {SCORE_ITEMS.map(({ key, label }) => (
          <ScoreRow key={key} label={label} value={scores[key]} />
        ))}
      </div>
    </div>
  );
}
