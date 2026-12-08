"use client";

import { useEffect, useId, useRef, useState } from "react";

export type SelectOption = { value: string; label: string };

/**
 * 네이티브 <select>를 대체하는 접근성 기반 리퀴드 글라스 드롭다운.
 */
export function GlassSelect({
  value,
  options,
  onChange,
  ariaLabel,
  icon,
  compact = false,
  dark = false,
  align = "left",
  className = "",
}: {
  value: string;
  options: readonly SelectOption[];
  onChange: (value: string) => void;
  ariaLabel: string;
  icon?: React.ReactNode;
  compact?: boolean;
  dark?: boolean;
  align?: "left" | "right";
  className?: string;
}) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const listId = useId();
  const current = options.find((opt) => opt.value === value) ?? options[0];

  useEffect(() => {
    if (!open) return;
    const onOutside = (event: MouseEvent) => {
      if (rootRef.current && !rootRef.current.contains(event.target as Node)) setOpen(false);
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("mousedown", onOutside);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("mousedown", onOutside);
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const triggerTone = dark
    ? "border-white/20 bg-white/10 text-white hover:bg-white/15"
    : "glass-pill text-[var(--color-carbon)] hover:border-[var(--brand)]/40";

  return (
    <div ref={rootRef} className={`relative inline-block ${className}`}>
      <button
        type="button"
        aria-label={ariaLabel}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listId}
        onClick={() => setOpen((prev) => !prev)}
        className={`inline-flex items-center justify-between gap-2 rounded-full border transition-all ${
          compact ? "min-h-[38px] px-3 py-1.5 text-[12.5px] font-semibold" : "min-h-[44px] px-4 py-2 text-[14px] font-semibold"
        } ${triggerTone}`}
      >
        <span className="inline-flex items-center gap-1.5 truncate">
          {icon}
          <span>{current?.label}</span>
        </span>
        <svg
          aria-hidden="true"
          width="14"
          height="14"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={`shrink-0 opacity-70 transition-transform duration-200 ${open ? "rotate-180" : ""}`}
        >
          <path d="m6 9 6 6 6-6" />
        </svg>
      </button>

      {open && (
        <ul
          id={listId}
          role="listbox"
          aria-label={ariaLabel}
          className={`glass-popover absolute z-50 mt-2 min-w-[164px] overflow-hidden rounded-2xl p-1.5 ${
            align === "right" ? "right-0" : "left-0"
          }`}
        >
          {options.map((opt) => {
            const active = opt.value === value;
            return (
              <li key={opt.value} role="option" aria-selected={active}>
                <button
                  type="button"
                  onClick={() => {
                    onChange(opt.value);
                    setOpen(false);
                  }}
                  className={`flex min-h-[40px] w-full items-center justify-between gap-3 rounded-xl px-3 py-2 text-left text-[13.5px] font-medium transition ${
                    active
                      ? "bg-[var(--brand)] text-white"
                      : "text-[var(--color-carbon)] hover:bg-[var(--brand-soft)]/70"
                  }`}
                >
                  <span>{opt.label}</span>
                  {active && (
                    <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M5 12.5 9.5 17 19 7.5" />
                    </svg>
                  )}
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}

/**
 * 네이티브 브라우저 체크박스를 대체하는 커스텀 체크박스.
 */
export function GlassCheckbox({
  checked,
  onChange,
  children,
  required = false,
  className = "",
}: {
  checked: boolean;
  onChange: (checked: boolean) => void;
  children: React.ReactNode;
  required?: boolean;
  className?: string;
}) {
  return (
    <label className={`group flex min-h-[44px] cursor-pointer items-start gap-3 select-none ${className}`}>
      <input
        type="checkbox"
        checked={checked}
        required={required}
        onChange={(event) => onChange(event.target.checked)}
        className="peer sr-only"
      />
      <span
        aria-hidden="true"
        className={`mt-0.5 flex h-[22px] w-[22px] shrink-0 items-center justify-center rounded-[7px] border transition-all duration-200 peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-[var(--accent)] ${
          checked
            ? "border-[var(--brand)] bg-[var(--brand)] text-white shadow-[0_4px_12px_-4px_rgba(23,58,49,0.55)]"
            : "border-[var(--hairline-strong)] bg-white/85 text-transparent group-hover:border-[var(--brand)]"
        }`}
      >
        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
          <path d="M5 12.5 9.5 17 19 7.5" />
        </svg>
      </span>
      <span className="flex-1">{children}</span>
    </label>
  );
}

/**
 * 기본 <details> 삼각형 위젯을 대체하는 커스텀 아코디언/접기 패널.
 */
export function GlassDisclosure({
  summary,
  children,
  defaultOpen = false,
  className = "",
  summaryClassName = "",
  contentClassName = "",
  id,
}: {
  summary: React.ReactNode;
  children: React.ReactNode;
  defaultOpen?: boolean;
  className?: string;
  summaryClassName?: string;
  contentClassName?: string;
  id?: string;
}) {
  const [open, setOpen] = useState(defaultOpen);
  const contentId = useId();

  return (
    <div id={id} className={className}>
      <button
        type="button"
        aria-expanded={open}
        aria-controls={contentId}
        onClick={() => setOpen((prev) => !prev)}
        className={`flex min-h-[44px] w-full items-center justify-between gap-3 text-left transition ${summaryClassName}`}
      >
        <span className="flex-1">{summary}</span>
        <svg
          aria-hidden="true"
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={`shrink-0 opacity-65 transition-transform duration-200 ${open ? "rotate-180" : ""}`}
        >
          <path d="m6 9 6 6 6-6" />
        </svg>
      </button>
      {open && (
        <div id={contentId} className={contentClassName}>
          {children}
        </div>
      )}
    </div>
  );
}
