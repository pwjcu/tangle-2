"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { getPublicPriceGroups, formatWon } from "@/lib/공개시술가격";
import Arrow from "./화살표";
import { TangleMark } from "./탱글로고";

type PreviewItem = {
  id: string;
  tab: string;
  spec: string;
  price: string;
  basis: string;
  href: string;
};

function buildPreview(
  id: string,
  tab: string,
  treatmentName: string,
  variantMatch: string,
  kind: "regular" | "event",
  specLabel: string,
  fallbackPrice: string,
): PreviewItem {
  const group = getPublicPriceGroups(treatmentName).find(
    (g) => g.variant === variantMatch && g.kind === kind && g.taxKnown && g.averageWon !== null,
  );
  const kindLabel = kind === "event" ? "이벤트 평균" : "일반가 평균";
  return {
    id,
    tab,
    spec: specLabel,
    price: group?.averageWon ? formatWon(group.averageWon) : fallbackPrice,
    basis: group
      ? `서울 공개 ${kindLabel} · VAT 포함 · ${group.samples.length}곳 원문 확인`
      : `서울 공개 ${kindLabel} · VAT 포함`,
    href: `/prices/${encodeURIComponent(treatmentName)}`,
  };
}

const previews: PreviewItem[] = [
  buildPreview("thermage", "써마지 600샷", "써마지", "FLX 600샷", "event", "써마지 FLX · 600샷", "2,279,750원"),
  buildPreview("rejuran", "리쥬란 2cc", "리쥬란", "힐러 2cc", "regular", "리쥬란 힐러 · 2cc", "298,100원"),
  buildPreview("ultherapy", "울쎄라 300샷", "울쎄라피 프라임", "300샷", "regular", "울쎄라피 프라임 · 300샷", "1,471,250원"),
];

/**
 * 마우스 호버(PC)와 손끝 터치(모바일)에 반응해 3D로 기울어지고 유리 광택이 따라 움직이는
 * 탱글 핵심 기능(광고 필터 · 규격별 공개가 · 서류 검증) 리퀴드 글라스 프리뷰 카드 스택.
 */
