"use client";

import { useLanguage } from "../components/LanguageProvider";

const copy = {
  ko: { title: "가격표", desc: "같은 제품·용량·샷 수로 병원 공개 가격을 비교하세요." },
  en: { title: "Price Table", desc: "Compare clinic-published prices in Seoul by identical product, volume, and shot count." },
  zh: { title: "价格表", desc: "按相同产品、容量和发数比较首尔医院公开价格。" },
  ja: { title: "料金表", desc: "同じ製品・容量・ショット数でソウル病院の公開価格を比較できます。" },
  th: { title: "ตารางราคา", desc: "เปรียบเทียบราคาที่คลินิกในโซลเปิดเผยตามผลิตภัณฑ์ ปริมาณ และจำนวนช็อตเดียวกัน" },
} as const;

export default function PricePageHeading() {
  const { language } = useLanguage();
  const c = copy[language];
  return (
    <>
      <h1>{c.title}</h1>
      <p>{c.desc}</p>
    </>
  );
}
