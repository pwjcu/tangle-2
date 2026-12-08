"use client";

import Image from "next/image";
import Link from "next/link";
import SiteHeader from "../components/사이트헤더";
import { GlassCheckbox } from "../components/UI위젯";
import { useEffect, useState } from "react";
import { useLanguage } from "../components/LanguageProvider";
import { globalGuideCopy as copy, globalGuideSections, staffPhrases, tipsFor, type VisitPlan, type VisitStay } from "@/lib/글로벌가이드";
import { partnerClinics, partnerLinkLabels } from "@/lib/협업병원";

const STORAGE_KEY = "tangle:global-guide:v1";
type Saved = { plan: VisitPlan; stay: VisitStay; checked: string[]; phrases: string[] };

function load(): Saved | null {
  try {
    const value = JSON.parse(window.localStorage.getItem(STORAGE_KEY) ?? "null");
    return value && typeof value === "object" ? value : null;
  } catch { return null; }
}

export default function GlobalGuide() {
  const { language } = useLanguage();
  const [plan, setPlan] = useState<VisitPlan>("skin");
  const [stay, setStay] = useState<VisitStay>("short");
  const [checked, setChecked] = useState<string[]>([]);
  const [phrases, setPhrases] = useState<string[]>([]);
  const [showCard, setShowCard] = useState(false);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const saved = load();
    // 저장된 선택을 첫 렌더 뒤에 불러와 서버 렌더와 어긋나지 않게 합니다.
    /* eslint-disable react-hooks/set-state-in-effect */
    if (saved) {
      if (saved.plan === "skin" || saved.plan === "surgery") setPlan(saved.plan);
      if (saved.stay === "short" || saved.stay === "long") setStay(saved.stay);
      if (Array.isArray(saved.checked)) setChecked(saved.checked.filter((v) => typeof v === "string"));
      if (Array.isArray(saved.phrases)) setPhrases(saved.phrases.filter((v) => typeof v === "string"));
    }
    setLoaded(true);
    /* eslint-enable react-hooks/set-state-in-effect */
  }, []);

  useEffect(() => {
    if (!loaded) return;
    try { window.localStorage.setItem(STORAGE_KEY, JSON.stringify({ plan, stay, checked, phrases })); } catch { /* 저장이 막혀도 화면은 동작합니다. */ }
  }, [loaded, plan, stay, checked, phrases]);

  useEffect(() => {
    if (!showCard) return;
    const onKey = (event: KeyboardEvent) => { if (event.key === "Escape") setShowCard(false); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [showCard]);

  const toggle = (list: string[], id: string) => (list.includes(id) ? list.filter((v) => v !== id) : [...list, id]);
  const visiblePhrases = staffPhrases.filter((phrase) => !phrase.plans || phrase.plans.includes(plan));
  const selectedPhrases = visiblePhrases.filter((phrase) => phrases.includes(phrase.id));
  const L = (text: Record<string, string>) => text[language] ?? text.en;

  return (
    <main className="min-h-screen pb-28">
      <SiteHeader />

      <section className="shell grid items-center gap-8 pb-10 pt-10 sm:pt-14 lg:grid-cols-[1.1fr_0.9fr]" aria-labelledby="global-title">
        <div>
          <p className="eyebrow mb-5"><span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />{L(copy.eyebrow)}</p>
          <h1 id="global-title" className="type-title whitespace-pre-line">{L(copy.title)}</h1>
          <p className="mt-6 max-w-2xl text-[16px] leading-8 text-[var(--color-muted)]">{L(copy.intro)}</p>
        </div>
        <div className="mx-auto w-full max-w-[560px] overflow-hidden rounded-[28px] lg:max-w-none">
          <Image src="/images/국제진료센터-방문준비.webp" alt="" width={1440} height={1080} priority quality={85} sizes="(min-width: 1024px) 520px, (min-width: 600px) 560px, 100vw" className="aspect-[4/3] h-auto w-full object-cover" />
        </div>
      </section>

      <div className="shell space-y-10">
        <section className="grid gap-4 rounded-[28px] border border-[var(--hairline)] bg-white p-5 sm:grid-cols-2 sm:p-7" aria-label={L(copy.planQuestion)}>
          <fieldset>
            <legend className="text-sm font-semibold text-[var(--color-carbon)]">{L(copy.planQuestion)}</legend>
            <div className="mt-3 grid gap-2">
              {(["skin", "surgery"] as const).map((value) => <button key={value} type="button" aria-pressed={plan === value} onClick={() => setPlan(value)} className={`rounded-2xl border px-4 py-3 text-left text-sm font-medium ${plan === value ? "border-[var(--brand)] bg-[var(--brand)] text-white" : "border-[var(--hairline)] text-[var(--color-muted)] hover:bg-[var(--cream)]"}`}>{L(copy.plans[value])}</button>)}
            </div>
          </fieldset>
          <fieldset>
            <legend className="text-sm font-semibold text-[var(--color-carbon)]">{L(copy.stayQuestion)}</legend>
            <div className="mt-3 grid gap-2">
              {(["short", "long"] as const).map((value) => <button key={value} type="button" aria-pressed={stay === value} onClick={() => setStay(value)} className={`rounded-2xl border px-4 py-3 text-left text-sm font-medium ${stay === value ? "border-[var(--brand)] bg-[var(--brand)] text-white" : "border-[var(--hairline)] text-[var(--color-muted)] hover:bg-[var(--cream)]"}`}>{L(copy.stays[value])}</button>)}
            </div>
          </fieldset>
        </section>

        <div className="grid gap-4 md:grid-cols-2">
          {globalGuideSections.map((section) => (
            <section key={section.id} aria-labelledby={`section-${section.id}`} className="rounded-[24px] border border-[var(--hairline)] bg-white p-5 sm:p-6">
              <h2 id={`section-${section.id}`} className="text-lg font-bold text-[var(--color-carbon)]">{L(section.title)}</h2>
              <ul className="mt-4 space-y-2">
                {tipsFor(section, plan, stay).map((tip) => {
                  const id = `${section.id}:${tip.text.ko}`;
                  const isChecked = checked.includes(id);
                  return (
                    <li key={id}>
                      <GlassCheckbox
                        checked={isChecked}
                        onChange={() => setChecked(toggle(checked, id))}
                        className="rounded-xl px-2 py-2 text-[14px] leading-6 text-[var(--color-carbon)] hover:bg-[var(--cream)]"
                      >
                        <span className={isChecked ? "text-[var(--color-muted-light)] line-through" : ""}>{L(tip.text)}</span>
                      </GlassCheckbox>
                    </li>
                  );
                })}
              </ul>
            </section>
          ))}
        </div>
        <p className="-mt-6 text-xs text-[var(--color-muted)]">{L(copy.checklistHint)}</p>

        <section aria-labelledby="staff-title" className="rounded-[28px] border border-[#c8f2ec] bg-[var(--brand-soft)] p-5 sm:p-7">
          <h2 id="staff-title" className="text-xl font-bold text-[var(--color-carbon)]">{L(copy.staffTitle)}</h2>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-[var(--color-muted)]">{L(copy.staffIntro)}</p>
          <div className="mt-4 flex flex-wrap gap-2">
            {visiblePhrases.map((phrase) => {
              const active = phrases.includes(phrase.id);
              return <button key={phrase.id} type="button" aria-pressed={active} onClick={() => setPhrases(toggle(phrases, phrase.id))} className={`rounded-full border px-4 py-2 text-left text-sm ${active ? "border-[var(--brand)] bg-[var(--brand)] text-white" : "border-[var(--hairline)] bg-white text-[var(--color-carbon)] hover:border-[var(--mint)]"}`}>{L(phrase.text)}</button>;
            })}
          </div>
          <button type="button" onClick={() => setShowCard(true)} disabled={!selectedPhrases.length} className="mt-5 w-full rounded-2xl bg-[var(--brand)] px-6 py-4 text-base font-semibold text-white disabled:opacity-40 sm:w-auto">{L(copy.staffShow)} ({selectedPhrases.length})</button>
          <Link href="/ai#translate" className="mt-3 block rounded-2xl border border-[var(--hairline)] bg-white px-5 py-4 text-[15px] font-semibold text-[var(--color-carbon)] hover:border-[var(--mint)]"><span className="mr-2 rounded-md bg-[var(--mint)] px-1.5 py-0.5 text-[10px] font-bold text-white">AI</span>{L({ ko: "원하는 문장이 없나요? AI 병원 번역으로 직접 써 보세요 →", en: "Need another sentence? Write it with the AI clinic interpreter →", zh: "没有想要的句子？用 AI 医院翻译自己写 →", ja: "必要な文がない？AIクリニック通訳で書いてみましょう →", th: "ไม่มีประโยคที่ต้องการ? ลองใช้ AI ล่ามคลินิก →" })}</Link>
          {!selectedPhrases.length && <p className="mt-2 text-xs text-[var(--color-muted)]">{L(copy.staffEmpty)}</p>}
        </section>

        <section aria-labelledby="partners-title">
          <h2 id="partners-title" className="text-2xl font-bold text-[var(--color-carbon)]">{L(copy.partnersTitle)}</h2>
          <p className="mt-2 text-sm text-[var(--color-muted)]">{L(copy.partnersNote)}</p>
          <div className="mt-5 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {partnerClinics.map((clinic) => (
              <article key={clinic.id} className="flex flex-col rounded-[24px] border border-[var(--hairline)] bg-white p-5 sm:p-6">
                <h3 className="mt-3 text-lg font-bold text-[var(--color-carbon)]">{L(clinic.name)}</h3>
                {language !== "ko" && <p className="text-xs text-[var(--color-muted-light)]">{clinic.name.ko}</p>}
                <p className="mt-2 text-sm text-[var(--color-muted)]">{L(clinic.area)}</p>
                {clinic.doctor && <p className="mt-1 text-sm text-[var(--color-muted)]">{L(clinic.doctor)}</p>}
                <p className="mt-3 flex-1 text-[14px] leading-6 text-[var(--color-carbon)]">{L(clinic.highlights)}</p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {clinic.links.map((link) => <a key={link.url} href={link.url} target={link.kind === "phone" ? undefined : "_blank"} rel="noopener noreferrer" className={`rounded-full px-3 py-1.5 text-xs font-semibold ${link.kind === "whatsapp" || link.kind === "booking" ? "bg-[var(--brand)] text-white hover:bg-[var(--brand-hover)]" : "border border-[var(--hairline)] text-[var(--color-carbon)] hover:border-[var(--mint)] hover:bg-[var(--brand-soft)]"}`}>{L(partnerLinkLabels[link.kind])}{link.note ? ` (${L(link.note)})` : ""} ↗</a>)}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section aria-labelledby="help-title" className="rounded-[24px] border border-[#eadbb9] bg-[#fff8e7] p-5 sm:p-6">
          <h2 id="help-title" className="text-lg font-semibold text-[#5c4415]">{L(copy.helpTitle)}</h2>
          <ul className="mt-3 space-y-2 text-[14px] leading-6 text-[#5c4a26]">{copy.help.map((item) => <li key={item.ko}>· {L(item)}</li>)}</ul>
          <p className="mt-4 text-xs leading-5 text-[#7e6a40]">{L(copy.disclaimer)}</p>
        </section>
      </div>

      {showCard && (
        <div role="dialog" aria-modal="true" aria-label={L(copy.staffTitle)} className="fixed inset-0 z-50 overflow-y-auto bg-white p-5 sm:p-10">
          <div className="mx-auto max-w-3xl">
            <div className="flex items-center justify-between gap-3">
              <p className="text-sm font-semibold text-[#007a6e]">외국인 환자입니다 · {L(copy.staffTitle)}</p>
              <button type="button" onClick={() => setShowCard(false)} autoFocus className="rounded-full border border-[var(--hairline)] px-5 py-2 text-sm font-semibold">{L(copy.staffClose)}</button>
            </div>
            <ol className="mt-6 space-y-5">
              {selectedPhrases.map((phrase) => (
                <li key={phrase.id} className="rounded-3xl border border-[var(--hairline)] p-5 sm:p-7">
                  <p lang="ko" className="text-[1.6rem] font-semibold leading-snug text-[var(--color-carbon)] sm:text-[2.2rem]">{phrase.text.ko}</p>
                  {language !== "ko" && <p className="mt-3 text-base text-[var(--color-muted)]">{L(phrase.text)}</p>}
                </li>
              ))}
            </ol>
          </div>
        </div>
      )}
    </main>
  );
}
