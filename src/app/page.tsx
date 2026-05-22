import Link from "next/link";
import { OnboardingOtter } from "@/components/otter/OnboardingOtter";
import { ONBOARDING_OTTER_IMAGES } from "@/lib/otter/onboarding-images";

export default function Home() {
  return (
    <main className="mx-auto flex min-h-dvh w-full max-w-md flex-col px-6 pb-10 pt-12">
      <header className="text-center">
        <p className="font-display text-sm italic text-brown-light">
          little otter&apos;s daily life
        </p>
        <h1 className="mt-2 font-display text-[1.65rem] font-bold leading-tight text-brown-text">
          꼬물해달의 오늘 하루 ♡
        </h1>
        <p className="mt-4 text-sm leading-relaxed text-brown-muted">
          오늘의 일정과 컨디션을 들려줘!
          <br />
          나만의 흐름을 읽어줄게 🦦✨
        </p>
      </header>

      <div className="flex flex-1 flex-col items-center justify-center py-6">
        <OnboardingOtter
          src={ONBOARDING_OTTER_IMAGES.home}
          width={280}
          height={280}
          priority
          className="mx-auto"
        />
      </div>

      <div className="space-y-4">
        <Link href="/onboarding" className="btn-primary block text-center no-underline">
          오늘의 흐름 시작하기
        </Link>
        <p className="text-center text-xs text-brown-light">
          <button type="button" className="underline-offset-2 hover:underline">
            로그인
          </button>
          {" / "}
          <button type="button" className="underline-offset-2 hover:underline">
            회원가입
          </button>
        </p>
      </div>
    </main>
  );
}
