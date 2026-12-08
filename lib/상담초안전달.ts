/**
 * 민감한 상담 고민·예산·추천 요약을 URL 쿼리로 노출하지 않고
 * 일회성 sessionStorage 초안(10분 만료)으로 `/request` 화면에 안전하게 전달합니다.
 */
export type ConsultationDraft = {
  category?: string;
  budget?: string;
  symptom?: string;
};

const DRAFT_KEY = "tangle-request-handoff-v1";
const TTL_MS = 10 * 60 * 1000;

export function saveConsultationDraft(draft: ConsultationDraft) {
  try {
    sessionStorage.setItem(
      DRAFT_KEY,
      JSON.stringify({
        savedAt: Date.now(),
        category: draft.category?.slice(0, 40) ?? "",
        budget: draft.budget?.slice(0, 12) ?? "",
        symptom: draft.symptom?.slice(0, 2000) ?? "",
      }),
    );
  } catch {
    // sessionStorage를 쓸 수 없는 환경에서는 빈 요청서로 이동합니다.
  }
}

export function consumeConsultationDraft(): ConsultationDraft | null {
  try {
    const raw = sessionStorage.getItem(DRAFT_KEY);
    if (!raw) return null;
    sessionStorage.removeItem(DRAFT_KEY);
    const parsed = JSON.parse(raw) as {
      savedAt?: number;
      category?: unknown;
      budget?: unknown;
      symptom?: unknown;
    };
    if (typeof parsed.savedAt !== "number" || Date.now() - parsed.savedAt > TTL_MS) return null;
    return {
      category: typeof parsed.category === "string" ? parsed.category.slice(0, 40) : undefined,
      budget: typeof parsed.budget === "string" ? parsed.budget.slice(0, 12) : undefined,
      symptom: typeof parsed.symptom === "string" ? parsed.symptom.slice(0, 2000) : undefined,
    };
  } catch {
    return null;
  }
}
