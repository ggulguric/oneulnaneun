"use client";

type ShareToastProps = {
  visible: boolean;
};

export function ShareToast({ visible }: ShareToastProps) {
  if (!visible) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="pointer-events-none fixed bottom-24 left-1/2 z-50 w-[calc(100%-2rem)] max-w-sm -translate-x-1/2 px-1"
    >
      <p className="animate-share-toast rounded-2xl border border-salmon-dark/25 bg-cream-50 px-5 py-3.5 text-center text-sm leading-snug shadow-soft">
        <span className="font-semibold text-salmon-dark">
          링크 복사됐어! 카톡에 붙여넣기 해봐
        </span>
        <span className="text-brown-muted"> 🦦</span>
      </p>
    </div>
  );
}
