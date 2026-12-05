/** 시술 가격을 큰 분류(진료과) → 작은 분류로 묶습니다. 분류를 바꿀 때는 이 파일만 고치면 됩니다. */
export type DeptId = "skin" | "surgery" | "dental" | "esthetic";

export const departments: { id: DeptId; label: string; subs: string[]; emptyNote?: string; clinicsHref: string }[] = [
  { id: "skin", label: "피부과", subs: ["질환", "리프팅", "제모", "스킨부스터", "보톡스", "안티에이징"], clinicsHref: "/clinics?category=skin" },
  { id: "surgery", label: "성형외과", subs: ["눈", "코", "윤곽", "가슴"], emptyNote: "성형외과는 병원마다 상담 후 견적이 정해져 공개 가격이 거의 없어요. 추천 병원에서 원장님을 먼저 확인해 보세요.", clinicsHref: "/clinics?category=surgery" },
  { id: "dental", label: "치과", subs: ["미백", "임플란트", "교정", "보철"], clinicsHref: "/clinics?category=dental" },
  { id: "esthetic", label: "경락·에스테틱", subs: ["경락", "체형 관리"], emptyNote: "경락·에스테틱 가격은 모으는 중이에요. 추천 병원의 경락·체형 관리 항목을 먼저 참고해 주세요.", clinicsHref: "/clinics?q=경락" },
];

/** 시술 이름 기준으로 직접 정하는 분류 (원래 분류가 너무 넓은 경우) */
const byName: Record<string, [DeptId, string]> = {
  "레이저 제모": ["skin", "제모"],
  "포텐자": ["skin", "질환"],
  "피코토닝": ["skin", "질환"],
  "문신 제거": ["skin", "질환"],
  "라라필": ["skin", "질환"],
  "물톡스": ["skin", "보톡스"],
  "임플란트": ["dental", "임플란트"],
  "치아교정": ["dental", "교정"],
  "쌍꺼풀 수술": ["surgery", "눈"],
  "치아 크라운": ["dental", "보철"],
  "치아미백": ["dental", "미백"],
};

/** 가격 자료의 원래 분류 → 큰 분류·작은 분류 */
const byCategory: Record<string, [DeptId, string]> = {
  "리프팅": ["skin", "리프팅"],
  "스킨부스터": ["skin", "스킨부스터"],
  "보톡스": ["skin", "보톡스"],
  "필러": ["skin", "안티에이징"],
  "관리": ["skin", "안티에이징"],
  "바디라인": ["skin", "안티에이징"],
  "제모": ["skin", "제모"],
  "모공흉터": ["skin", "질환"],
  "색소/레이저": ["skin", "질환"],
  "레이저·관리": ["skin", "질환"],
  "치과": ["dental", "교정"],
};

export function classifyTreatment(name: string, category: string): { dept: DeptId; sub: string } {
  const [dept, sub] = byName[name] ?? byCategory[category] ?? ["skin", "안티에이징"];
  return { dept, sub };
}

export const isDeptId = (value: string | null): value is DeptId => departments.some((dept) => dept.id === value);
