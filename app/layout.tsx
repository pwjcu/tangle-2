import type { Metadata, Viewport } from "next";
import "./globals.css";
import ChatBot from "./components/ChatBot";
import BottomTabs from "./components/하단탭";
import ServiceWorker from "./components/서비스워커";
import AppBridge from "./components/앱브릿지";
import LanguageProvider from "./components/LanguageProvider";
import Link from "next/link";
import TangleLogo from "./components/탱글로고";
import TangleXDrAidee from "./components/탱글x닥터에이디";
import FooterPartnerStrip from "./components/푸터파트너띠";

export const viewport: Viewport = { width: "device-width", initialScale: 1, viewportFit: "cover", themeColor: "#ffffff" };

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "https://tangle.kr"),
  title: {
    default: "탱글 | 광고 없는 병원 정보와 시술 가격",
    template: "%s | 탱글",
  },
  description:
    "광고 없는 피부·성형·치과 병원 정보와 서울 병원의 규격별 공개 시술 가격을 비교하고, 탱글 AI로 상담을 준비하세요.",
  appleWebApp: {
    capable: true,
    title: "탱글",
    statusBarStyle: "default",
  },
  openGraph: {
    type: "website",
    siteName: "탱글 Tangle",
    title: "탱글 | 광고 없는 병원 정보와 시술 가격",
    description: "광고 없는 피부·성형·치과 병원 정보와 규격별 공개 시술 가격",
    locale: "ko_KR",
    images: [
      {
        url: "/og-tangle-v2.jpg",
        width: 1200,
        height: 630,
        alt: "탱글 — 병원 가기 전, 숫자와 기준부터",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    images: ["/og-tangle-v2.jpg"],
  },
  verification: {
    ...(process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION ? { google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION } : {}),
    ...(process.env.NEXT_PUBLIC_NAVER_SITE_VERIFICATION ? { other: { "naver-site-verification": process.env.NEXT_PUBLIC_NAVER_SITE_VERIFICATION } } : {}),
  },
};

const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://tangle.kr").replace(/\/$/, "");
const siteJsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "탱글 (Tangle)",
    url: siteUrl,
    logo: `${siteUrl}/icons/icon-512.png`,
    email: "hwaranguk@gmail.com",
  },
  {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "탱글",
    alternateName: "Tangle",
    url: siteUrl,
    potentialAction: {
      "@type": "SearchAction",
      target: `${siteUrl}/prices?q={search_term_string}`,
      "query-input": "required name=search_term_string",
    },
  },
];

// 견적·로그인 기능은 준비가 끝나기 전까지 숨깁니다.
const quoteEnabled = process.env.QUOTE_WORKFLOW_ENABLED === "true";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <head>
        <link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(siteJsonLd).replace(/</g, "\\u003c") }}
        />
      </head>
      <body>
        <LanguageProvider>
          {children}
          <footer className="shell pb-28 pt-8 text-sm text-[var(--color-muted)]">
            <div className="web-only flex flex-wrap items-center justify-between gap-5 border-t border-[var(--hairline)] pt-6">
              <div>
                <TangleLogo size="sm" />
                <p className="mt-1.5 text-[12px] font-medium text-[var(--color-muted)]">탱글한 너를 위한 투명한 의료 기준</p>
              </div>
              <nav aria-label="서비스 바로가기" className="flex flex-wrap gap-x-5 gap-y-3">
                <Link href="/clinics?category=skin">피부과</Link>
                <Link href="/clinics?category=surgery">성형외과</Link>
                <Link href="/clinics?category=dental">치과</Link>
                <Link href="/university">대학병원</Link>
                <Link href="/verified">검증 병원</Link>
                <Link href="/specialists">지역별 명의</Link>
                <Link href="/prices">시술 가격</Link>
                <Link href="/ai">탱글 AI</Link>
                <Link href="/global">Global patients</Link>
                <Link href="/recommend">조건별 추천</Link>
                <Link href="/booking">상담 준비</Link>
                <Link href="/request">병원 역제안</Link>
                {quoteEnabled && <Link href="/hospital">병원 센터</Link>}
                {quoteEnabled && <Link href="/my">내 요청</Link>}
              </nav>
            </div>
            <FooterPartnerStrip><TangleXDrAidee variant="strip" placement="footer" /></FooterPartnerStrip>
            <p className="mt-4 max-w-3xl text-xs leading-6">탱글의 병원 정보와 참고 가격은 상담 준비를 위한 안내입니다. 개인별 시술 적합성·비용·현재 진료 여부는 의료기관에 확인해 주세요.</p>
            <p className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs">
              <Link href="/privacy" className="font-semibold text-[var(--color-carbon)] underline underline-offset-4">개인정보처리방침</Link>
              <Link href="/terms" className="underline underline-offset-4">이용약관</Link>
              <Link href="/support" className="underline underline-offset-4">고객지원</Link>
            </p>
          </footer>
          <ChatBot />
          <BottomTabs />
          <ServiceWorker />
          <AppBridge />
        </LanguageProvider>
      </body>
    </html>
  );
}
