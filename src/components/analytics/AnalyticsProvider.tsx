"use client";

import { Suspense } from "react";
import { PageViewTracker } from "./PageViewTracker";

export function AnalyticsProvider({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Suspense fallback={null}>
        <PageViewTracker />
      </Suspense>
      {children}
    </>
  );
}
