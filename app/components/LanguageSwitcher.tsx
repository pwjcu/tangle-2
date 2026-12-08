"use client";

import { languageLabels, supportedLanguages, type SupportedLanguage } from "../../lib/i18n";
import { useLanguage } from "./LanguageProvider";
import { GlassSelect } from "./UI위젯";

const languageOptions = supportedLanguages.map((code) => ({
  value: code,
  label: languageLabels[code],
}));

export default function LanguageSwitcher({ compact = false, compactLight = false }: { compact?: boolean; compactLight?: boolean }) {
  const { language, setLanguage, t } = useLanguage();

  return (
    <GlassSelect
      value={language}
      options={languageOptions}
      onChange={(next) => setLanguage(next as SupportedLanguage)}
      ariaLabel={t("language.label")}
      compact={compact || compactLight}
      dark={compact}
      align="right"
      icon={
        <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
          <circle cx="12" cy="12" r="9" />
          <path d="M3 12h18M12 3c2.5 2.7 3.8 5.7 3.8 9s-1.3 6.3-3.8 9c-2.5-2.7-3.8-5.7-3.8-9S9.5 5.7 12 3Z" />
        </svg>
      }
    />
  );
}
