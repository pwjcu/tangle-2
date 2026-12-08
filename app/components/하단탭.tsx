"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLanguage } from "./LanguageProvider";
import { isActive, tabLinks, type TabIcon } from "./메뉴";

const paths: Record<TabIcon, React.ReactNode> = {
  specialist: <><circle cx="12" cy="7" r="3.2" /><path d="M4 21v-2a8 8 0 0 1 16 0v2M9 12l3 4 3-4" /></>,
  home: <path d="M4 10.5 12 4l8 6.5V20a1 1 0 0 1-1 1h-4.5v-6h-5v6H5a1 1 0 0 1-1-1v-9.5Z" />,
  clinic: <><path d="M5 21V8l7-4 7 4v13" /><path d="M12 10v6M9 13h6" /></>,
  verified: <><path d="M12 3 5 6v5.5c0 4.3 3 7.9 7 9.5 4-1.6 7-5.2 7-9.5V6l-7-3Z" /><path d="m9 12 2.2 2.2L15.5 10" /></>,
  price: <><path d="M4 12.5V5a1 1 0 0 1 1-1h7.5L20 11.5 12.5 19 4 12.5Z" /><circle cx="8.5" cy="8.5" r="1.3" /></>,
  ai: <><path d="M12 3.5l1.7 4.6 4.8 1.7-4.8 1.7L12 16.1l-1.7-4.6-4.8-1.7 4.8-1.7L12 3.5Z" /><path d="M18 15.5l.8 2 2 .8-2 .8-.8 2-.8-2-2-.8 2-.8.8-2Z" /></>,
  globe: <><circle cx="12" cy="12" r="8.5" /><path d="M3.5 12h17M12 3.5c2.3 2.4 3.4 5.2 3.4 8.5s-1.1 6.1-3.4 8.5c-2.3-2.4-3.4-5.2-3.4-8.5S9.7 5.9 12 3.5Z" /></>,
  offers: <><rect x="4" y="5" width="16" height="14" rx="2.5" /><path d="m4.5 7 7.5 5.5L19.5 7" /></>,
};

/** 휴대폰 화면 하단에 떠 있는 리퀴드 글라스 탭바. PC(768px 이상)에서는 보이지 않습니다. */
export default function BottomTabs() {
  const pathname = usePathname();
  const { language } = useLanguage();
  const tabs = tabLinks[language === "ko" ? "ko" : "global"];
  return (
    <nav
      aria-label={language === "ko" ? "하단 메뉴" : "Bottom menu"}
      className="pointer-events-none fixed inset-x-0 bottom-0 z-40 px-3 pb-[max(10px,env(safe-area-inset-bottom))] md:hidden print:hidden"
    >
      <ul className={`glass-dock pointer-events-auto mx-auto grid h-[62px] max-w-md rounded-[26px] px-1.5 ${tabs.length === 6 ? "grid-cols-6" : "grid-cols-5"}`}>
        {tabs.map((tab) => {
          const active = isActive(pathname, tab.match);
          return (
            <li key={tab.href} className="flex items-center justify-center">
              <Link
                href={tab.href}
                aria-current={active ? "page" : undefined}
                className={`flex h-[50px] w-full flex-col items-center justify-center gap-0.5 rounded-[20px] text-[11px] font-semibold transition-all duration-200 ${
                  active
                    ? "bg-[var(--brand)] text-white shadow-[0_8px_18px_-8px_rgba(23,58,49,0.65)]"
                    : "text-[var(--color-muted)] hover:text-[var(--color-carbon)]"
                }`}
              >
                <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={active ? 2.1 : 1.7} strokeLinecap="round" strokeLinejoin="round">
                  {paths[tab.icon]}
                </svg>
                <span>{tab.label}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
