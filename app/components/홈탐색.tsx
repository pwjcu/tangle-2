"use client";

import Link from "next/link";
import { clinicGroups, clinicRecommendations } from "@/lib/서울경험추천";
import LiquidGlassPrism from "./리퀴드프리즘";
import Arrow from "./화살표";

/**
 * 미니멀리즘 + 리퀴드 글라스 + Three.js 3D 렌즈 기반 홈 진입부.
 * 목적 없는 배너·중복 박스를 덜어내고 '즉시 검색'과 '분야별 진입'에 집중합니다.
 */
export default function HomeExplore() {
  return (
    <div className="shell max-w-[1180px] pb-16 pt-8 sm:pb-24 sm:pt-14 lg:pt-20">
      <section aria-labelledby="explore-title" className="grid items-center gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:gap-12">
        <div>
          <p className="eyebrow">
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
            광고비 0원 · 병원·시술 투명 정보
          </p>
          <h1
            id="explore-title"
            data-display="true"
            className="balance mt-5 text-[clamp(2.25rem,5.2vw,4rem)] font-bold leading-[1.1] tracking-[-0.048em] text-[var(--color-carbon)]"
          >
            병원 가기 전,<br />
            <span className="text-[var(--brand)]">숫자와 기준</span>부터 확인하세요.
          </h1>
          <p className="mt-5 max-w-[520px] text-[16px] leading-7 text-[var(--color-muted)] sm:text-[17px] sm:leading-8">
            광고 후기를 걷어낸 병원 정보와 규격별 공개 시술 가격을 한곳에 모았습니다. 불필요한 시술과 헛걸음을 상담 전에 줄이세요.
          </p>

          {/* 리퀴드 글라스 즉시 검색 */}
          <form
            action="/prices"
            role="search"
            aria-label="시술 가격 검색"
            className="glass-surface mt-8 flex items-center gap-2 rounded-[20px] p-1.5 transition focus-within:border-[var(--brand)]/50"
          >
            <label htmlFor="home-query" className="sr-only">시술명 또는 규격</label>
            <input
              type="search"
              id="home-query"
              name="q"
              placeholder="시술명 또는 규격 검색 (예: 써마지 600샷, 리쥬란 2cc)"
              maxLength={100}
              className="min-w-0 flex-1 bg-transparent px-4 py-3 text-[16px] text-[var(--color-carbon)] outline-none placeholder:text-[var(--color-muted-light)]"
            />
            <button
              type="submit"
              aria-label="가격 검색"
              className="inline-flex h-12 shrink-0 items-center justify-center gap-1.5 rounded-[15px] bg-[var(--brand)] px-5 text-[14px] font-semibold text-white transition hover:bg-[#0e2720] active:scale-[0.98]"
            >
              <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                <circle cx="10.5" cy="10.5" r="6.5" />
                <path d="m16 16 5 5" />
              </svg>
              <span className="hidden sm:inline">검색</span>
            </button>
          </form>

          <div className="mt-3 flex flex-wrap items-center gap-2" aria-label="자주 찾는 시술 가격">
            {["써마지 600샷", "리쥬란 2cc", "치아미백", "보톡스"].map((term) => (
              <Link
                key={term}
                href={{ pathname: "/prices", query: { q: term } }}
                className="glass-pill inline-flex min-h-[36px] items-center rounded-full px-3.5 text-[13px] font-medium text-[var(--color-carbon)] hover:border-[var(--brand)]/50"
              >
                {term}
              </Link>
            ))}
          </div>
        </div>

        {/* Three.js 리퀴드 글라스 3D 렌즈 */}
        <div className="relative mx-auto aspect-square w-full max-w-[300px] sm:max-w-[360px] lg:max-w-[420px]">
          <LiquidGlassPrism className="h-full w-full" />
        </div>
      </section>

      {/* 미니멀 3개 진료 분야 진입 + 상담 가이드 (과도한 카드 중첩 제거) */}
      <section aria-labelledby="find-title" className="mt-14 border-t border-[var(--hairline)] pt-10 sm:mt-20">
        <div className="flex items-baseline justify-between gap-4">
          <h2 id="find-title" className="text-[1.2rem] font-bold tracking-[-0.03em] text-[var(--color-carbon)] sm:text-[1.45rem]">
            분야별 병원 탐색
          </h2>
          <Link href="/clinics" className="inline-flex min-h-[44px] items-center gap-1 text-[14px] font-semibold text-[var(--brand)]">
            전체 보기<Arrow />
          </Link>
        </div>

        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {clinicGroups.map((group) => {
            const count = clinicRecommendations.filter((item) => group.categories.includes(item.category)).length;
            return (
              <Link
                key={group.id}
                href={`/clinics?category=${group.id}`}
                className="glass-surface group flex items-center justify-between rounded-[22px] px-5 py-5 transition hover:-translate-y-0.5 hover:border-[var(--brand)]/35"
              >
                <div>
                  <p className="text-[19px] font-bold tracking-[-0.03em] text-[var(--color-carbon)] group-hover:text-[var(--brand)]">
                    {group.label}
                  </p>
                  <p className="mt-1 text-[13px] text-[var(--color-muted)]">{group.detail}</p>
                </div>
                <span className="tabular-nums rounded-full bg-[var(--brand-soft)] px-3 py-1 text-[12px] font-semibold text-[var(--brand)]">
                  {count}개
                </span>
              </Link>
            );
          })}
          <Link
            href="/university"
            className="glass-surface group flex items-center justify-between rounded-[22px] px-5 py-5 transition hover:-translate-y-0.5 hover:border-[var(--brand)]/35"
          >
            <div>
              <p className="text-[19px] font-bold tracking-[-0.03em] text-[var(--color-carbon)] group-hover:text-[var(--brand)]">
                대학병원
              </p>
              <p className="mt-1 text-[13px] text-[var(--color-muted)]">수도권·비수도권 공식 안내</p>
            </div>
            <span className="rounded-full bg-[var(--brand-soft)] px-3 py-1 text-[12px] font-semibold text-[var(--brand)]">
              17곳
            </span>
          </Link>
        </div>

        <nav aria-label="상담 가이드 및 지역별 명의" className="mt-5 flex flex-wrap gap-2">
          {[
            ["/guide/skin", "피부시술 가이드"],
            ["/guide/surgery", "성형 상담 가이드"],
            ["/guide/breast", "가슴성형 가이드"],
            ["/guide/dental", "치과 상담 가이드"],
            ["/specialists", "지역별 명의"],
          ].map(([href, label]) => (
            <Link
              key={href}
              href={href}
              className="inline-flex min-h-[40px] items-center gap-1 rounded-full border border-[var(--hairline)] bg-white/80 px-4 text-[13.5px] font-semibold text-[var(--color-carbon)] transition hover:border-[var(--brand)] hover:text-[var(--brand)]"
            >
              {label} <span aria-hidden="true" className="opacity-50">→</span>
            </Link>
          ))}
        </nav>
      </section>
    </div>
  );
}
