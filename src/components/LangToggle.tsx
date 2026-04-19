"use client";

import { useLang } from "@/lib/i18n";

export default function LangToggle() {
  const { lang, toggleLang } = useLang();

  return (
    <div
      className="flex items-center gap-[12px] text-[14px] leading-[1.2]"
      style={{ fontFamily: "Arial, sans-serif" }}
    >
      <button
        onClick={lang === "zh" ? toggleLang : undefined}
        className="transition-colors"
        style={{
          color: lang === "en" ? "var(--text-primary)" : "var(--text-80)",
          fontWeight: lang === "en" ? 700 : 400,
          cursor: lang === "zh" ? "pointer" : "default",
        }}
      >
        EN
      </button>
      <span style={{ color: "var(--text-subtle)" }}>/</span>
      <button
        onClick={lang === "en" ? toggleLang : undefined}
        className="transition-colors"
        style={{
          color: lang === "zh" ? "var(--text-primary)" : "var(--text-subtle)",
          fontWeight: lang === "zh" ? 700 : 400,
          cursor: lang === "en" ? "pointer" : "default",
        }}
      >
        CN
      </button>
    </div>
  );
}
