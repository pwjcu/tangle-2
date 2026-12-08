"use client";
import Link from "next/link";
import { useLanguage } from "../components/LanguageProvider";
import SiteHeader from "../components/사이트헤더";

export default function BookingPage() {
  const { language } = useLanguage();
  const ko = language === "ko";
  const steps = ko ? [
    { title: "후보 찾기", text: "병원 탐색에서 관심 분야의 병원과 의료진을 확인하고, 방문 전 최신 진료 여부를 체크하세요.", href: "/clinics", action: "병원 탐색 보기" },
    { title: "조건 비교하기", text: "같은 샷 수·용량·회차인지 확인하고, 포함 항목과 추가 비용을 상담 때 물어보세요.", href: "/prices", action: "규격별 가격 보기" },
    { title: "상담 질문 정리하기", text: "예산, 원하는 변화, 회복 가능 시간을 바탕으로 상담 질문지를 미리 만들어 두세요.", href: "/ai#questions", action: "상담 질문지 만들기" },
  ] : [
    { title: "Find candidates", text: "Browse clinic information by specialty and confirm the doctor's current availability directly.", href: "/clinics", action: "Browse clinics" },
    { title: "Compare conditions", text: "Match shot count, volume, sessions, included items and additional costs.", href: "/prices", action: "Compare reference prices" },
    { title: "Prepare questions", text: "Create a personalized consultation question sheet based on your goals and recovery window.", href: "/ai#questions", action: "Create question sheet" },
  ];
  return <><SiteHeader /><main className="shell pb-16 pt-7">
    <section className="mt-8 rounded-[32px] bg-[#111315] p-6 text-white sm:p-10">
      <p className="text-xs font-semibold tracking-widest text-[#67f0df]">BEFORE YOUR CONSULTATION</p>
      <h1 className="mt-5 text-4xl font-semibold leading-tight sm:text-5xl">{ko ? "상담 예약 전, 차근차근" : "Prepare your clinic consultation"}</h1>
      <p className="mt-6 max-w-2xl text-sm leading-7 text-white/75">{ko ? "관심 병원 후보를 정리하고, 같은 규격의 공개 가격을 비교한 뒤, 진료실에서 물어볼 핵심 질문까지 한 번에 준비하세요." : "Shortlist clinics, compare equivalent specifications and prepare the right questions before your consultation."}</p>
    </section>
    <section className="mt-6 grid gap-4 md:grid-cols-3" aria-label={ko ? "상담 준비 순서" : "Consultation steps"}>
      {steps.map((step, index) => <article key={step.href} className="flex flex-col rounded-[28px] border border-[var(--hairline)] bg-white p-6"><span className="text-xs font-semibold text-[var(--mint)]">0{index + 1}</span><h2 className="mt-5 text-2xl font-semibold">{step.title}</h2><p className="mb-7 mt-4 flex-1 text-sm leading-7 text-[var(--color-muted)]">{step.text}</p><Link href={step.href} className="action-secondary !px-4">{step.action} →</Link></article>)}
    </section>
    <section className="mt-7 rounded-[28px] border border-[var(--hairline)] bg-white p-6 sm:p-8"><h2 className="text-xl font-semibold">{ko ? "상담에서 확인할 체크 포인트" : "Questions to confirm with the clinic"}</h2><ul className="mt-5 list-disc space-y-3 pl-5 text-sm leading-7 text-[var(--color-muted)]">{(ko ? ["실제로 상담하고 시술하는 의료진은 누구인가요?", "시술명·장비·부위·용량·회차와 총비용은 어떻게 되나요?", "제 상태에서 시술이 필요한지, 다른 선택지도 있는지 설명해 주세요.", "예상 회복 기간과 부작용 발생 시 연락·대응 절차는 무엇인가요?"] : ["Who will consult and perform the procedure?", "What are the device, area, volume, sessions and total cost?", "Is it suitable for me, and what alternatives are available?", "What recovery and follow-up arrangements should I expect?"]).map((item) => <li key={item}>{item}</li>)}</ul></section>
  </main></>;
}
