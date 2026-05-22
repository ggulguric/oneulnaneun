"use client";

import Image from "next/image";
import { useMemo } from "react";
import { pickRandomScoreOtter } from "@/lib/otter/score-images";

type ScoreOtterWithBubbleProps = {
  overallScore: number;
  bubble: string;
  imageSrc?: string;
  className?: string;
};

export function ScoreOtterWithBubble({
  overallScore,
  bubble,
  imageSrc: imageSrcProp,
  className = "",
}: ScoreOtterWithBubbleProps) {
  const imageSrc = useMemo(
    () => imageSrcProp ?? pickRandomScoreOtter(overallScore),
    [imageSrcProp, overallScore],
  );

  return (
    <div
      className={`mx-auto flex w-full max-w-[280px] flex-col items-center gap-0 m-0 bg-transparent p-0 ${className}`}
    >
      {bubble ? (
        <div className="relative z-10 m-0 flex w-full justify-center p-0">
          <div className="relative m-0 p-0">
            <p className="m-0 rounded-2xl border border-cream-200/90 bg-cream-50 px-5 py-3.5 text-center text-base font-bold leading-snug text-brown-text">
              {bubble}
            </p>
            <span
              className="absolute bottom-0 left-1/2 z-10 m-0 h-3 w-3 -translate-x-1/2 translate-y-1/2 rotate-45 border-b border-r border-cream-200/90 bg-cream-50 p-0"
              aria-hidden
            />
          </div>
        </div>
      ) : null}

      <div className="relative m-0 -mt-1.5 aspect-[4/3] w-full bg-transparent p-0">
        <Image
          src={imageSrc}
          alt="꼬물해달"
          fill
          sizes="280px"
          className="object-contain object-bottom mix-blend-multiply"
          priority
        />
      </div>
    </div>
  );
}
