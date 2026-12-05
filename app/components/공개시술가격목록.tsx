"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useState } from "react";
import type { PublicPriceSummary } from "@/lib/공개시술가격";
import { classifyTreatment, departments, isDeptId, type DeptId } from "@/lib/진료분류";

const normalize = (text: string) => text.normalize("NFKC").toLowerCase().replace(/\s+/g, "");

export default function PublicPriceList({ items }: { items: PublicPriceSummary[] }) {
  const params = useSearchParams();
  return <FilteredPrices key={params.toString()} items={items} initialDept={params.get("dept")} initialQuery={params.get("q") ?? ""} initialSub={params.get("sub") ?? ""} />;
}

function FilteredPrices({ items, initialDept, initialQuery, initialSub }: { items: PublicPriceSummary[]; initialDept: string | null; initialQuery: string; initialSub: string }) {
  const [query, setQuery] = useState(initialQuery);
  const [dept, setDept] = useState<DeptId | "">(isDeptId(initialDept) ? initialDept : "");
  const [sub, setSub] = useState(initialSub);

  const classified = items.map((item) => ({ ...item, ...classifyTreatment(item.name, item.category) }));
  const terms = query.trim().split(/\s+/).map(normalize).filter(Boolean);
  const visible = classified.filter((item) => {
    return (!dept || item.dept === dept) && (!sub || item.sub === sub)
      && (!terms.length || matchesVariant(item, "") || item.variants.some((variant) => matchesVariant(item, variant)));
  });
  function matchesVariant(item: PublicPriceSummary, variant: string) {
    return [item.name, ...item.aliases].some((name) => {
      const labels = [name, variant, name + variant].map(normalize);
      return terms.every((term) => labels.some((label) => label.includes(term)));
    });
  }
  const current = departments.find((item) => item.id === dept);
  const countOf = (id: DeptId, subName?: string) => classified.filter((item) => item.dept === id && (!subName || item.sub === subName)).length;
  const chip = (active: boolean) => `min-h-[40px] rounded-full border px-4 py-2 text-[14px] font-medium ${active ? "border-[var(--brand)] bg-[var(--brand)] text-white" : "border-[var(--color-silver-mist)] bg-white hover:border-[var(--brand)]"}`;

  return (
    <section aria-labelledby="recent-prices-title" className="grid min-w-0 gap-4">
      <div>
        <h2 id="recent-prices-title" className="type-section">시술 검색</h2>
      </div>
      <div className="rounded-[20px] border border-[var(--color-silver-mist)] bg-white p-4 sm:p-5">
        <label htmlFor="public-price-search" className="mb-2 block text-sm font-semibold">시술명이나 규격 검색</label>
        <input id="public-price-search" type="search" placeholder="예시 · 리쥬란 2cc, 써마지 600샷" value={query} onChange={(event) => setQuery(event.target.value)} className="w-full rounded-xl border border-[var(--color-silver-mist)] bg-[var(--cream)] px-4 py-3 text-base" />
        <div className="price-depts mt-4 flex flex-wrap gap-2" role="group" aria-label="진료과">
          <button type="button" onClick={() => { setDept(""); setSub(""); }} aria-pressed={!dept} className={chip(!dept)}>전체</button>
          {departments.map((item) => (
            <button key={item.id} type="button" onClick={() => { setDept(item.id); setSub(""); }} aria-pressed={dept === item.id} className={chip(dept === item.id)}>
              {item.label}<span className="ml-1 opacity-70">{countOf(item.id)}</span>
            </button>
          ))}
        </div>
        {current && countOf(current.id) > 0 && (
          <div className="mt-3 flex flex-wrap gap-1.5 border-t border-[var(--color-silver-mist)] pt-3" role="group" aria-label={`${current.label} 세부 분야`}>
            <button type="button" onClick={() => setSub("")} aria-pressed={!sub} className={`rounded-full px-3 py-1.5 text-[13px] font-semibold ${!sub ? "bg-[var(--brand-soft)] text-[var(--brand)]" : "text-[var(--color-muted)]"}`}>전체</button>
            {current.subs.filter((name) => countOf(current.id, name) > 0).map((name) => (
              <button key={name} type="button" onClick={() => setSub(name)} aria-pressed={sub === name} className={`rounded-full px-3 py-1.5 text-[13px] font-semibold ${sub === name ? "bg-[var(--brand-soft)] text-[var(--brand)]" : "text-[var(--color-muted)]"}`}>{name}</button>
            ))}
          </div>
        )}
      </div>
      <p aria-live="polite" className="text-sm text-[var(--color-muted)]">{visible.length}개 시술</p>
      {visible.length ? (
        <ul className="grid grid-cols-[repeat(auto-fill,minmax(min(100%,240px),1fr))] gap-3">
          {visible.map((item) => {
            const { name, dept: itemDept, sub: itemSub, variants } = item;
            const matching = variants.filter((variant) => matchesVariant(item, variant));
            const specific = terms.length > 0 && matching.length < variants.length;
            const preview = item.preview && matching.includes(item.preview.variant) ? item.preview : undefined;
            const target = specific ? `#variant-${variants.indexOf(preview?.variant ?? matching[0]) + 1}` : "";
            return (
            <li key={name}>
              <Link href={`/prices/${encodeURIComponent(name)}${target}`} className="flex h-full flex-col gap-2 rounded-2xl border border-[var(--color-silver-mist)] bg-white p-4 hover:border-[var(--brand)] sm:p-5">
                <span className="text-xs font-medium text-[var(--color-muted)]">{departments.find((item) => item.id === itemDept)?.label} · {itemSub}</span>
                <span className="text-lg font-bold text-[var(--brand)]">{name} <span aria-hidden="true">→</span></span>
                {preview ? (
                  <span className="mt-auto grid gap-0.5"><strong className="text-sm">{preview.price}</strong><span className="text-xs leading-5 text-[var(--color-muted)]">{preview.label}</span></span>
                ) : (
                  <span className="mt-auto text-xs leading-5 text-[var(--color-muted)]">{specific ? matching.join(" · ") : `${variants.length}개 규격`} · 적용 조건 확인</span>
                )}
              </Link>
            </li>
            );
          })}
        </ul>
      ) : current?.emptyNote && !query.trim() ? (
        <div className="rounded-2xl border border-dashed border-[var(--color-silver-mist)] bg-white/60 p-6 text-[15px] leading-7 text-[var(--color-muted)]">
          {current.emptyNote} <Link href={current.clinicsHref} className="font-semibold text-[var(--brand)] underline underline-offset-4">추천 병원 보기</Link>
        </div>
      ) : (
        <div className="rounded-2xl border border-dashed border-[var(--color-silver-mist)] p-6 text-sm text-[var(--color-muted)]">
          일치하는 공개 가격이 없습니다. <a href="#price-archive" className="font-semibold text-[var(--brand)] underline underline-offset-4">이전 가격 자료 가기</a>
        </div>
      )}
    </section>
  );
}
