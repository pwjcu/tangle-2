import type { Metadata } from "next";
import Link from "next/link";
import SiteHeader from "../components/사이트헤더";

export const metadata: Metadata = {
  title: "고객지원",
  description: "탱글 이용 중 궁금한 점, 정보 정정 요청, 개인정보 문의를 받는 곳입니다.",
  alternates: { canonical: "/support" },
};

const faqs = [
  { q: "탱글은 무료인가요?", a: "네. 모든 정보와 탱글 AI는 무료예요. 병원에게서도 광고비를 받지 않아요." },
  { q: "추천 병원은 어떻게 고르나요?", a: "운영진이 직접 다녀 본 곳과 검증된 후기를 바탕으로 골라요. 광고·체험단 후기는 제외해요." },
  { q: "병원 정보가 틀렸어요.", a: "아래 연락처로 병원 이름과 틀린 내용을 알려 주시면 확인 후 바로 고칠게요." },
  { q: "탱글 AI 답변을 믿어도 되나요?", a: "탱글이 모은 자료만 근거로 답하지만 참고 정보예요. 진단이나 치료 결정은 꼭 의료진과 상담해 주세요." },
  { q: "원장님인데 검증 병원에 신청하고 싶어요.", a: "검증 병원 신청 페이지에서 신청할 수 있어요. 검증은 무료예요." },
];

export default function SupportPage() {
  return (
    <main className="min-h-screen pb-28">
      <SiteHeader />
      <section className="shell max-w-3xl pt-10 sm:pt-14">
        <p className="eyebrow mb-5"><span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />고객지원</p>
        <h1 className="type-section">무엇을 도와드릴까요?</h1>
        <div className="mt-8 rounded-[24px] border border-[var(--color-silver-mist)] bg-white p-6">
          <h2 className="text-[17px] font-bold">문의하기</h2>
          <p className="mt-2 text-[15px] leading-7 text-[var(--color-muted)]">정보 정정, 개인정보, 그 밖의 문의는 아래로 연락해 주세요. 영업일 기준 2일 안에 답변드려요.</p>
          <a href="tel:+821091691137" className="action-primary mt-5">전화 010-9169-1137</a>
        </div>
        <h2 className="mt-12 text-[18px] font-bold">자주 묻는 질문</h2>
        <div className="mt-4 divide-y divide-[var(--color-silver-mist)] border-y border-[var(--color-silver-mist)]">
          {faqs.map((faq) => (
            <details key={faq.q} className="group py-4">
              <summary className="flex min-h-[44px] cursor-pointer list-none items-center justify-between gap-4 text-[16px] font-semibold">
                {faq.q}<span aria-hidden="true" className="text-[var(--color-muted)] transition group-open:rotate-45">+</span>
              </summary>
              <p className="mt-2 text-[15px] leading-7 text-[var(--color-muted)]">{faq.a}</p>
            </details>
          ))}
        </div>
        <p className="mt-8 flex flex-wrap gap-4 text-[14px]">
          <Link href="/verified/apply" className="font-semibold text-[var(--brand)] underline underline-offset-4">원장님 검증 신청</Link>
          <Link href="/privacy" className="underline underline-offset-4">개인정보처리방침</Link>
          <Link href="/terms" className="underline underline-offset-4">이용약관</Link>
        </p>
      </section>
    </main>
  );
}
