export type ReadingScores = {
  전체: number;
  연애: number;
  대인관계: number;
  재물일: number;
  건강: number;
};

export type AiReadingResponse = {
  title: string;
  reading: string;
  one_line: string;
  tip: string;
  bubble: string;
  scores: ReadingScores;
};
