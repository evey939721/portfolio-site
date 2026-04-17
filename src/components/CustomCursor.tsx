"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { useTheme } from "@/lib/theme";

export default function CustomCursor() {
  const { theme } = useTheme();
  const mainRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  const pos = useRef({ x: -100, y: -100 });
  const animRef = useRef<number>(0);
  const scaleRef = useRef(1);
  const velRef = useRef(0);
  const targetScale = useRef(1);
  const [visible, setVisible] = useState(false);

  const onMouseMove = useCallback((e: MouseEvent) => {
    pos.current = { x: e.clientX, y: e.clientY };
    if (!visible) setVisible(true);
  }, [visible]);

  const onMouseDown = useCallback(() => { targetScale.current = 1.4; }, []);
  const onMouseUp = useCallback(() => { targetScale.current = 1; }, []);
  const onMouseLeave = useCallback(() => setVisible(false), []);
  const onMouseEnter = useCallback(() => setVisible(true), []);

  useEffect(() => {
    document.addEventListener("mousemove", onMouseMove);
    document.addEventListener("mousedown", onMouseDown);
    document.addEventListener("mouseup", onMouseUp);
    document.documentElement.addEventListener("mouseleave", onMouseLeave);
    document.documentElement.addEventListener("mouseenter", onMouseEnter);
    return () => {
      document.removeEventListener("mousemove", onMouseMove);
      document.removeEventListener("mousedown", onMouseDown);
      document.removeEventListener("mouseup", onMouseUp);
      document.documentElement.removeEventListener("mouseleave", onMouseLeave);
      document.documentElement.removeEventListener("mouseenter", onMouseEnter);
    };
  }, [onMouseMove, onMouseDown, onMouseUp, onMouseLeave, onMouseEnter]);

  useEffect(() => {
    let startTime = Date.now();

    const loop = () => {
      const main = mainRef.current;
      const dot = dotRef.current;
      if (!main || !dot) { animRef.current = requestAnimationFrame(loop); return; }

      const now = Date.now();
      const t = (now - startTime) / 1000; // seconds

      // Breathing: ~1.5s cycle, 4px range on 18px (scale 0.78 to 1.22)
      const breathScale = 1 + Math.sin(t * 4.2) * 0.22;

      // Click spring: stiff with overshoot
      const stiffness = 0.3;
      const damping = 0.65;
      const force = (targetScale.current - scaleRef.current) * stiffness;
      velRef.current = (velRef.current + force) * damping;
      scaleRef.current += velRef.current;

      const totalScale = scaleRef.current * breathScale;

      // Main circle
      main.style.transform = `translate(${pos.current.x - 9}px, ${pos.current.y - 9}px) scale(${totalScale})`;

      // Orbiting dot: fast irregular motion, tighter orbit
      const ox = Math.cos(t * 3.7) * 12 + Math.cos(t * 5.3 + 2.1) * 5;
      const oy = Math.sin(t * 4.1 + 0.8) * 10 + Math.sin(t * 6.7 + 3.5) * 4;

      dot.style.transform = `translate(${pos.current.x - 2.5 + ox}px, ${pos.current.y - 2.5 + oy}px)`;

      animRef.current = requestAnimationFrame(loop);
    };
    animRef.current = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(animRef.current);
  }, []);

  const cursorColor = theme === "dark" ? "#ffffff" : "#1e1e1e";

  return (
    <>
      <style>{`* { cursor: none !important; }`}</style>
      <div
        ref={mainRef}
        style={{
          position: "fixed", top: 0, left: 0,
          width: "18px", height: "18px", borderRadius: "50%",
          background: cursorColor,
          pointerEvents: "none", zIndex: 99999,
          opacity: visible ? 1 : 0,
          transition: "opacity 0.15s ease",
          willChange: "transform",
        }}
      />
      <div
        ref={dotRef}
        style={{
          position: "fixed", top: 0, left: 0,
          width: "5px", height: "5px", borderRadius: "50%",
          background: cursorColor,
          pointerEvents: "none", zIndex: 99999,
          opacity: visible ? 0.85 : 0,
          transition: "opacity 0.15s ease",
          willChange: "transform",
        }}
      />
    </>
  );
}
