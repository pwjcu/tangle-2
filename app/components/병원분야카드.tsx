import Image from "next/image";
import Link from "next/link";
import { clinicGroups } from "@/lib/서울경험추천";
import { categoryImages } from "@/lib/카테고리이미지";
import Arrow from "./화살표";

type ClinicField = (typeof clinicGroups)[number]["id"];
const fields = [...clinicGroups, { id: "university" as const, label: "대학병원" }];

export default function HospitalCategories({ selected, onSelect }: {
  selected?: string;
  onSelect?: (id: ClinicField) => void;
}) {
  return <div className="explore-groups" role="group" aria-label="분야별 병원 찾기">
    {fields.map(({ id, label }) => {
      const photo = categoryImages[id];
      const content = <>
        <span className="explore-thumb"><Image src={photo.src} alt="" fill sizes="(max-width: 639px) 46vw, (min-width: 1360px) 312px, 24vw" style={{ objectPosition: photo.focus }} /></span>
        <span className="category-caption"><strong>{label}</strong><Arrow /></span>
      </>;
      if (onSelect && id !== "university") {
        return <button key={id} className="hospital-card" type="button" aria-pressed={selected === id} onClick={() => onSelect(id)}>{content}</button>;
      }
      return <Link key={id} className="hospital-card" href={id === "university" ? "/university" : "/clinics?category=" + id}>{content}</Link>;
    })}
  </div>;
}
