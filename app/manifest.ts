import type { MetadataRoute } from "next";

/** 홈 화면 설치(PWA)와 안드로이드 앱(TWA) 포장에 쓰는 앱 정보. */
export default function manifest(): MetadataRoute.Manifest {
  return {
    id: "/",
    name: "탱글 — 광고 없는 병원 정보",
    short_name: "탱글",
    description: "운영진 경험과 검증된 후기로 거른 피부·성형·치과 추천 병원, 시술 가격, 탱글 AI 상담.",
    lang: "ko",
    start_url: "/?source=app",
    scope: "/",
    display: "standalone",
    orientation: "portrait",
    background_color: "#f8f5f0",
    theme_color: "#f8f5f0",
    categories: ["medical", "health", "lifestyle"],
    icons: [
      { src: "/icons/icon-192.png", sizes: "192x192", type: "image/png", purpose: "any" },
      { src: "/icons/icon-512.png", sizes: "512x512", type: "image/png", purpose: "any" },
      { src: "/icons/maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
    shortcuts: [
      { name: "추천 병원", url: "/clinics", icons: [{ src: "/icons/icon-192.png", sizes: "192x192" }] },
      { name: "탱글 AI 상담", url: "/ai", icons: [{ src: "/icons/icon-192.png", sizes: "192x192" }] },
      { name: "시술 가격", url: "/prices", icons: [{ src: "/icons/icon-192.png", sizes: "192x192" }] },
    ],
  };
}
