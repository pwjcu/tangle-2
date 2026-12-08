import type { Metadata } from "next";
import Link from "next/link";
import SiteHeader from "../../components/사이트헤더";
import ShareButton from "../../components/공유버튼";
import {
  breastAdvice,
  breastChecklist,
  breastComparisons,
  breastDiscontinued,
  breastGuideMeta,
  breastGuidePriority,
  breastGuideSources,
  breastGuideSummary,
  breastImplantNote,
  breastImplants,
} from "@/lib/가슴성형가이드";
import { clinicRecommendations } from "@/lib/서울경험추천";

export const metadata: Metadata = {
  title: "가슴성형 상담 가이드 — 보형물 5종 비교와 상담 체크리스트",
  description: "주요 보형물 5종(멘토 엑스트라·부스트, 바운스, 모티바 등) 비교, 근막하·이중평면 차이, 가슴성형 상담 전 꼭 확인할 체크리스트를 정리했습니다.",
  alternates: { canonical: "/guide/breast" },
};

const dataTone: Record<string, string> = {
  "많음": "border-[#b8efe8] bg-[#e6f8f5] text-[#007a6e]",
  "중간": "border-[#e5eaee] bg-[#f4f6f8] text-[#454d56]",
  "적음": "border-[#fad4d7] bg-[#fef1f2] text-[#c4343b]",
};

