import type { Metadata } from "next";
import { Suspense } from "react";
import 서울경험추천목록 from "./서울경험추천목록";

export const metadata: Metadata = {
  title: "병원 탐색 — 피부·성형·치과",
  description: "광고 없이 정리한 피부·성형·치과 병원 정보. 관심 분야별 병원과 의료진, 상담 시 확인할 핵심 포인트를 살펴보세요.",
  alternates: { canonical: "/clinics" },
};

export default function ClinicsPage() {
  return (
    <Suspense fallback={<main className="shell py-20" aria-busy="true"><p role="status">추천 병원을 불러오고 있습니다.</p></main>}>
      <서울경험추천목록 />
    </Suspense>
  );
}
