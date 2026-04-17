"use client";

import { useTheme } from "@/lib/theme";

export default function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();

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
        Light mode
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
        Dark mode
      </button>
    </div>
  );
}
