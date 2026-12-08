"use client";

import Link from "next/link";
import { useState } from "react";
import AnimatedCounter from "./숫자카운터";
import Arrow from "./화살표";

type ScenarioId = "skin" | "surgery" | "dental";

type Scenario = {
  id: ScenarioId;
  label: string;
  trialCost: number;
  informedCost: number;
  savingRate: number;
  summary: string;
};

const scenarios: Scenario[] = [
  {
    id: "skin",
    label: "피부 시술",
    trialCost: 240,
    informedCost: 148,
    savingRate: 38,
    summary: "중복 패키지와 불필요한 추가 샷을 덜어내고, 규격이 확인된 시술만 선택했을 때의 연간 비교 예시입니다.",
  },
  {
    id: "surgery",
    label: "성형 상담",
    trialCost: 850,
    informedCost: 560,
    savingRate: 34,
    summary: "충동적인 복합 수술이나 재수술 위험을 줄이고, 체형·기준에 맞는 단일 계획을 세웠을 때의 비교 예시입니다.",
  },
  {
    id: "dental",
    label: "치과 진료",
    trialCost: 320,
    informedCost: 215,
    savingRate: 33,
    summary: "재료·포함 항목을 사전에 비교해 과잉 보철과 불필요한 추가 처치를 예방했을 때의 비교 예시입니다.",
  },
];

/**
 * 화해 글로벌의 미니멀 데이터 스토리텔링 리듬을 반영한 탱글 핵심 지표 섹션.
 * - 순백 배경 + 옵시디언 블랙 + 아쿠아 민트(신뢰·절감) + 시그널 레드(광고 노이즈 경고)
 * - 제목 끝 마침표를 제거해 자연스러운 공식 플랫폼 문체를 유지합니다.
 */
