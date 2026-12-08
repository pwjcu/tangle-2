import Link from "next/link";
import { useId } from "react";

/**
 * 탱글 공식 심볼 마크 & 워드마크.
 * - 옵시디언 블랙 스쿼클 안에 투명 아쿠아 민트 굴절 렌즈 + 탄력(탱글) 물방울을 결합한 기하학 심볼.
 * - 텍스트를 네모 안에 억지로 넣지 않고, 16px 파비콘부터 1024px 앱스토어 아이콘까지 선명하게 읽히도록 설계했습니다.
 */
export function TangleMark({ size = 36, inverse = false }: { size?: number; inverse?: boolean }) {
  const uid = useId().replace(/:/g, "");
  const gradMint = `tm-mint-${uid}`;
  const gradGlass = `tm-glass-${uid}`;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      className="shrink-0"
    >
      <defs>
        <linearGradient id={gradMint} x1="12" y1="14" x2="54" y2="38" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#67F0DF" />
          <stop offset="55%" stopColor="#00C4B4" />
          <stop offset="100%" stopColor="#009688" />
        </linearGradient>
        <linearGradient id={gradGlass} x1="20" y1="22" x2="44" y2="54" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor={inverse ? "#111315" : "#FFFFFF"} stopOpacity="0.98" />
          <stop offset="100%" stopColor={inverse ? "#242A30" : "#DFFBF7"} stopOpacity="0.82" />
        </linearGradient>
      </defs>

      {/* 스쿼클 베이스 */}
      <rect
        width="64"
        height="64"
        rx="18"
        fill={inverse ? "#FFFFFF" : "#111315"}
      />
      {/* 미세 상단 하이라이트 림 */}
      <rect
        x="1"
        y="1"
        width="62"
        height="62"
        rx="17"
        stroke={inverse ? "rgba(17,19,21,0.08)" : "rgba(255,255,255,0.14)"}
        strokeWidth="1.2"
      />

      {/* 상단 탄력 아크 (투명 아쿠아 민트 렌즈) */}
      <path
        d="M16 23.5C16 19.3579 19.3579 16 23.5 16H40.5C44.6421 16 48 19.3579 48 23.5C48 27.6421 44.6421 31 40.5 31H23.5C19.3579 31 16 27.6421 16 23.5Z"
        fill={`url(#${gradMint})`}
      />

      {/* 중앙 수직 크리스탈 드롭 (T 형태 + 탱글 탄력 물방울) */}
      <path
        d="M32 23.5C36.4183 23.5 40 27.0817 40 31.5V41C40 45.4183 36.4183 49 32 49C27.5817 49 24 45.4183 24 41V31.5C24 27.0817 27.5817 23.5 32 23.5Z"
        fill={`url(#${gradGlass})`}
      />

      {/* 렌즈 교차점 광택 아크 */}
      <circle cx="32" cy="31" r="4.2" fill="#00C4B4" fillOpacity="0.32" />
      <circle cx="32" cy="31" r="2.2" fill={inverse ? "#111315" : "#FFFFFF"} />
    </svg>
  );
}

export default function TangleLogo({
  size = "md",
  withWord = true,
  inverse = false,
}: {
  size?: "sm" | "md" | "lg";
  withWord?: boolean;
  inverse?: boolean;
}) {
  const iconPx = { sm: 30, md: 36, lg: 48 }[size];
  const koText = { sm: "text-[17px]", md: "text-[20px]", lg: "text-[26px]" }[size];
  const enText = { sm: "text-[11px]", md: "text-[12px]", lg: "text-[14px]" }[size];

  return (
    <Link href="/" aria-label="탱글 홈" className="group inline-flex items-center gap-2.5">
      <TangleMark size={iconPx} inverse={inverse} />
      {withWord && (
        <span className="inline-flex items-baseline gap-1.5">
          <span
            className={`font-extrabold tracking-[-0.045em] transition-opacity group-hover:opacity-80 ${koText} ${
              inverse ? "text-white" : "text-[var(--color-carbon)]"
            }`}
          >
            탱글
          </span>
          <span
            className={`font-semibold uppercase tracking-[0.06em] ${enText} ${
              inverse ? "text-white/60" : "text-[var(--mint)]"
            }`}
          >
            tangle
          </span>
        </span>
      )}
    </Link>
  );
}
