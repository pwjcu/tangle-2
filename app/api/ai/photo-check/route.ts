import { NextResponse } from "next/server";
import { ConsultInputError, normalizeConsultLanguage, readConsultBody } from "../../../../lib/상담입력검증";
import { askAIJson, languageNames } from "../../../../lib/탱글AI";
import { rateLimited } from "../../../../lib/호출제한";

import { isCrossSite } from "../../../../lib/요청출처";
type PhotoAI = { ai_generated: number; retouched: number; verdict: string; signals: string[] };

const clamp = (value: unknown) => Math.round(Math.max(0, Math.min(100, Number(value) || 0)));

/** 사용자가 동의한 경우에만, 브라우저에서 줄인 사진 한 장을 AI가 한 번 더 봅니다. 저장하지 않습니다. */
export async function POST(req: Request) {
  if (isCrossSite(req)) return NextResponse.json({ error: "요청 출처를 확인할 수 없습니다." }, { status: 403 });
  if (rateLimited(req, "ai-photo", 6)) return NextResponse.json({ error: "rate_limited" }, { status: 429 });
  try {
    const body = await readConsultBody(req, 600_000);
    const language = normalizeConsultLanguage(body.language);
    if (body.consent !== true) return NextResponse.json({ error: "사진을 AI로 보내는 데 동의해 주세요." }, { status: 400 });
    const image = typeof body.image === "string" ? body.image : "";
    const match = /^data:image\/jpeg;base64,([A-Za-z0-9+/=]+)$/.exec(image);
    if (!match || image.length > 560_000) {
      return NextResponse.json({ error: "사진 형식을 확인해 주세요." }, { status: 400 });
    }
    const head = Buffer.from(match[1].slice(0, 8), "base64");
    if (head.length < 3 || head[0] !== 0xff || head[1] !== 0xd8 || head[2] !== 0xff) {
      return NextResponse.json({ error: "유효한 JPEG 사진이 아닙니다." }, { status: 400 });
    }
    const ai = await askAIJson<PhotoAI>({
      system: `You check photos attached to clinic/treatment reviews on tangle.kr for signs of deception.
Estimate (0-100) how likely the photo is AI-generated, and how likely it was heavily retouched (face slimming, skin smoothing, warped background lines near the face, liquify, beauty filters, inconsistent lighting or shadows, repeated textures, malformed hands/teeth/ears/jewelry, text artifacts).
These are estimates, never proof. Do not identify the person or comment on their appearance or attractiveness.
Write in ${languageNames[language]}. Return JSON: {"ai_generated": number, "retouched": number, "verdict": string (one short sentence), "signals": string[] (2-5 short, concrete observations)}.`,
      user: "Check this review photo.",
      imageDataUrl: image,
      maxTokens: 500,
    });
    if (!ai || !Array.isArray(ai.signals)) return NextResponse.json({ error: "ai_unavailable" }, { status: 503 });
    return NextResponse.json({
      result: { ai_generated: clamp(ai.ai_generated), retouched: clamp(ai.retouched), verdict: String(ai.verdict ?? ""), signals: ai.signals.slice(0, 5).map(String) },
      source: "ai",
    }, { headers: { "Cache-Control": "private, no-store" } });
  } catch (error) {
    const known = error instanceof ConsultInputError;
    return NextResponse.json({ error: known ? error.message : "잠시 후 다시 시도해 주세요." }, { status: known ? error.status : 500 });
  }
}
