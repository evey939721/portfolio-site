"use client";

import { useTheme } from "@/lib/theme";
import { useLang } from "@/lib/i18n";

export default function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  const { t } = useLang();

  return (
    <div
      className="flex items-center gap-[12px] text-[14px] leading-[1.2]"
      style={{ fontFamily: "Arial, sans-serif" }}
    >
      <button
        onClick={theme === "dark" ? toggleTheme : undefined}
        className="transition-colors"
        style={{
          color: theme === "light" ? "var(--text-primary)" : "var(--text-80)",
          fontWeight: theme === "light" ? 700 : 400,
          cursor: theme === "dark" ? "pointer" : "default",
        }}
      >
        {t("theme.light")}
      </button>
      <span style={{ color: "var(--text-subtle)" }}>/</span>
      <button
        onClick={theme === "light" ? toggleTheme : undefined}
        className="transition-colors"
        style={{
          color: theme === "dark" ? "var(--text-primary)" : "var(--text-subtle)",
          fontWeight: theme === "dark" ? 700 : 400,
          cursor: theme === "light" ? "pointer" : "default",
        }}
      >
        {t("theme.dark")}
      </button>
    </div>
  );
}
