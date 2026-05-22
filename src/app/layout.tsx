import type { Metadata, Viewport } from "next";
import { Gowun_Dodum, Noto_Sans_KR } from "next/font/google";
import { AnalyticsProvider } from "@/components/analytics/AnalyticsProvider";
import { GoogleAnalytics } from "@/components/analytics/GoogleAnalytics";
import "./globals.css";

const notoSansKr = Noto_Sans_KR({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-noto",
  display: "swap",
});

const gowunDodum = Gowun_Dodum({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-gowun",
  display: "swap",
});

export const metadata: Metadata = {
  title: "꼬물해달의 오늘 하루",
  description: "오늘의 일정과 컨디션을 들려주면, 해달이 나만의 흐름을 읽어줘요",
  applicationName: "꼬물해달의 오늘 하루",
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "꼬물해달",
  },
  formatDetection: {
    telephone: false,
  },
  manifest: "/manifest.json",
  icons: {
    icon: "/icons/icon.svg",
    apple: "/icons/icon.svg",
  },
};

export const viewport: Viewport = {
  themeColor: "#D99A8F",
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  viewportFit: "cover",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko" className={`${notoSansKr.variable} ${gowunDodum.variable}`}>
      <body className="font-sans safe-bottom">
        <GoogleAnalytics />
        <AnalyticsProvider>{children}</AnalyticsProvider>
      </body>
    </html>
  );
}