export default function LiquidPreviewCard() {
  const stageRef = useRef<HTMLDivElement>(null);
  const [activeId, setActiveId] = useState<string>("thermage");
  const [tilt, setTilt] = useState({ rx: 3, ry: -5, gx: 68, gy: 24, interacting: false });

  const current = previews.find((item) => item.id === activeId) ?? previews[0];

  const updatePointer = (clientX: number, clientY: number) => {
    const el = stageRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = Math.max(0, Math.min(1, (clientX - rect.left) / rect.width));
    const py = Math.max(0, Math.min(1, (clientY - rect.top) / rect.height));
    setTilt({
      rx: (0.5 - py) * 14,
      ry: (px - 0.5) * 16,
      gx: Math.round(px * 100),
      gy: Math.round(py * 100),
      interacting: true,
    });
  };

  const resetTilt = () => {
    setTilt({ rx: 3, ry: -5, gx: 68, gy: 24, interacting: false });
  };

  return (
    <div
      ref={stageRef}
      onPointerMove={(event) => updatePointer(event.clientX, event.clientY)}
      onPointerDown={(event) => updatePointer(event.clientX, event.clientY)}
      onPointerUp={resetTilt}
      onPointerLeave={resetTilt}
      onPointerCancel={resetTilt}
      style={{ perspective: "1100px", touchAction: "pan-y" }}
      className="relative mx-auto w-full max-w-[430px] select-none overflow-x-clip px-1 py-6 sm:overflow-visible sm:px-0 sm:py-8"
      aria-label="탱글 규격별 가격 비교 및 광고 필터 미리보기"
    >
      {/* 은은한 투명 아쿠아 민트 오라 */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-4 rounded-[40px] opacity-85 blur-3xl"
        style={{
          background:
            "radial-gradient(circle at 28% 24%, rgba(0, 196, 180, 0.20), transparent 58%), radial-gradient(circle at 78% 76%, rgba(17, 19, 21, 0.08), transparent 55%)",
        }}
      />

      <div
        style={{
          transform: `rotateX(${tilt.rx.toFixed(2)}deg) rotateY(${tilt.ry.toFixed(2)}deg)`,
          transformStyle: "preserve-3d",
          transition: tilt.interacting
            ? "transform 90ms cubic-bezier(0.2, 0.8, 0.2, 1)"
            : "transform 550ms cubic-bezier(0.16, 1, 0.3, 1)",
        }}
        className="relative"
      >
        {/* 뒤쪽 레이어: 차단된 광고·협찬 노이즈 */}
        <div
          aria-hidden="true"
          style={{ transform: "translateZ(-26px) translate(-12px, -16px)" }}
          className="pointer-events-none absolute inset-x-4 top-0 rounded-[24px] border border-[var(--hairline)] bg-white/65 px-4 py-3 backdrop-blur-md"
        >
          <div className="flex items-center justify-between gap-2 text-[11.5px]">
            <span className="font-semibold text-[var(--signal)]">광고·체험단 신호 감지</span>
            <span className="text-[var(--color-muted-light)] line-through">인생병원 무조건 강추 · 모델가</span>
          </div>
        </div>

        {/* 메인 리퀴드 글라스 카드 */}
        <div className="relative mt-5 overflow-hidden rounded-[28px] border border-white/90 bg-white/85 p-5 shadow-[0_24px_56px_-22px_rgba(17,19,21,0.18),inset_0_1px_0_rgba(255,255,255,0.98)] backdrop-blur-2xl sm:p-6">
          {/* 손끝·마우스를 따라 움직이는 유리 빛 반사 */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 transition-opacity duration-300"
            style={{
              background: `radial-gradient(280px circle at ${tilt.gx}% ${tilt.gy}%, rgba(0, 196, 180, 0.14), rgba(255, 255, 255, 0.32) 38%, transparent 72%)`,
            }}
          />

          <div className="relative">
            {/* 상단 상태바 */}
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-2 text-[12.5px] font-bold text-[var(--color-carbon)]">
                <TangleMark size={20} />
                공개 시술가 비교
              </span>
              <span className="rounded-full bg-[var(--sand)] px-2.5 py-1 text-[11px] font-semibold text-[var(--color-muted)]">
                광고비 0원
              </span>
            </div>

            {/* 카드 내 인터랙티브 시술 전환 칩 */}
            <div className="mt-4 flex gap-1.5" role="tablist" aria-label="미리보기 시술 선택">
              {previews.map((item) => {
                const active = item.id === activeId;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveId(item.id)}
                    className={`min-h-[34px] flex-1 whitespace-nowrap rounded-full px-2 text-[11.5px] font-semibold transition sm:px-2.5 sm:text-[12px] ${
                      active
                        ? "bg-[var(--brand)] text-white shadow-[0_6px_14px_-6px_rgba(17,19,21,0.5)]"
                        : "bg-[var(--cream)] text-[var(--color-muted)] hover:text-[var(--color-carbon)]"
                    }`}
                  >
                    {item.tab}
                  </button>
                );
              })}
            </div>

            {/* 핵심 가격 디스플레이 */}
            <div className="mt-5 rounded-[20px] bg-[var(--cream)] p-4">
              <p className="text-[12.5px] font-medium text-[var(--color-muted)]">{current.spec}</p>
              <p className="tabular-nums mt-1.5 text-[2rem] font-extrabold leading-none tracking-[-0.04em] text-[var(--color-carbon)]">
                {current.price}
              </p>
              <p className="mt-2 text-[12px] leading-5 text-[var(--color-muted)]">{current.basis}</p>
            </div>

            {/* 3가지 투명성 체크포인트 */}
            <ul className="mt-4 space-y-2 border-t border-[var(--hairline)] pt-4 text-[13px] font-medium text-[var(--color-carbon)]">
              {[
                "같은 샷 수·용량 규격 기준으로 비교",
                "병원 공식 공개 가격 원문 바로 확인",
                "의사면허·학위·CCTV 8가지 서류 검증",
              ].map((line) => (
                <li key={line} className="flex items-center gap-2.5">
                  <span className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[var(--brand-soft)] text-[var(--mint-text)]">
                    <svg aria-hidden="true" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M5 12.5 9.5 17 19 7.5" />
                    </svg>
                  </span>
                  <span>{line}</span>
                </li>
              ))}
            </ul>

            <div className="mt-5 flex items-center justify-between border-t border-[var(--hairline)] pt-3.5">
              <span className="text-[11.5px] text-[var(--color-muted-light)]">터치하거나 움직여 보세요</span>
              <Link
                href={current.href}
                className="inline-flex items-center gap-1 text-[13px] font-bold text-[var(--color-carbon)] hover:text-[var(--mint)]"
              >
                가격표 열기<Arrow />
              </Link>
            </div>
          </div>
        </div>

        {/* 전경 플로팅 글라스 배지 (입체 깊이감) */}
        <div
          aria-hidden="true"
          style={{ transform: "translateZ(34px)" }}
          className="glass-pill pointer-events-none absolute -bottom-3 -left-2 hidden items-center gap-2 px-3.5 py-2 text-[12px] font-semibold text-[var(--color-carbon)] sm:inline-flex"
        >
          <span className="h-2 w-2 rounded-full bg-[#00c4b4]" />
          AI 가짜 후기 필터 통과
        </div>
      </div>
    </div>
  );
}
