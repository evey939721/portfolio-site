"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import { useLang } from "@/lib/i18n";

export default function Header() {
  const pathname = usePathname();
  const { t } = useLang();
  const isWork = pathname === "/" || pathname.startsWith("/work");
  const isAbout = pathname === "/about";
  const isDetail = pathname.startsWith("/work/");
  const isHome = pathname === "/";

  const [scrolledPastName, setScrolledPastName] = useState(false);

  useEffect(() => {
    if (!isHome) { setScrolledPastName(false); return; }
    const onScroll = () => {
      setScrolledPastName(window.scrollY > 175);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [isHome]);

  const leftText = isDetail
    ? null
    : (isHome && scrolledPastName)
      ? "EVEY GUAN"
      : t("nav.portfolio");

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 h-[50px]"
      style={{
        backgroundColor: "var(--header-bg)",
        borderBottom: "0.5px solid var(--border-color)",
      }}
    >
      <div className="absolute left-4 md:left-[44px] top-0 h-full flex items-center">
        {isDetail ? (
          <Link
            href="/"
            className="flex items-center gap-[6px] text-[14px] transition-opacity hover:opacity-70"
            style={{ fontFamily: "Arial, sans-serif", color: "var(--text-primary)" }}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M19 12H5" /><path d="M12 19l-7-7 7-7" />
            </svg>
            {t("nav.back")}
          </Link>
        ) : (
          <span
            className="text-[14px]"
            style={{
              fontFamily: "Arial, sans-serif",
              color: "var(--text-primary)",
              transition: "opacity 0.3s ease",
            }}
          >
            {leftText}
          </span>
        )}
      </div>

      <nav
        className="absolute left-1/2 top-0 h-full flex items-center gap-12 md:gap-[106px]"
        style={{ transform: "translateX(-50%)" }}
      >
        <Link
          href="/"
          className="relative text-[14px] transition-opacity group/work h-full flex items-center"
          style={{
            fontFamily: "Arial, sans-serif",
            fontWeight: isWork ? 700 : 400,
            color: "var(--text-primary)",
            opacity: isWork ? 1 : 0.8,
          }}
        >
          {t("nav.work")}
          <span className="absolute bottom-0 left-1/2 h-[3px] group-hover/work:w-[16px] w-0 transition-all duration-300 ease-out" style={{ transform: "translateX(-50%)", background: "var(--text-primary)" }} />
        </Link>
        <Link
          href="/about"
          className="relative text-[14px] transition-opacity group/about h-full flex items-center"
          style={{
            fontFamily: "Arial, sans-serif",
            fontWeight: isAbout ? 700 : 400,
            color: "var(--text-primary)",
            opacity: isAbout ? 1 : 0.8,
          }}
        >
          {t("nav.about")}
          <span className="absolute bottom-0 left-1/2 h-[3px] group-hover/about:w-[16px] w-0 transition-all duration-300 ease-out" style={{ transform: "translateX(-50%)", background: "var(--text-primary)" }} />
        </Link>
      </nav>

      <div className="absolute right-4 md:right-[44px] top-0 h-full flex items-center">
        <span
          className="text-[14px]"
          style={{ fontFamily: "Arial, sans-serif", color: "var(--text-primary)" }}
        >
          2015 - 2026
        </span>
      </div>
    </header>
  );
}
