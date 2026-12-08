"use client";

import { useState } from "react";

type CapacitorShare = {
  isNativePlatform?: () => boolean;
  Plugins?: {
    Share?: {
      share?: (options: { title: string; text?: string; url: string; dialogTitle?: string }) => Promise<void>;
    };
  };
};

type Props = {
  title: string;
  text?: string;
  label?: string;
  className?: string;
};

/** 네이티브 공유창(iOS/Android/Web Share API)을 우선 사용하고, 미지원 환경에서는 링크를 복사합니다. */
export default function ShareButton({ title, text, label = "공유하기", className }: Props) {
  const [status, setStatus] = useState("");

  const handleShare = async () => {
    const url = window.location.href;
    const cap = (window as unknown as { Capacitor?: CapacitorShare }).Capacitor;
    try {
      if (cap?.isNativePlatform?.() && cap.Plugins?.Share?.share) {
        await cap.Plugins.Share.share({ title, text: text ?? title, url, dialogTitle: label });
        return;
      }
      if (navigator.share) {
        await navigator.share({ title, text: text ?? title, url });
        return;
      }
      if (navigator.clipboard) {
        await navigator.clipboard.writeText(url);
        setStatus("링크를 복사했어요");
        setTimeout(() => setStatus(""), 2500);
        return;
      }
      setStatus("주소창의 링크를 복사해 주세요");
    } catch (error) {
      if (error instanceof Error && (error.name === "AbortError" || /cancel/i.test(error.message))) return;
      setStatus("공유를 열지 못했어요");
    }
  };

  return (
    <span className="inline-flex items-center gap-2">
      <button
        type="button"
        onClick={() => void handleShare()}
        className={
          className ??
          "inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-[var(--color-silver-mist)] bg-white px-4 py-2 text-[13px] font-semibold text-[var(--brand)] hover:border-[var(--brand)]"
        }
      >
        <svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M4 12v7a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-7" />
          <polyline points="16 6 12 2 8 6" />
          <line x1="12" y1="2" x2="12" y2="15" />
        </svg>
        {label}
      </button>
      {status && (
        <span role="status" aria-live="polite" className="text-xs font-medium text-[var(--brand)]">
          {status}
        </span>
      )}
    </span>
  );
}
