import type { Metadata } from "next";
import SiteHeader from "../components/사이트헤더";

export const metadata: Metadata = {
  title: "이용약관",
  description: "탱글 서비스 이용약관입니다.",
  alternates: { canonical: "/terms" },
};

const EFFECTIVE = "2026년 11월 29일";

const articles: { title: string; body: string[] }[] = [
  { title: "제1조 (목적)", body: ["이 약관은 탱글(이하 \"탱글\")이 제공하는 병원·시술 정보 서비스와 탱글 AI(이하 \"서비스\")의 이용 조건과 절차를 정합니다."] },
  { title: "제2조 (서비스 내용)", body: [
    "탱글은 광고 없이 선별한 병원 정보, 의료기관이 공개한 시술 가격, 서류 확인을 거친 검증 병원 정보, 탱글 AI(상담 도우미·상담 질문지·가짜 후기 필터·병원 번역)를 무료로 제공합니다.",
    "탱글은 병원으로부터 광고비나 환자 소개 수수료를 받지 않습니다.",
  ] },
  { title: "제3조 (의료 정보에 관한 안내)", body: [
    "서비스의 모든 정보와 AI 답변은 병원을 고르고 상담을 준비하는 데 도움을 주기 위한 참고 정보이며, 의학적 진단·치료·처방을 대신하지 않습니다.",
    "시술의 적합성, 효과, 부작용, 최종 비용은 반드시 의료기관에서 의료진과 상담해 확인해 주세요.",
    "가격은 각 병원이 공개한 자료를 정리한 것으로, 실제 견적과 다를 수 있습니다.",
  ] },
  { title: "제4조 (검증 병원)", body: [
    "검증 병원은 원장님이 직접 제출한 서류와 공개 자료를 기준으로 탱글이 정한 기준을 확인한 곳입니다. 진료 결과나 효과를 보장하지 않습니다.",
    "제출 내용이 사실과 다르거나 기준을 더 이상 충족하지 않으면 탱글은 검증 표시를 지체 없이 내릴 수 있습니다.",
  ] },
  { title: "제5조 (이용자의 의무)", body: [
    "이용자는 다른 사람의 개인정보, 허위 사실, 특정인을 비방하는 내용을 서비스에 입력해서는 안 됩니다.",
    "서비스를 자동화된 방법으로 대량 호출하거나, 정상적인 운영을 방해해서는 안 됩니다.",
  ] },
  { title: "제6조 (서비스 변경과 중단)", body: ["탱글은 운영상·기술상 필요에 따라 서비스의 전부 또는 일부를 바꾸거나 중단할 수 있으며, 중요한 변경은 미리 서비스 안에서 알립니다."] },
  { title: "제7조 (책임의 한계)", body: [
    "탱글은 이용자가 서비스 정보를 참고해 내린 결정과 그 결과(의료기관 선택, 시술 결과 등)에 대해 탱글의 고의 또는 중대한 과실이 없는 한 책임을 지지 않습니다.",
    "탱글은 정보를 정확하게 유지하려고 노력하지만, 병원 정보·원장님 소속·가격은 바뀔 수 있으므로 방문 전 확인을 권합니다.",
  ] },
  { title: "제8조 (분쟁 해결)", body: ["서비스 이용과 관련한 문의와 불만은 고객지원(/support)으로 접수해 주세요. 분쟁은 대한민국 법을 따르며, 관할 법원은 민사소송법에 따릅니다."] },
];

export default function TermsPage() {
  return (
    <main className="min-h-screen pb-28">
      <SiteHeader />
      <article className="shell max-w-3xl pt-10 sm:pt-14">
        <p className="eyebrow mb-5"><span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />탱글</p>
        <h1 className="type-section">이용약관</h1>
        <div className="mt-10 space-y-8">
          {articles.map((article) => (
            <section key={article.title}>
              <h2 className="text-[17px] font-bold text-[var(--color-carbon)]">{article.title}</h2>
              {article.body.map((line) => <p key={line} className="mt-2 text-[15px] leading-7 text-[var(--color-muted)]">{line}</p>)}
            </section>
          ))}
          <p className="text-[14px] text-[var(--color-muted)]">시행일: {EFFECTIVE} · 운영: 탱글 (대표 전치욱) · 문의: hwaranguk@gmail.com</p>
        </div>
      </article>
    </main>
  );
}
