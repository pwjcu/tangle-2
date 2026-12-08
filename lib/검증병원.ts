/**
 * 탱글 검증 병원.
 * 원장님이 직접 신청하고 서류를 내면, 탱글이 아래 기준을 하나씩 확인해 통과한 곳만 올립니다.
 * 국적·출신·혈통은 기준이 아닙니다. 자격과 이력만 봅니다.
 */
import source from "../data/검증병원.json";

export type CriterionId = "license" | "education" | "criminal" | "malpractice" | "sanction" | "cctv" | "direct" | "noad";

export type VerificationBasis = "서류 확인" | "공개자료 확인" | "원장 자기신고" | "운영 원칙";

export type VerificationCriterion = {
  id: CriterionId;
  basis: VerificationBasis;
  title: string;
  detail: string;
  /** 원장님이 내야 하는 서류 또는 탱글이 확인하는 방법 */
  proof: string;
};

export const verificationCriteria: VerificationCriterion[] = [
  { id: "license", basis: "서류 확인", title: "국내 의사면허·전문의 자격", detail: "대한민국 의사면허가 유효하고, 표시한 전문의 자격이 실제와 같아요.", proof: "의사면허증·전문의 자격증 사본 확인" },
  { id: "education", basis: "서류 확인", title: "의대 졸업·학위 확인", detail: "적법한 절차로 의과대학을 졸업하고 학위를 취득했으며, 입학·학위 취소 처분 이력이 없습니다.", proof: "의대 졸업증명서·학위증명서 확인" },
  { id: "criminal", basis: "원장 자기신고", title: "의료 관련 중대 법령 위반 없음", detail: "의료 관련 법령 위반으로 면허 취소·정지 등 중대 처분 이력이 없음을 원장님이 직접 신고·서약합니다.", proof: "원장님 자기신고서 및 공개 자료 대조 (범죄경력회보서는 요구하지 않습니다)" },
  { id: "malpractice", basis: "원장 자기신고", title: "의료사고·분쟁 이력 고지", detail: "의료사고로 면허 정지 처분을 받은 이력이 없으며, 진행 중인 분쟁은 숨기지 않고 신고합니다.", proof: "의료사고·분쟁 자기신고서 및 공개 자료 확인" },
  { id: "sanction", basis: "공개자료 확인", title: "행정처분 공개 여부 확인", detail: "대리수술·불법 광고·면허 정지 등 공개된 행정처분 이력이 없는지 확인합니다.", proof: "보건복지부·심평원 공개 자료 확인" },
  { id: "cctv", basis: "서류 확인", title: "수술실 CCTV 운영", detail: "수술실에 CCTV를 설치·운영하고, 환자가 요청하면 촬영해요. 수술을 하지 않는 의원은 '해당 없음'으로 표시해요.", proof: "수술실 CCTV 설치 사진·운영 안내문 확인" },
  { id: "direct", basis: "원장 자기신고", title: "상담한 원장님이 직접 진료", detail: "상담한 원장님이 직접 수술·시술해요. 대리수술은 없어요.", proof: "진료 운영 서약서" },
  { id: "noad", basis: "운영 원칙", title: "돈으로 사지 않는 자리", detail: "검증은 무료예요. 병원 광고비로 순서를 바꾸거나 검증을 살 수 없어요.", proof: "탱글 운영 원칙" },
];

export type VerifiedClinic = {
  id: string;
  clinic: string;
  doctor: string;
  specialty: string;
  region: string;
  address: string;
  /** 마지막으로 서류를 확인한 날 (YYYY-MM-DD). 1년마다 다시 확인합니다. */
  verifiedAt: string;
  /** 기준별 결과. 수술을 하지 않는 곳의 CCTV는 "na" */
  checks: Record<CriterionId, "pass" | "na">;
  intro: string;
  links: { kind: "website" | "booking" | "kakao" | "instagram" | "phone"; url: string }[];
};

export const verifiedClinics = source.clinics as VerifiedClinic[];

/** 확인일로부터 1년이 지나면 재검증이 필요합니다. */
export function needsReverification(clinic: VerifiedClinic, today = new Date()) {
  const checked = new Date(`${clinic.verifiedAt}T00:00:00+09:00`);
  return today.getTime() - checked.getTime() > 365 * 24 * 60 * 60 * 1000;
}

export const verificationSteps = [
  { title: "신청", detail: "원장님이 병원 정보와 자기신고 항목을 적어 신청해요." },
  { title: "서류 확인", detail: "탱글이 연락드려 서류를 받고, 공개 자료와 하나씩 대조해요." },
  { title: "게시", detail: "모든 기준을 통과한 곳만 검증 병원에 올려요." },
  { title: "1년마다 재확인", detail: "매년 다시 확인하고, 허위가 드러나면 바로 내려요." },
] as const;
