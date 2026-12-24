"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";

export function HomeAccountLinks() {
  const [supabase] = useState(() => createClient());
  const [signedIn, setSignedIn] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const { data } = supabase.auth.onAuthStateChange((_event, session) => {
      setSignedIn(Boolean(session?.user));
      setLoading(false);
    });
    return () => data.subscription.unsubscribe();
  }, [supabase]);

  async function logout() {
    setError("");
    const { error } = await supabase.auth.signOut();

    if (error) {
      setError("로그아웃하지 못했어요. 다시 시도해 주세요.");
      return;
    }

    try {
      Object.keys(window.localStorage)
        .filter(key => key.startsWith("oneul-reading:"))
        .forEach(key => window.localStorage.removeItem(key));
    } catch {}

    setSignedIn(false);
  }

  return (
    <div className="min-h-5 text-center text-xs text-brown-light">
      {loading ? null : signedIn ? (
        <>
          <Link href="/history" className="hover:underline">기록보기</Link>
          {" / "}
          <Link href="/login" className="hover:underline">내 계정</Link>
          {" / "}
          <button type="button" onClick={logout} className="hover:underline">
            로그아웃
          </button>
        </>
      ) : (
        <>
          <Link href="/login" className="hover:underline">로그인</Link>
          {" / "}
          <Link href="/login?mode=signup" className="hover:underline">회원가입</Link>
        </>
      )}
      {error && <p role="alert">{error}</p>}
    </div>
  );
}