export default function DataStorySection() {
  const [selected, setSelected] = useState<ScenarioId>("skin");
  const current = scenarios.find((item) => item.id === selected) ?? scenarios[0];
  const savedAmount = current.trialCost - current.informedCost;
  const informedRatio = Math.round((current.informedCost / current.trialCost) * 100);

  return (
    <section className="bg-white py-20 sm:py-28 lg:py-36" aria-labelledby="story-trust-title">
      <div className="shell max-w-[1180px] space-y-24 sm:space-y-32">
        {/* 1. 신뢰의 간극: 시중 후기 수 vs 믿을 수 있는 1% */}
        <div>
          <p className="eyebrow">DATA REALITY</p>
          <h2 id="story-trust-title" className="scroll-mt-24 mt-4 max-w-4xl text-[1.85rem] font-extrabold leading-[1.2] tracking-[-0.04em] text-[var(--color-carbon)] sm:text-[2.75rem] lg:text-[3.2rem]">
            수많은 병원 후기 속에서<br />
            <span className="text-[var(--mint)]">정말 믿을 수 있는 정보</span>는 얼마나{" "}
            <span className="whitespace-nowrap">될까요&nbsp;?</span>
          </h2>

          <div className="mt-12 grid gap-10 border-t border-[var(--hairline)] pt-10 md:grid-cols-[1.15fr_0.85fr] md:items-end lg:gap-16">
            <div>
              <p className="text-[13px] font-semibold text-[var(--color-muted)]">시중에 쌓인 온라인 병원·시술 후기 (추산)</p>
              <p className="mt-3 text-[clamp(2.5rem,6vw,4.5rem)] font-extrabold leading-none tracking-[-0.045em] text-[var(--color-carbon)]">
                <AnimatedCounter value={1200000} suffix="+건" duration={1700} />
              </p>
              <p className="mt-4 max-w-md text-[15px] leading-7 text-[var(--color-muted)]">
                체험단·후기 할인 이벤트·보정 사진·단순 칭찬 글이 섞여 있어, 겉모습만으로는 실제 경험과 광고를 가려내기 어렵습니다.
              </p>
            </div>

            <div className="border-t border-[var(--hairline)] pt-8 md:border-l md:border-t-0 md:pl-10 md:pt-0 lg:pl-14">
              <p className="text-[13px] font-semibold text-[var(--signal)]">광고·협찬을 걷어낸 신뢰 가능 비중</p>
              <p className="mt-3 text-[clamp(2.5rem,6vw,4.5rem)] font-extrabold leading-none tracking-[-0.045em] text-[var(--signal)]">
                <AnimatedCounter value={1} prefix="약 " suffix="% 미만?" duration={1250} />
              </p>
              <div className="mt-5" aria-hidden="true">
                <div className="h-2 w-full overflow-hidden rounded-full bg-[#eef2f5]">
                  <div className="h-full w-[3%] min-w-[10px] rounded-full bg-[var(--signal)] transition-all duration-700" />
                </div>
                <div className="mt-2 flex justify-between text-[12px] font-medium text-[var(--color-muted)]">
                  <span>검증 가능한 정보</span>
                  <span>광고·조건 미표기·과장 혼재</span>
                </div>
              </div>
              <Link
                href="/ai#review"
                className="mt-6 inline-flex items-center gap-1.5 text-[14px] font-semibold text-[var(--color-carbon)] underline decoration-[var(--mint)]/50 underline-offset-4 hover:text-[var(--mint)] hover:decoration-[var(--mint)]"
              >
                AI 가짜 후기 필터로 직접 확인하기<Arrow />
              </Link>
            </div>
          </div>
        </div>

        {/* 2. 시행착오 비용 vs 올바른 정보 기반 비용 (인터랙티브 시뮬레이션) */}
        <div className="border-t border-[var(--hairline)] pt-16 sm:pt-24">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="eyebrow">SMART PREVENTION</p>
              <h2 className="mt-4 text-[1.9rem] font-extrabold leading-[1.2] tracking-[-0.04em] text-[var(--color-carbon)] sm:text-[2.6rem] lg:text-[3rem]">
                불필요한 시술과 과잉 진료,<br />
                상담 전에 미리 예방하세요
              </h2>
            </div>

            <div
              role="tablist"
              aria-label="진료 분야별 비용 비교 예시"
              className="glass-pill inline-flex w-fit items-center gap-1 rounded-full p-1.5"
            >
              {scenarios.map((item) => {
                const active = item.id === selected;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSelected(item.id)}
                    className={`min-h-[40px] rounded-full px-4 text-[13.5px] font-semibold transition-all duration-200 ${
                      active
                        ? "bg-[var(--brand)] text-white shadow-[0_6px_18px_-8px_rgba(17,19,21,0.55)]"
                        : "text-[var(--color-muted)] hover:text-[var(--color-carbon)]"
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-12 grid gap-10 lg:grid-cols-3 lg:gap-12">
            <div>
              <p className="text-[13px] font-semibold text-[var(--color-muted)]">시행착오·과잉 시술 시 예상 비용</p>
              <p className="mt-3 text-[clamp(2.1rem,4.5vw,3.5rem)] font-extrabold leading-none tracking-[-0.04em] text-[#8d96a0] line-through decoration-[#cfd6dd] decoration-2">
                <AnimatedCounter value={current.trialCost} suffix="만 원" duration={950} />
              </p>
              <div className="mt-5 h-2 w-full rounded-full bg-[#e8edf1]" aria-hidden="true" />
              <p className="mt-3 text-[13px] leading-6 text-[var(--color-muted)]">규격 비교 없이 현장 권유에 따라 반복 결제한 경우</p>
            </div>

            <div>
              <p className="text-[13px] font-semibold text-[var(--color-carbon)]">올바른 정보를 알고 선택했을 때</p>
              <p className="mt-3 text-[clamp(2.1rem,4.5vw,3.5rem)] font-extrabold leading-none tracking-[-0.04em] text-[var(--color-carbon)]">
                <AnimatedCounter value={current.informedCost} suffix="만 원" duration={950} />
              </p>
              <div className="mt-5 h-2 w-full overflow-hidden rounded-full bg-[var(--brand-soft)]" aria-hidden="true">
                <div
                  className="h-full rounded-full bg-[var(--mint)] transition-all duration-500 ease-out"
                  style={{ width: `${informedRatio}%` }}
                />
              </div>
              <p className="mt-3 text-[13px] leading-6 text-[var(--color-muted)]">샷 수·용량·공개 가격을 확인하고 필요한 진료만 선택</p>
            </div>

            <div className="glass-surface flex flex-col justify-between rounded-[28px] p-6 sm:p-7">
              <div>
                <p className="text-[13px] font-semibold text-[var(--mint)]">기대 절감 효과</p>
                <p className="mt-2 text-[clamp(2.2rem,4.5vw,3.6rem)] font-extrabold leading-none tracking-[-0.045em] text-[var(--mint)]">
                  <AnimatedCounter value={current.savingRate} prefix="약 " suffix="%" duration={950} />
                </p>
                <p className="mt-3 text-[15px] font-bold text-[var(--color-carbon)]">
                  약 <AnimatedCounter value={savedAmount} suffix="만 원" duration={950} /> 절감 기대
                </p>
              </div>
              <p className="mt-4 text-[13px] leading-6 text-[var(--color-muted)]">{current.summary}</p>
            </div>
          </div>

          <p className="mt-8 text-[12px] leading-6 text-[var(--color-muted)]">
            * 위 수치와 절감률은 상담 전 규격·가격을 비교하는 합리적 소비의 이해를 돕기 위한 예시 시뮬레이션이며, 실제 진료비와 효과는 병원 및 개인 상태에 따라 달라집니다.
          </p>
        </div>

        {/* 3. 시간·헛걸음 절감 & 오진료 예방 */}
        <div className="grid gap-10 border-t border-[var(--hairline)] pt-16 sm:pt-20 md:grid-cols-2 lg:gap-20">
          <div>
            <p className="text-[13px] font-semibold text-[var(--mint)]">시간과 헛걸음 절감</p>
            <p className="mt-3 flex items-baseline gap-3 text-[clamp(2rem,4vw,3.2rem)] font-extrabold leading-none tracking-[-0.04em] text-[var(--color-carbon)]">
              <span className="text-[#8d96a0] line-through decoration-2">18시간</span>
              <span aria-hidden="true" className="text-[0.65em] text-[var(--mint)]">→</span>
              <AnimatedCounter value={2} suffix="시간" duration={1100} className="text-[var(--color-carbon)]" />
            </p>
            <h3 className="mt-5 text-[1.25rem] font-bold tracking-[-0.025em] text-[var(--color-carbon)]">
              나에게 맞는 병원 찾으려 예약하고 날린 시간, 헛걸음까지 줄이세요
            </h3>
            <p className="mt-3 text-[15px] leading-7 text-[var(--color-muted)]">
              발품 팔아 상담실을 돌며 같은 질문을 반복할 필요 없이, 공개 가격표와 상담 체크리스트로 핵심 후보만 먼저 추려 보세요.
            </p>
            <Link href="/prices" className="mt-5 inline-flex items-center gap-1.5 text-[14px] font-semibold text-[var(--color-carbon)] underline decoration-[var(--mint)]/50 underline-offset-4 hover:text-[var(--mint)] hover:decoration-[var(--mint)]">
              규격별 공개 가격표 보기<Arrow />
            </Link>
          </div>

          <div className="border-t border-[var(--hairline)] pt-10 md:border-l md:border-t-0 md:pl-12 md:pt-0 lg:pl-16">
            <p className="text-[13px] font-semibold text-[var(--mint)]">오진료·과잉진료 예방</p>
            <p className="mt-3 text-[clamp(2rem,4vw,3.2rem)] font-extrabold leading-none tracking-[-0.04em] text-[var(--color-carbon)]">
              <AnimatedCounter value={8} suffix="가지 서류 검증" duration={1150} />
            </p>
            <h3 className="mt-5 text-[1.25rem] font-bold tracking-[-0.025em] text-[var(--color-carbon)]">
              오진료를 예방하고, 신뢰할 수 있는 의료진에게 진료받으세요
            </h3>
            <p className="mt-3 text-[15px] leading-7 text-[var(--color-muted)]">
              의사면허·학위·행정처분·수술실 CCTV 운영 여부까지 서류로 확인하는 기준을 공개합니다. 탱글은 병원으로부터 광고비 0원을 원칙으로 합니다.
            </p>
            <Link href="/verified" className="mt-5 inline-flex items-center gap-1.5 text-[14px] font-semibold text-[var(--color-carbon)] underline decoration-[var(--mint)]/50 underline-offset-4 hover:text-[var(--mint)] hover:decoration-[var(--mint)]">
              서류 검증 기준 확인하기<Arrow />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
