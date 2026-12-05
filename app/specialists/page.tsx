import SiteHeader from "../components/사이트헤더";
import Directory from "./지역별의료진";
export const metadata = {
  title: "지역별 명의 찾기",
  description: "지역과 진료 분야로 의료진을 찾고 병원의 공식 안내를 확인하세요.",
  alternates: { canonical: "/specialists" },
};
export default function Specialists() {
  return <><SiteHeader /><main className="shell max-w-4xl space-y-6 pb-28 pt-8">
    <header className="rounded-3xl bg-[var(--brand-soft)] p-6 sm:p-9"><h1 className="type-section">명의 찾기</h1><p className="mt-3 leading-7">지역과 질환으로 의료진을 찾아보세요. 병원이 안내하는 진료 분야와 공식 페이지를 모았습니다.</p><p className="mt-3 text-sm text-[var(--color-muted)]">자료 확인 2026.12.05 · 방문 전 초진 가능 여부와 일정을 병원에서 확인하세요.</p></header>
    <Directory />
  </main></>;
}