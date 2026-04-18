"use client";

import { useState, useEffect, useCallback } from "react";
import { useTheme } from "@/lib/theme";

export default function ScrollToTop() {
  const { theme } = useTheme();
  const [visible, setVisible] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [pressed, setPressed] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 400);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollToTop = useCallback(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  const isDark = theme === "dark";
  const bg = isDark ? "rgba(255,255,255,0.1)" : "rgba(0,0,0,0.06)";
  const bgHover = isDark ? "rgba(255,255,255,0.18)" : "rgba(0,0,0,0.12)";
  const stroke = isDark ? "#fff" : "#1e1e1e";

  let scale = 1;
  if (pressed) scale = 1.15;
  else if (hovered) scale = 1.1;

  return (
    <button
      onClick={scrollToTop}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => { setHovered(false); setPressed(false); }}
      onMouseDown={() => setPressed(true)}
      onMouseUp={() => setPressed(false)}
      aria-label="Scroll to top"
      style={{
        position: "fixed",
        bottom: "48px",
        right: "48px",
        zIndex: 50,
        width: "60px",
        height: "60px",
        borderRadius: "50%",
        background: hovered ? bgHover : bg,
        border: `0.5px solid ${isDark ? "rgba(255,255,255,0.2)" : "rgba(0,0,0,0.12)"}`,
        backdropFilter: "blur(10px)",
        WebkitBackdropFilter: "blur(10px)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        cursor: "pointer",
        opacity: visible ? 1 : 0,
        pointerEvents: visible ? "auto" : "none",
        transform: `scale(${scale})`,
        transition: "opacity 0.3s ease, transform 0.25s cubic-bezier(0.34, 1.56, 0.64, 1), background 0.2s ease",
      }}
    >
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={stroke} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 19V5" />
        <path d="M5 12l7-7 7 7" />
      </svg>
    </button>
  );
}
