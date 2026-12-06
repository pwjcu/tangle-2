import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import SiteHeader from "../../components/사이트헤더";
import ShareButton from "../../components/공유버튼";
import { guides } from "@/lib/분야별상담가이드";
import { categoryImages } from "@/lib/카테고리이미지";

type Props = { params: Promise<{ field: string }> };
function guideField(field: string) {
  if (field === "skin" || field === "dental" || field === "surgery") return field;
  notFound();
}
export function generateStaticParams() {
  return Object.keys(guides).map(field => ({ field }));
}
export async function generateMetadata({ params }: Props) {
  const { field } = await params;
  const guide = guides[guideField(field)];
  return { title: guide.label + " 상담 가이드", description: guide.intro, alternates: { canonical: "/guide/" + field } };
}
export default async function Guide({ params }: Props) {
  const field = guideField((await params).field);
  const guide = guides[field];
  return <><SiteHeader /><main className="shell max-w-3xl space-y-6 py-8 pb-24">
    <header className="overflow-hidden rounded-3xl bg-[var(--brand-soft)]">
      <Image src={categoryImages[field].src} width={960} height={400} alt="" priority className="h-48 w-full object-cover sm:h-64" style={{objectPosition:categoryImages[field].focus}}/>
      <div className="space-y-3 p-6"><p className="text-sm font-semibold">{guide.label} 상담 가이드</p><h1 className="type-section">{guide.title}</h1><p className="leading-7">{guide.intro}</p><div className="flex flex-wrap items-center justify-between gap-3 pt-1"><p className="text-xs">자료 확인 2026.12.05</p><ShareButton title={`탱글 ${guide.label} 상담 가이드`} text={guide.title} /></div></div>
    </header>
    {guide.sections.map(([title,body,question,source,url])=><section key={title} className="space-y-3 rounded-2xl border border-[var(--color-line)] bg-white p-6">
      <h2 className="text-xl font-bold">{title}</h2><p className="leading-7">{body}</p><p className="rounded-xl bg-[var(--cream)] p-4 leading-7"><strong className="block text-sm">상담에서 물어보세요</strong>{question}</p><a className="text-sm underline underline-offset-4" href={url} target="_blank" rel="noopener noreferrer">{source} ↗</a>
    </section>)}
    <section className="space-y-4 p-3"><h2 className="text-xl font-bold">견적을 비교할 때</h2><p className="leading-7">{guide.cost}</p><Link href={"/prices?dept="+field} className="action-primary">규격별 가격 보기 →</Link></section>
    {field==="surgery" && <Link className="block rounded-xl bg-white p-5 font-semibold" href="/guide/breast">가슴성형 가이드 · 보형물과 상담 항목 →</Link>}
  </main></>;
}