export default function BreastGuidePage() {
  const consulted = clinicRecommendations.find((item) => item.id === "breast");
  const priced = breastImplants.filter((item) => item.price);

  return (
    <main className="min-h-screen pb-24">
      <SiteHeader />

      <section className="shell pb-10 pt-10 sm:pt-16" aria-labelledby="guide-title">
        <p className="mb-5 flex items-center gap-2 text-xs font-semibold tracking-[0.14em] text-[var(--mint)]">
          <span className="h-2 w-2 rounded-full bg-[var(--mint)]" />
          <Link href="/clinics?category=surgery" className="underline underline-offset-4">성형</Link> · 가슴
        </p>
        <h1 id="guide-title" className="text-[2.2rem] font-bold !leading-[1.15] text-[var(--color-carbon)] sm:text-[3.3rem]">
          가슴성형 상담 전,<br />
          <span className="text-[var(--mint)]">핵심 기준부터 정리하세요</span>
        </h1>
        <p className="mt-6 max-w-2xl text-[16px] leading-8 text-[var(--color-muted)] sm:text-[17px]">
          <strong className="font-semibold text-[var(--color-carbon)]">{breastGuideSummary}</strong>
        </p>
        <div className="mt-6 flex flex-wrap items-center gap-2 text-xs font-medium text-[var(--color-muted)]">
          <span className="rounded-full border border-[var(--hairline)] bg-white px-3 py-2">보형물 5종 비교</span>
          <span className="rounded-full border border-[var(--hairline)] bg-white px-3 py-2">수술 층·체형별 기준</span>
          <span className="rounded-full border border-[var(--hairline)] bg-white px-3 py-2">병원·제조사 협찬 없음</span>
          <ShareButton title="탱글 가슴성형 상담 가이드" text="보형물 5종 비교와 가슴성형 상담 체크리스트" />
        </div>
      </section>

      <div className="shell space-y-14">
        <section aria-labelledby="priority-heading">
          <h2 id="priority-heading" className="text-2xl font-bold !leading-snug text-[var(--color-carbon)]">결과를 좌우하는 순서</h2>
          <p className="mt-2 text-sm text-[var(--color-muted)]">동급 보형물을 선택할 때 실제 만족도에 영향을 주는 핵심 요소입니다.</p>
          <ol className="mt-5 grid gap-3 md:grid-cols-2 xl:grid-cols-4">
            {breastGuidePriority.map((item, index) => (
              <li key={item.title} className="rounded-[24px] border border-[var(--hairline)] bg-white p-5">
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[var(--brand)] text-sm font-semibold text-white">{index + 1}</span>
                <h3 className="mt-4 text-lg font-bold text-[var(--color-carbon)]">{item.title}</h3>
                <p className="mt-2 text-sm leading-6 text-[var(--color-muted)]">{item.detail}</p>
              </li>
            ))}
          </ol>
        </section>

        <section aria-labelledby="implant-heading">
          <h2 id="implant-heading" className="text-2xl font-bold !leading-snug text-[var(--color-carbon)]">보형물 한눈에 비교</h2>
          <p className="mt-2 text-sm text-[var(--color-muted)]">{breastGuideMeta.price_note}</p>
          <div className="mt-5 overflow-x-auto rounded-[24px] border border-[var(--hairline)] bg-white">
            <table className="w-full min-w-[640px] text-left text-sm">
              <thead className="bg-[var(--cream)] text-xs text-[var(--color-muted)]">
                <tr>
                  <th scope="col" className="px-4 py-3 font-semibold">보형물</th>
                  <th scope="col" className="px-4 py-3 font-semibold">참고 가격대</th>
                  <th scope="col" className="px-4 py-3 font-semibold">촉감</th>
                  <th scope="col" className="px-4 py-3 font-semibold">잘 맞는 체형</th>
                  <th scope="col" className="px-4 py-3 font-semibold">장기 데이터</th>
                </tr>
              </thead>
              <tbody>
                {priced.map((item) => (
                  <tr key={item.id} className="border-t border-[var(--hairline)] align-top">
                    <th scope="row" className="px-4 py-3 font-semibold text-[var(--color-carbon)]">
                      <a href={`#${item.id}`} className="underline decoration-[var(--mint)]/40 underline-offset-4 hover:decoration-[var(--mint)]">{item.name}</a>
                      <span className="mt-1 block text-[11px] font-normal text-[var(--color-muted-light)]">{item.maker}</span>
                    </th>
                    <td className="tabular-nums whitespace-nowrap px-4 py-3 font-medium text-[var(--color-carbon)]">{item.price}</td>
                    <td className="px-4 py-3 text-[var(--color-muted)]">{item.feel}</td>
                    <td className="px-4 py-3 text-[var(--color-muted)]">{item.fit}</td>
                    <td className="px-4 py-3"><span className={`rounded-full border px-2 py-1 text-[11px] font-semibold ${dataTone[item.long_term_data]}`}>{item.long_term_data}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-5 grid items-start gap-4 md:grid-cols-2">
            {breastImplants.map((item) => (
              <article key={item.id} id={item.id} className="scroll-mt-20 rounded-[24px] border border-[var(--hairline)] bg-white p-5 sm:p-6">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-xl font-bold text-[var(--color-carbon)]">{item.name}</h3>
                  <span className="tabular-nums text-sm font-semibold text-[var(--mint)]">{item.price ?? "사용 빈도 낮음"}</span>
                </div>
                <p className="mt-1 text-xs text-[var(--color-muted-light)]">{item.maker}</p>
                <dl className="mt-4 space-y-3 text-sm leading-6">
                  <div><dt className="text-xs font-semibold text-[var(--mint)]">장점</dt><dd className="text-[var(--color-muted)]">{item.strengths}</dd></div>
                  <div><dt className="text-xs font-semibold text-[#c4343b]">주의할 점</dt><dd className="text-[var(--color-muted)]">{item.cautions}</dd></div>
                  <div><dt className="text-xs font-semibold text-[var(--color-carbon)]">잘 맞는 체형</dt><dd className="text-[var(--color-muted)]">{item.fit}</dd></div>
                </dl>
                {item.facts && (
                  <ul className="mt-4 space-y-2 border-t border-[var(--hairline)] pt-4 text-xs leading-5 text-[var(--color-muted)]">
                    {item.facts.map((fact) => (
                      <li key={fact.text}>확인한 사실: {fact.text} · <a href={fact.url} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">{fact.source} ↗</a></li>
                    ))}
                  </ul>
                )}
              </article>
            ))}
          </div>
          <p className="mt-4 rounded-2xl bg-[var(--sand)] px-4 py-4 text-sm leading-6 text-[var(--color-muted)]">{breastImplantNote}</p>
          <p className="mt-3 rounded-2xl border border-[#fad4d7] bg-[#fef1f2] px-4 py-4 text-sm leading-6 text-[#9e2a30]">
            <strong>{breastDiscontinued.name}:</strong> {breastDiscontinued.detail}{" "}
            <a href={breastDiscontinued.url} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">{breastDiscontinued.source} ↗</a>
          </p>
        </section>

        <section aria-labelledby="compare-heading">
          <h2 id="compare-heading" className="text-2xl font-bold !leading-snug text-[var(--color-carbon)]">상담에서 꼭 나오는 비교</h2>
          <div className="mt-5 grid items-start gap-4 lg:grid-cols-2">
            {breastComparisons.map((comparison) => (
              <article key={comparison.id} className="rounded-[24px] border border-[var(--hairline)] bg-white p-5 sm:p-6">
                <h3 className="text-lg font-bold text-[var(--color-carbon)]">{comparison.title}</h3>
                <p className="mt-2 text-sm leading-6 text-[var(--color-muted)]">{comparison.lead}</p>
                <table className="mt-4 w-full text-left text-sm">
                  <thead className="text-xs text-[var(--color-muted)]">
                    <tr>
                      <th scope="col" className="py-2 pr-3 font-semibold">구분</th>
                      <th scope="col" className="py-2 pr-3 font-semibold">{comparison.a}</th>
                      <th scope="col" className="py-2 font-semibold">{comparison.b}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {comparison.rows.map(([label, a, b]) => (
                      <tr key={label} className="border-t border-[var(--hairline)] align-top">
                        <th scope="row" className="py-2 pr-3 font-medium text-[var(--color-carbon)]">{label}</th>
                        <td className="py-2 pr-3 text-[var(--color-muted)]">{a}</td>
                        <td className="py-2 text-[var(--color-muted)]">{b}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </article>
            ))}
          </div>
        </section>

        <section aria-labelledby="advice-heading">
          <h2 id="advice-heading" className="text-2xl font-bold !leading-snug text-[var(--color-carbon)]">상담 전 알아둘 핵심 원칙</h2>
          <p className="mt-2 text-sm text-[var(--color-muted)]">장기적인 만족도와 안전을 위해 상담 전에 미리 정리해 두면 좋은 기준입니다.</p>
          <ul className="mt-5 grid gap-3 md:grid-cols-2">
            {breastAdvice.map((tip) => (
              <li key={tip.title} className="rounded-[20px] border border-[var(--hairline)] bg-white p-5">
                <p className="font-bold text-[var(--color-carbon)]">{tip.title}</p>
                {tip.detail && <p className="mt-2 text-sm leading-6 text-[var(--color-muted)]">{tip.detail}</p>}
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="checklist-heading" className="rounded-[28px] bg-[#111315] p-6 text-white sm:p-8">
          <h2 id="checklist-heading" className="text-2xl font-bold !leading-snug">상담실에서 꼭 물어볼 것</h2>
          <p className="mt-2 text-sm text-white/65">캡처해 두고 상담 때 하나씩 확인해 보세요.</p>
          <ol className="mt-6 space-y-4">
            {breastChecklist.map((item, index) => (
              <li key={item.title} className="flex gap-4">
                <span className="mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#00c4b4]/20 text-xs font-semibold text-[#67f0df]">{index + 1}</span>
                <div>
                  <p className="font-semibold">{item.title}</p>
                  {item.detail && <p className="mt-1 text-sm leading-6 text-white/75">{item.detail}</p>}
                </div>
              </li>
            ))}
          </ol>
        </section>

        {consulted && (
          <section aria-labelledby="consulted-heading">
            <h2 id="consulted-heading" className="text-2xl font-bold !leading-snug text-[var(--color-carbon)]">가슴성형 참고 병원</h2>
            <p className="mt-2 text-sm text-[var(--color-muted)]">순위가 아닌 참고 목록입니다. 진료 가능 여부와 담당 의료진은 방문 전 병원에 확인해 주세요.</p>
            <ul className="mt-5 grid gap-2 sm:grid-cols-2 lg:grid-cols-5">
              {consulted.providers.map((provider) => (
                <li key={provider.clinic} className="rounded-2xl border border-[var(--hairline)] bg-white px-4 py-3">
                  <p className="text-sm font-semibold text-[var(--color-carbon)]">{provider.clinic}</p>
                  <p className="mt-1 text-xs text-[var(--color-muted)]">{provider.doctors.length ? `${provider.doctors.join(" · ")} 원장` : provider.note}</p>
                </li>
              ))}
            </ul>
            <Link href="/clinics?item=breast" className="mt-4 inline-block text-sm font-semibold text-[var(--mint)] underline underline-offset-4">병원 탐색에서 보기 ↗</Link>
          </section>
        )}

        <section aria-labelledby="sources-heading" className="border-t border-[var(--hairline)] pt-8 text-xs leading-6 text-[var(--color-muted)]">
          <h2 id="sources-heading" className="text-sm font-semibold text-[var(--color-carbon)]">참고 자료</h2>
          <ul className="mt-2 space-y-1">{breastGuideSources.map((item) => <li key={item.url}><a href={item.url} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">{item.title}</a></li>)}</ul>
          <p className="mt-4 max-w-3xl">{breastGuideMeta.notice}</p>
        </section>
      </div>
    </main>
  );
}
