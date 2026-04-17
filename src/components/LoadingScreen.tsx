"use client";

import { useState, useEffect, useCallback } from "react";
import { projects } from "@/data/projects";
import { assetPath } from "@/lib/basePath";

function getAllHomeImages(): string[] {
  const urls: string[] = [];
  for (const p of projects) {
    if (p.coverImage) urls.push(p.coverImage);
    if (p.hoverImage) urls.push(p.hoverImage);
    if (p.hoverImageDark) urls.push(p.hoverImageDark);
  }
  return urls.filter(Boolean);
}

export default function LoadingScreen() {
  const [progress, setProgress] = useState(0);
  const [done, setDone] = useState(false);
  const [hidden, setHidden] = useState(false);

  const preload = useCallback(async () => {
    const images = getAllHomeImages();
    const total = images.length;
    if (total === 0) { setProgress(100); setDone(true); return; }

    let loaded = 0;
    await Promise.all(
      images.map(
        (src) =>
          new Promise<void>((resolve) => {
            const img = new Image();
            img.onload = img.onerror = () => {
              loaded++;
              setProgress(Math.round((loaded / total) * 100));
              resolve();
            };
            img.src = assetPath(src);
          })
      )
    );
    setDone(true);
  }, []);

  useEffect(() => {
    preload();
  }, [preload]);

  useEffect(() => {
    if (done) {
      const t = setTimeout(() => setHidden(true), 500);
      return () => clearTimeout(t);
    }
  }, [done]);

  if (hidden) return null;

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 100000,
        background: "#000",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        opacity: done ? 0 : 1,
        transition: "opacity 0.45s ease",
        pointerEvents: done ? "none" : "auto",
      }}
    >
      <span
        style={{
          fontFamily: "'Parabole', serif",
          fontSize: "100px",
          color: "#fff",
          letterSpacing: "-2px",
        }}
      >
        {progress}%
      </span>
    </div>
  );
}
