import Image from "next/image";
import { SCORE_OTTER_IMAGES } from "@/lib/otter/score-images";

export type OtterPose =
  | "wave"
  | "expect"
  | "heart"
  | "rest"
  | "think"
  | "cozy";

type OtterMascotProps = {
  pose?: OtterPose;
  className?: string;
  size?: "sm" | "md" | "lg";
};

const sizes = { sm: 80, md: 120, lg: 160 };

/** score_ 접두사 이미지만 사용 (cozy.png 등 레거시 파일 미사용) */
const POSE_IMAGES: Record<OtterPose, string> = {
  wave: SCORE_OTTER_IMAGES["85plus"][0],
  expect: SCORE_OTTER_IMAGES["75_84"][0],
  heart: SCORE_OTTER_IMAGES["75_84"][1],
  think: SCORE_OTTER_IMAGES["60_74"][0],
  rest: SCORE_OTTER_IMAGES["60_74"][1],
  cozy: SCORE_OTTER_IMAGES["85plus"][1],
};

export function OtterMascot({
  pose = "cozy",
  className = "",
  size = "md",
}: OtterMascotProps) {
  const px = sizes[size];
  const src = POSE_IMAGES[pose];

  return (
    <div
      className={`relative flex items-end justify-center bg-transparent ${className}`}
      style={{ width: px, height: px }}
      role="img"
      aria-label="꼬물해달 캐릭터"
    >
      <Image
        src={src}
        alt=""
        fill
        sizes={`${px}px`}
        className="object-contain object-bottom mix-blend-multiply select-none"
        priority={pose === "cozy"}
      />
    </div>
  );
}
