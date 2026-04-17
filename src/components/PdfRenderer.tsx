"use client";

import { useEffect, useState, useCallback } from "react";
import { assetPath } from "@/lib/basePath";

interface PdfRendererProps {
  src: string;
  onPageClick?: (pageDataUrl: string) => void;
}

export default function PdfRenderer({ src, onPageClick }: PdfRendererProps) {
  const [pages, setPages] = useState<string[]>([]);
  const [error, setError] = useState<string | null>(null);

  const renderPdf = useCallback(async () => {
    try {
      const pdfjsLib = await import("pdfjs-dist");
      pdfjsLib.GlobalWorkerOptions.workerSrc = assetPath("/pdf.worker.min.mjs");

      const pdf = await pdfjsLib.getDocument(src).promise;
      const urls: string[] = [];

      for (let i = 1; i <= pdf.numPages; i++) {
        const page = await pdf.getPage(i);
        const viewport = page.getViewport({ scale: 2 });
        const canvas = document.createElement("canvas");
        canvas.width = viewport.width;
        canvas.height = viewport.height;
        const ctx = canvas.getContext("2d")!;
        await page.render({
          canvasContext: ctx as object,
          viewport,
        } as never).promise;
        urls.push(canvas.toDataURL("image/jpeg", 0.9));
      }

      setPages(urls);
    } catch (err) {
      console.error("PDF render error:", err);
      setError(String(err));
    }
  }, [src]);

  useEffect(() => {
    renderPdf();
  }, [renderPdf]);

  if (error) {
    return (
      <div style={{ padding: "20px", color: "var(--text-muted)", fontSize: "13px" }}>
        <a
          href={src}
          target="_blank"
          rel="noopener noreferrer"
          style={{ color: "var(--text-primary)", textDecoration: "underline" }}
        >
          Download PDF
        </a>
      </div>
    );
  }

  if (pages.length === 0) {
    return (
      <div style={{ gridColumn: "1 / -1", display: "flex", justifyContent: "center", alignItems: "center", padding: "40px", height: "calc(100vh - 160px)" }}>
        <div style={{ display: "flex", gap: "6px", alignItems: "flex-end", height: "30px" }}>
          {[0, 1, 2, 3, 4].map((i) => (
            <div
              key={i}
              style={{
                width: "14px",
                height: "14px",
                borderRadius: "50%",
                background: "white",
                animation: `pdfBounce 1.2s ease-in-out ${i * 0.12}s infinite`,
              }}
            />
          ))}
        </div>
        <style>{`
          @keyframes pdfBounce {
            0%, 60%, 100% { transform: translateY(0); }
            30% { transform: translateY(-14px); }
          }
        `}</style>
      </div>
    );
  }

  return (
    <>
      {pages.map((dataUrl, i) => (
        <div
          key={`${src}-p${i}`}
          onClick={() => onPageClick?.(dataUrl)}
          style={{
            borderRadius: "6px",
            overflow: "hidden",
            cursor: onPageClick ? "zoom-in" : "default",
            background: "var(--bg-card)",
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={dataUrl}
            alt={`PDF page ${i + 1}`}
            className="w-full h-auto block"
            style={{ transition: "transform 0.4s ease" }}
            onMouseEnter={(e) => { e.currentTarget.style.transform = "scale(1.03)"; }}
            onMouseLeave={(e) => { e.currentTarget.style.transform = "scale(1)"; }}
          />
        </div>
      ))}
    </>
  );
}
