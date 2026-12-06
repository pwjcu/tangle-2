import Link from "next/link";
import doctors from "@/data/명의-진료기관.json";
import SiteHeader from "../components/사이트헤더";

export const metadata = {
  title: "대학병원 찾기",
  description: "지역별 대학병원의 진료 분야와 의료진 공식 안내를 확인하세요.",
  alternates: { canonical: "/university" },
};

// 현재 의료진 자료에서 대학 부속·산하 병원으로 분류한 기관.
const universityHospitals = new Set([
  "강남세브란스병원", "강남차병원", "건국대학교병원", "경북대학교병원", "동아대학교병원",
  "부산대학교병원", "분당서울대학교병원", "분당차병원", "서울대학교암병원", "세브란스병원",
  "순천향대학교부천병원", "용인세브란스병원", "원주세브란스기독병원", "이대여성암병원",
  "중앙대학교광명병원", "한양대학교류마티스병원", "화순전남대학교병원",
]);
const metro = new Set(["서울", "경기", "인천"]);
const hospitals = new Map<string, typeof doctors>();
for (const doctor of doctors) {
  if (!universityHospitals.has(doctor.hospital)) continue;
  const group = hospitals.get(doctor.hospital);
  if (group) group.push(doctor);
  else hospitals.set(doctor.hospital, [doctor]);
}
const entries = [...hospitals.entries()].sort(([a], [b]) => a.localeCompare(b, "ko"));

export default function UniversityDirectory() {
  return <><SiteHeader /><main className="shell pb-28 pt-8">
    <Link href="/clinics" className="ghost-link">← 분야별 병원 찾기</Link>
    <header className="clinic-intro">
      <h1>대학병원 찾기</h1>
      <p>진료 분야와 의료진을 살펴보고 병원 공식 페이지에서 진료 일정을 확인하세요.</p>
      <nav aria-label="지역 바로가기" className="mt-5 flex gap-2">
        <a className="action-secondary" href="#metro">수도권</a><a className="action-secondary" href="#regional">비수도권</a>
      </nav>
    </header>
    {["수도권", "비수도권"].map((area, index) => <section key={area} id={index === 0 ? "metro" : "regional"} className="mb-10 scroll-mt-20">
      <h2 className="mb-4 text-2xl font-bold">{area}</h2>
      <ul className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
        {entries.filter(([,rows]) => metro.has(rows[0].region) === (index === 0)).map(([name,rows]) => <li key={name} className="rounded-2xl border border-[var(--color-line)] bg-white p-5">
          <p className="text-sm text-[var(--color-muted)]">{rows[0].region}</p>
          <h3 className="mb-2 mt-1 text-xl font-bold">{name}</h3>
          <ul className="divide-y divide-[var(--color-line)]">{rows.map(row => <li key={row.name}>
            <a href={row.url} target="_blank" rel="noopener noreferrer" className="flex min-h-12 items-center justify-between gap-2 py-2 text-sm hover:underline" aria-label={row.hospital+" "+row.name+" 공식 진료 안내, 새 창"}>
              <span>{row.field} · {row.name}</span><span aria-hidden="true">↗</span>
            </a>
          </li>)}</ul>
        </li>)}
      </ul>
    </section>)}
  </main></>;
}
