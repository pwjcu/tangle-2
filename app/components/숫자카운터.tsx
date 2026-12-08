"use client";

import { useEffect, useRef, useState } from "react";

type Props = {
  value: number;
  duration?: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
  className?: string;
};

function easeOutExpo(progress: number) {
  return progress >= 1 ? 1 : 1 - Math.pow(2, -10 * progress);
}

/**
 * 스크롤 진입 또는 값 변경 시 부드럽게 숫자가 변화하는 카운트업 컴포넌트.
 * tabular-nums를 고정해 자릿수 흔들림을 막고, reduced-motion 설정을 존중합니다.
 */
export default function AnimatedCounter({
  value,
  duration = 1450,
  prefix = "",
  suffix = "",
  decimals = 0,
  className = "",
}: Props) {
  const ref = useRef<HTMLSpanElement>(null);
  const currentRef = useRef(value);
  const hasEnteredRef = useRef(false);
  const [display, setDisplay] = useState(value);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      currentRef.current = value;
      const frame = requestAnimationFrame(() => setDisplay(value));
      return () => cancelAnimationFrame(frame);
    }

    let rafId = 0;

    const animateTo = (from: number, target: number) => {
      cancelAnimationFrame(rafId);
      const delta = target - from;
      if (delta === 0) return;
      const startedAt = performance.now();

      const step = (now: number) => {
        const elapsed = now - startedAt;
        const progress = Math.min(1, elapsed / duration);
        const next = from + delta * easeOutExpo(progress);
        currentRef.current = next;
        setDisplay(next);
        if (progress < 1) {
          rafId = requestAnimationFrame(step);
        } else {
          currentRef.current = target;
          setDisplay(target);
        }
      };

      rafId = requestAnimationFrame(step);
    };

    if (hasEnteredRef.current) {
      animateTo(currentRef.current, value);
      return () => cancelAnimationFrame(rafId);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          hasEnteredRef.current = true;
          animateTo(0, value);
          observer.disconnect();
        }
      },
      { threshold: 0.2 },
    );

    observer.observe(node);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(rafId);
    };
  }, [value, duration]);

  const formatted = new Intl.NumberFormat("ko-KR", {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(decimals > 0 ? Number(display.toFixed(decimals)) : Math.round(display));

  return (
    <span ref={ref} className={`tabular-nums ${className}`} aria-label={`${prefix}${new Intl.NumberFormat("ko-KR", { minimumFractionDigits: decimals, maximumFractionDigits: decimals }).format(value)}${suffix}`}>
      {prefix}
      {formatted}
      {suffix}
    </span>
  );
}
