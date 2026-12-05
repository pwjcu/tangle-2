"use client";
import { useState } from "react";
import doctors from "@/data/명의-진료기관.json";
const capital = new Set(["서울","경기","인천"]);
export default function Directory() {
  const [metro,setMetro] = useState(true);
  const [query,setQuery] = useState("");
  const regionRows = doctors.filter(row => capital.has(row.region) === metro);
  const normalized = query.trim().toLowerCase();
  const matches = regionRows.filter(row => !normalized || [row.name,row.hospital,row.field,row.region].some(value=>value.toLowerCase().includes(normalized)));
  return <section>
    <div role="group" aria-label="진료 지역" className="mb-4 flex gap-2">{["수도권","비수도권"].map((label,index)=><button key={label} onClick={()=>setMetro(index===0)} aria-pressed={metro===(index===0)} className={`min-h-11 rounded-full px-5 font-semibold ${metro===(index===0)?"bg-[var(--brand)] text-white":"border bg-white"}`}>{label}</button>)}</div>
    <label className="block font-semibold">의료진 검색<input type="search" value={query} onChange={event=>setQuery(event.target.value)} placeholder="이름, 병원, 지역 또는 진료 분야" className="field mt-2 w-full"/></label>
    <p aria-live="polite" className="my-4 text-sm">{metro?"서울·경기·인천":"비수도권"} · {matches.length}명</p>
    {matches.length===0 && <p className="rounded-xl bg-white p-5">다른 지역을 선택하거나 검색어를 줄여 보세요.</p>}
    <ul className="grid gap-3 sm:grid-cols-2">{matches.map(row=><li key={`${row.hospital}-${row.name}`} className="rounded-2xl border border-[var(--color-line)] bg-white p-5">
      <p className="text-sm text-[var(--color-muted)]">{row.region} · {row.hospital}</p><h2 className="mt-2 text-xl font-bold">{row.name}</h2><p className="mt-1">{row.field}</p>
      <a href={row.url} target="_blank" rel="noopener noreferrer" aria-label={row.name+" 병원 공식 안내, 새 창"} className="mt-2 inline-flex min-h-11 items-center font-semibold text-[var(--brand)] underline underline-offset-4">병원 공식 안내 ↗</a>
    </li>)}</ul>
  </section>;
}