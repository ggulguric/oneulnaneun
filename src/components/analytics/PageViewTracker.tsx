"use client";

import { usePathname, useSearchParams } from "next/navigation";
import { useEffect } from "react";
import { isGaEnabled, trackPageView } from "@/lib/analytics/gtag";

/** App Router 페이지 이동 시 GA4 page_view 전송 */
export function PageViewTracker() {
  const pathname = usePathname();
  const searchParams = useSearchParams();

  useEffect(() => {
    if (!isGaEnabled()) return;
    const query = searchParams.toString();
    const url = query ? `${pathname}?${query}` : pathname;
    trackPageView(url, document.title);
  }, [pathname, searchParams]);

  return null;
}
