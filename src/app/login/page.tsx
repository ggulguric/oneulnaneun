"use client";

import Link from "next/link";
import { useEffect, useState, type FormEvent } from "react";
import { createClient } from "@/lib/supabase/client";

export default function LoginPage() {
  const [supabase] = useState(() => createClient());
  const [mode, setMode] = useState<"login" | "signup">("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [userEmail, setUserEmail] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (new URLSearchParams(window.location.search).get("mode") === "signup") {
      setMode("signup");
    }
    if (new URLSearchParams(window.location.search).has("oauth_error")) {
      setMessage("소셜 로그인에 실패했어요. 다시 시도해 주세요.");
    }
    supabase.auth.getUser().then(({ data }) => {
      setUserEmail(data.user ? (data.user.email || "소셜 계정") : "");
    });
  }, [supabase]);

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    try {
      if (mode === "signup") {
        const { data, error } = await supabase.auth.signUp({
          email,
          password,
          options: {
            emailRedirectTo: window.location.origin + "/login"
          }
        });

        if (error) throw error;

        if (data.session) {
          setUserEmail(data.user?.email ?? email);
        } else {
          setMessage("인증 이메일을 확인한 뒤 로그인해 주세요.");
        }
      } else {
        const { data, error } = await supabase.auth.signInWithPassword({
          email,
          password
        });

        if (error) throw error;
        setUserEmail(data.user?.email ?? email);
      }
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "다시 시도해 주세요.");
    } finally {
      setLoading(false);
    }
  }

  async function socialLogin(provider: "google" | "kakao") {
    setLoading(true);
    setMessage("");
    try {
      const { error } = await supabase.auth.signInWithOAuth({
        provider,
        options: {
          redirectTo: window.location.origin + "/auth/callback"
        }
      });
      if (error) throw error;
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "다시 시도해 주세요.");
      setLoading(false);
    }
  }

  async function logout() {
    const { error } = await supabase.auth.signOut();
    if (error) {
      setMessage(error.message);
      return;
    }
    setUserEmail("");
    setPassword("");
    setMessage("");
  }

  return (
    <main className="flex min-h-dvh items-center justify-center p-6 bg-[#FAF5ED] text-[#51443B]">
      <div className="w-full max-w-sm rounded-3xl bg-white p-7 shadow-sm">
        <h1 className="text-center text-2xl font-bold">
          오늘나는 🦦
        </h1>

        {userEmail ? (
          <div className="mt-6 space-y-4 text-center">
            <p>로그인 성공!</p>
            <p className="text-sm break-all">{userEmail}</p>
            <a href="/onboarding" className="block rounded-xl bg-[#C58F83] p-3 text-white">
              오늘의 운세 시작하기
            </a>
            <button onClick={logout} className="text-sm underline">
              로그아웃
            </button>
          </div>
        ) : (
          <>
            <p className="mt-3 text-center text-sm">
              나를 더 잘 아는 오늘의 운세
            </p>

            <div className="mt-6 space-y-3">
              <button
                type="button"
                disabled={loading}
                onClick={() => socialLogin("google")}
                className="w-full rounded-xl border bg-white p-3 font-medium disabled:opacity-50"
              >
                Google로 계속하기
              </button>
              <button
                type="button"
                disabled={loading}
                onClick={() => socialLogin("kakao")}
                className="w-full rounded-xl bg-[#FEE500] p-3 font-medium text-[#392020] disabled:opacity-50"
              >
                카카오로 계속하기
              </button>
            </div>

            <p className="mt-5 text-center text-xs text-gray-400">
              또는 이메일로 로그인
            </p>

            <form onSubmit={submit} className="mt-6 space-y-3">
              <input
                type="email"
                aria-label="이메일"
                placeholder="이메일"
                autoComplete="email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                required
                className="w-full rounded-xl border p-3"
              />
              <input
                type="password"
                aria-label="비밀번호"
                placeholder="비밀번호"
                autoComplete={mode === "signup" ? "new-password" : "current-password"}
                value={password}
                onChange={e => setPassword(e.target.value)}
                minLength={6}
                required
                className="w-full rounded-xl border p-3"
              />
              <button type="submit" disabled={loading}
                className="w-full rounded-xl bg-[#C58F83] p-3 text-white disabled:opacity-50">
                {loading ? "잠시만 기다려 주세요" : mode === "login" ? "로그인" : "회원가입"}
              </button>
            </form>

            <button
              onClick={() => {
                setMode(mode === "login" ? "signup" : "login");
                setMessage("");
              }}
              className="mt-5 w-full text-center text-sm underline"
            >
              {mode === "login" ? "처음이신가요? 회원가입" : "이미 계정이 있어요"}
            </button>
          </>
        )}

        {message && (
          <p role="status" className="mt-4 text-center text-sm">{message}</p>
        )}

        <Link href="/" className="mt-5 block text-center text-xs underline">
          처음 화면으로 돌아가기
        </Link>
      </div>
    </main>
  );
}
