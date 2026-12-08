"use client";

import { useEffect, useState } from "react";
import { GlassCheckbox } from "./UI위젯";

const CONSENT_KEY = "tangle:openai-text-consent:v1";

/**
 * Apple 5.1.2 / 개인정보보호법 제28조의8 대응:
 * 외부 AI(OpenAI, 미국) 전송 전 수신자·목적·보관 조건·거부 시 이용 가능 기능을 안내하고
 * 명시적 동의 여부를 세션/기기 단위로 관리합니다.
 */
export function useOpenAIConsent() {
  const [consented, setConsentedState] = useState(false);

  useEffect(() => {
    try {
      const saved = window.sessionStorage.getItem(CONSENT_KEY);
      if (saved === "true") {
        queueMicrotask(() => setConsentedState(true));
      }
    } catch {
      // storage unavailable
    }
  }, []);

  const setConsented = (next: boolean) => {
    setConsentedState(next);
    try {
      if (next) window.sessionStorage.setItem(CONSENT_KEY, "true");
      else window.sessionStorage.removeItem(CONSENT_KEY);
    } catch {
      // storage unavailable
    }
  };

  return { consented, setConsented };
}

export function OpenAIConsentBox({
  checked,
  onChange,
  ko = true,
  requireForAction = false,
  compact = false,
}: {
  checked: boolean;
  onChange: (next: boolean) => void;
  ko?: boolean;
  requireForAction?: boolean;
  compact?: boolean;
}) {
  return (
    <div className={`rounded-2xl border border-[var(--hairline)] bg-[var(--cream)] ${compact ? "p-3" : "p-4"}`}>
      <GlassCheckbox checked={checked} onChange={onChange} className={compact ? "text-[11.5px] leading-5 text-[var(--color-carbon)]" : "text-[13px] leading-6 text-[var(--color-carbon)]"}>
        <span>
          <strong className="font-semibold">
            {ko
              ? `${requireForAction ? "[필수]" : "[선택]"} 외부 AI(OpenAI, 미국) 전송 동의`
              : `${requireForAction ? "[Required]" : "[Optional]"} Send input to OpenAI (US) for AI response`}
          </strong>
          <span className="mt-0.5 block text-[11.5px] leading-5 text-[var(--color-muted)]">
            {ko
              ? "입력한 질문·시술 내용은 답변 생성을 위해 OpenAI로 전송됩니다. 탱글 서버는 저장하지 않으며, OpenAI 정책에 따라 부정사용 방지 목적으로 최대 30일 보관 후 삭제됩니다. 동의하지 않아도 탱글 공개 자료 기반 기본 안내를 이용할 수 있습니다. 이름·연락처는 입력하지 마세요."
              : "Your text is sent to OpenAI (US) to generate an answer. Tangle does not store it; OpenAI may retain API inputs up to 30 days for abuse monitoring. Without consent, basic local Tangle data remains available. Do not enter personal identifiers."}
          </span>
        </span>
      </GlassCheckbox>
    </div>
  );
}
