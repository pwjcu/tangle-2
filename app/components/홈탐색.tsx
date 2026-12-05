import Link from "next/link";
import Image from "next/image";
import { clinicGroups, clinicRecommendations } from "@/lib/서울경험추천";
import { categoryImages } from "@/lib/카테고리이미지";
import Arrow from "./화살표";

export default function HomeExplore() {
  return (
    <div className="shell explore">
      <section aria-labelledby="explore-title" className="explore-cover">
        <div className="explore-photo">
          <Image src="/images/hero-main.webp" alt="" fill priority sizes="(min-width: 1000px) 550px, 47vw" />
        </div>
        <div className="explore-copy">
          <p>서울 시술 가격 가이드</p>
          <h1 id="explore-title">병원 가기 전,<br />가격부터 살펴봐요.</h1>
          <span>병원이 공개한 가격을 같은 규격끼리.</span>
        </div>
      </section>
      <div className="explore-tools">
        <form action="/prices" role="search" aria-label="시술 가격 검색" className="explore-search">
          <label htmlFor="home-query" className="sr-only">시술명 또는 규격</label>
          <input type="search" id="home-query" name="q" placeholder="시술명 또는 규격 입력" maxLength={100} />
          <button type="submit" aria-label="가격 검색"><svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 5 5"/></svg></button>
        </form>
        <div className="explore-terms" aria-label="시술 가격 바로 검색">
          {["써마지 600샷", "리쥬란 2cc", "치아미백"].map(term => <Link key={term} href={{pathname: "/prices", query: {q: term}}}>{term}</Link>)}
        </div>
      </div>
      <section className="explore-directory" aria-labelledby="find-title">
        <div className="explore-heading"><h2 id="find-title">분야별 병원 찾기</h2><Link href="/clinics">전체 보기 <Arrow /></Link></div>
        <div className="explore-groups">
          {clinicGroups.map(group => (
            <Link key={group.id} href={`/clinics?category=${group.id}`}>
              <div className="explore-thumb"><Image src={categoryImages[group.id].src} alt="" fill sizes="(min-width: 1200px) 390px, 30vw" style={{objectPosition: categoryImages[group.id].focus}} /></div>
              <strong>{group.label}</strong><small>{clinicRecommendations.filter(item => group.categories.includes(item.category)).length}개 분야</small>
            </Link>
          ))}
        </div>
      </section>
      <nav aria-label="분야별 상담 가이드 및 명의" className="mt-5 flex flex-wrap gap-2">
        {[["skin", "피부시술"], ["dental", "치과"], ["surgery", "성형"]].map(([field, label]) => (
          <Link className="rounded-full border border-[var(--color-line)] bg-white px-4 py-3 text-sm font-semibold hover:border-[var(--brand)]" key={field} href={"/guide/" + field}>{label} 가이드 →</Link>
        ))}
        <Link className="rounded-full border border-[var(--color-line)] bg-white px-4 py-3 text-sm font-semibold hover:border-[var(--brand)]" href="/specialists">지역별 명의 →</Link>
      </nav>
      <Link href="/ai#questions" className="explore-note"><span><strong>상담 질문지 만들기</strong><small>진료실에서 물어볼 내용을 미리 챙겨요.</small></span><Arrow /></Link>
    </div>
  );
}
