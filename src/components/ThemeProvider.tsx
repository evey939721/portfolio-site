"use client";

import { useState, useEffect, type ReactNode } from "react";
import { ThemeContext, type Theme } from "@/lib/theme";
import { LangContext, type Lang, createT } from "@/lib/i18n";

export default function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<Theme>("dark");
  const [lang, setLang] = useState<Lang>("en");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const storedTheme = localStorage.getItem("theme") as Theme | null;
    if (storedTheme) {
      setTheme(storedTheme);
    } else if (window.matchMedia("(prefers-color-scheme: light)").matches) {
      setTheme("light");
    }
    const storedLang = localStorage.getItem("lang") as Lang | null;
    if (storedLang) setLang(storedLang);
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted) return;
    const root = document.documentElement;
    if (theme === "dark") {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
    localStorage.setItem("theme", theme);
  }, [theme, mounted]);

  useEffect(() => {
    if (!mounted) return;
    localStorage.setItem("lang", lang);
    const root = document.documentElement;
    if (lang === "zh") {
      root.classList.add("lang-zh");
    } else {
      root.classList.remove("lang-zh");
    }
  }, [lang, mounted]);

  const toggleTheme = () => setTheme((prev) => (prev === "dark" ? "light" : "dark"));
  const toggleLang = () => setLang((prev) => (prev === "en" ? "zh" : "en"));
  const t = createT(lang);

  if (!mounted) {
    return <div style={{ visibility: "hidden" }}>{children}</div>;
  }

  return (
    <ThemeContext value={{ theme, toggleTheme }}>
      <LangContext value={{ lang, toggleLang, t }}>
        {children}
      </LangContext>
    </ThemeContext>
  );
}
