import Image from "next/image";

type OnboardingOtterProps = {
  src: string;
  width: number;
  height: number;
  alt?: string;
  className?: string;
  priority?: boolean;
};

/** 테두리·박스 없이 투명 배경으로 표시 */
export function OnboardingOtter({
  src,
  width,
  height,
  alt = "꼬물해달",
  className = "",
  priority = false,
}: OnboardingOtterProps) {
  return (
    <Image
      src={src}
      alt={alt}
      width={width}
      height={height}
      className={`object-contain mix-blend-multiply select-none ${className}`}
      priority={priority}
    />
  );
}

type OnboardingOtterCornerProps = {
  src: string;
  size?: number;
  className?: string;
};

/** 스텝 콘텐츠 오른쪽 아래 장식 */
export function OnboardingOtterCorner({
  src,
  size = 132,
  className = "",
}: OnboardingOtterCornerProps) {
  return (
    <div
      className={`pointer-events-none absolute bottom-0 right-0 z-0 translate-x-1 translate-y-1 ${className}`}
      aria-hidden
    >
      <OnboardingOtter src={src} width={size} height={size} />
    </div>
  );
}
