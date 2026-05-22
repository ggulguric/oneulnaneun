type SealMascotProps = {
  size?: "sm" | "md" | "lg";
  className?: string;
};

const sizeMap = {
  sm: "h-16 w-16",
  md: "h-24 w-24",
  lg: "h-36 w-36",
};

/** 해달 마스코트 — 추후 일러스트/이미지로 교체 예정 */
export function SealMascot({ size = "md", className = "" }: SealMascotProps) {
  return (
    <div
      className={`relative flex items-center justify-center ${sizeMap[size]} ${className}`}
      aria-label="해달 캐릭터"
      role="img"
    >
      <div className="absolute inset-0 rounded-full bg-orange-soft shadow-card" />
      <svg
        viewBox="0 0 120 120"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="relative z-10 h-[85%] w-[85%]"
        aria-hidden
      >
        <ellipse cx="60" cy="72" rx="38" ry="32" fill="#FFB88C" />
        <ellipse cx="60" cy="78" rx="26" ry="20" fill="#FFF0E6" />
        <circle cx="60" cy="48" r="30" fill="#FFB88C" />
        <circle cx="48" cy="46" r="4" fill="#4A3728" />
        <circle cx="72" cy="46" r="4" fill="#4A3728" />
        <circle cx="49" cy="45" r="1.2" fill="#FFFCF7" />
        <circle cx="73" cy="45" r="1.2" fill="#FFFCF7" />
        <ellipse cx="60" cy="54" rx="5" ry="3.5" fill="#FF8C42" />
        <path
          d="M38 52 Q32 50 28 48 M38 56 Q30 56 26 56 M38 60 Q32 62 28 66"
          stroke="#4A3728"
          strokeWidth="1.5"
          strokeLinecap="round"
          fill="none"
          opacity="0.4"
        />
        <path
          d="M82 52 Q88 50 92 48 M82 56 Q90 56 94 56 M82 60 Q88 62 92 66"
          stroke="#4A3728"
          strokeWidth="1.5"
          strokeLinecap="round"
          fill="none"
          opacity="0.4"
        />
        <circle cx="42" cy="54" r="5" fill="#FF8C42" opacity="0.25" />
        <circle cx="78" cy="54" r="5" fill="#FF8C42" opacity="0.25" />
        <ellipse cx="22" cy="70" rx="8" ry="12" fill="#FF8C42" opacity="0.7" />
        <ellipse cx="98" cy="70" rx="8" ry="12" fill="#FF8C42" opacity="0.7" />
      </svg>
    </div>
  );
}
