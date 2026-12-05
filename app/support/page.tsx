import type { Metadata } from "next";
import Link from "next/link";
import SiteHeader from "../components/사이트헤더";

export const metadata: Metadata = {
  title: "고객지원",
  description: "탱글 이용 중 궁금한 점, 정보 정정 요청, 개인정보 문의를 받는 곳입니다.",
  alternates: { canonical: "/support" },
};

const faqs = [
  { q: "탱글은 무료인가요?", a: "네. 모든 병원·가격 정보와 탱글 AI 기능은 무료로 제공됩니다. 병원으로부터 광고비나 소개 수수료를 받지 않습니다." },
  { q: "병원 정보는 어떤 기준으로 정리하나요?", a: "광고나 체험단 후기를 제외하고, 실제 방문·상담 기준과 공개 자료를 바탕으로 분야별 참고 병원과 상담 포인트를 정리합니다." },
  { q: "병원 정보가 변경되었거나 틀렸어요.", a: "아래 고객지원 연락처로 병원명과 수정이 필요한 내용을 알려 주시면 확인 후 신속히 반영합니다." },
  { q: "탱글 AI 답변을 의료 진단으로 봐도 되나요?", a: "탱글에 등록된 병원·가격 데이터를 근거로 상담 준비를 돕는 참고 정보입니다. 의학적 진단이나 치료 결정은 반드시 의료진과 상담해 주세요." },
  { q: "원장님인데 검증 병원에 신청하고 싶어요.", a: "검증 병원 신청 페이지에서 무료로 신청하실 수 있습니다. 8가지 서류 기준을 확인한 뒤 등록됩니다." },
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
          <p className="mt-2 text-[15px] leading-7 text-[var(--color-muted)]">병원 정보 정정, 개인정보 문의, 앱 이용 중 불편 사항은 이메일로 접수해 주세요. 영업일 기준 2일 이내에 답변드립니다.</p>
          <div className="mt-5 flex flex-wrap gap-3">
            <a href="mailto:hwaranguk@gmail.com?subject=%5B%ED%83%B1%EA%B8%80%20%EA%B3%A0%EA%B0%9D%EC%A7%80%EC%9B%90%5D%20%EB%AC%B8%EC%9D%98" className="action-primary">이메일 문의 · hwaranguk@gmail.com</a>
            <a href="tel:+821091691137" className="action-secondary">전화 010-9169-1137</a>
          </div>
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
