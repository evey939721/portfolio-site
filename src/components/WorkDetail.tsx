"use client";

import { useState, useRef, useCallback, useEffect } from "react";
import { motion } from "framer-motion";
import { useTheme } from "@/lib/theme";
import { assetPath } from "@/lib/basePath";
import type { Project } from "@/data/projects";
import PdfRenderer from "@/components/PdfRenderer";
import LazyMedia from "@/components/LazyMedia";

type View = "feature" | "presskit";

function isVideoFile(src: string) {
  return /\.(mov|mp4|webm)$/i.test(src);
}

// Work_show viewer — for ALL images/videos, matches Figma exactly
function WorkShowViewer({ pages, startIndex, onClose, isDark, isLandingViewer }: { pages: string[]; startIndex: number; onClose: () => void; isDark: boolean; isLandingViewer?: boolean }) {
  const [idx, setIdx] = useState(startIndex);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    requestAnimationFrame(() => setVisible(true));
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = ""; };
  }, []);

  const close = useCallback(() => {
    setVisible(false);
    setTimeout(onClose, 250);
  }, [onClose]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight" && idx < pages.length - 1) setIdx(idx + 1);
      if (e.key === "ArrowLeft" && idx > 0) setIdx(idx - 1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [idx, pages.length, close]);

  const src = pages[idx];
  const overlayBg = isDark ? "rgba(0,0,0,0.8)" : "rgba(255,255,255,0.8)";
  const arrowBg = isDark ? "rgba(255,255,255,0.15)" : "rgba(0,0,0,0.2)";
  const arrowColor = isDark ? "#fff" : "#000";
  const isLP = !!isLandingViewer;

  return (
    <div
      onClick={close}
      style={{
        position: "fixed",
        top: "50px", left: 0, right: 0, bottom: 0,
        zIndex: 9999,
        background: visible ? overlayBg : "transparent",
        backdropFilter: visible ? "blur(12.5px)" : "none",
        WebkitBackdropFilter: visible ? "blur(12.5px)" : "none",
        transition: "background 0.25s ease",
      }}
    >
      {/* Left arrow — absolute to overlay left edge */}
      {idx > 0 && (
        <button
          onClick={(e) => { e.stopPropagation(); setIdx(idx - 1); }}
          style={{
            position: "absolute", left: 0, top: "50%", transform: "translateY(-50%)",
            width: "36px", height: "57px", background: arrowBg,
            border: "none", borderRadius: "0 6px 6px 0", cursor: "pointer",
            display: "flex", alignItems: "center", justifyContent: "center",
            zIndex: 10000,
          }}
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke={arrowColor} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M15 18l-6-6 6-6"/></svg>
        </button>
      )}

      {/* Right arrow — absolute to overlay right edge */}
      {idx < pages.length - 1 && (
        <button
          onClick={(e) => { e.stopPropagation(); setIdx(idx + 1); }}
          style={{
            position: "absolute", right: 0, top: "50%", transform: "translateY(-50%)",
            width: "36px", height: "57px", background: arrowBg,
            border: "none", borderRadius: "6px 0 0 6px", cursor: "pointer",
            display: "flex", alignItems: "center", justifyContent: "center",
            zIndex: 10000,
          }}
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke={arrowColor} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M9 18l6-6-6-6"/></svg>
        </button>
      )}

      {/* Scrollable content */}
      <div className="work-show-scroll" style={{ width: "100%", height: "100%", overflowY: "auto", display: "flex", alignItems: isLP ? "flex-start" : "center", justifyContent: "center" }}>
        <div
          onClick={(e) => e.stopPropagation()}
          className="work-show-inner"
          style={{
            width: isLP ? "950px" : "auto",
            flexShrink: 0,
            opacity: visible ? 1 : 0,
            transform: visible ? "scale(1)" : "scale(0.97)",
            transition: "opacity 0.25s ease, transform 0.25s ease",
            boxShadow: "0 8px 60px rgba(0,0,0,0.2)",
          }}
        >
          {isVideoFile(src) ? (
            <video src={assetPath(src)} autoPlay loop muted playsInline controls style={{ width: "100%", height: "auto", maxHeight: isLP ? undefined : "calc(100vh - 160px)", objectFit: "contain", display: "block", borderRadius: "10px" }} />
          ) : (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={assetPath(src)} alt="" style={{ width: isLP ? "100%" : "auto", height: "auto", maxHeight: isLP ? undefined : "calc(100vh - 160px)", maxWidth: "100%", objectFit: "contain", display: "block", borderRadius: "10px" }} />
          )}
        </div>
      </div>
    </div>
  );
}

export default function WorkDetail({ project }: { project: Project }) {
  const [activeView, setActiveView] = useState<View>("feature");
  const { theme } = useTheme();
  const [viewerIdx, setViewerIdx] = useState<number | null>(null);
  const [viewerPages, setViewerPages] = useState<string[]>([]);
  const [viewerIsLanding, setViewerIsLanding] = useState(false);
  const contentRef = useRef<HTMLDivElement>(null);

  const landingpages = project.landingpage
    ? Array.isArray(project.landingpage) ? project.landingpage : [project.landingpage]
    : [];
  const hasLandingpage = landingpages.length > 0;
  const hasPresskit = project.presskit && project.presskit.length > 0;
  const featureLabel = project.featureLabel || "APP";

  // All viewable items — landingpages first, then pages (skip pages that duplicate landingpages)
  const lpBaseNames = new Set(landingpages.map(lp => {
    const name = lp.split("/").pop() || "";
    // Numbered: Landingpage_1.jpg → page_1.jpg
    const mNum = name.match(/[Ll]andingpage_(\d+)/);
    if (mNum) {
      const ext = name.split(".").pop();
      return `page_${mNum[1]}.${ext}`;
    }
    // Single unnumbered: Landingpage.jpg → page_1.jpg (except videos which are different content)
    if (/[Ll]andingpage\.[^/]+$/.test(name) && !/\.(mp4|mov|webm)$/i.test(name)) {
      const ext = name.split(".").pop();
      return `page_1.${ext}`;
    }
    return "";
  }));
  lpBaseNames.delete("");
  const pagesToShow = project.pages.filter(p => {
    const fname = p.split("/").pop() || "";
    return !lpBaseNames.has(fname);
  });
  const allViewable = [...landingpages, ...pagesToShow, ...(project.extraFiles?.map((f) => f.path) ?? [])];

  const openViewer = (src: string, pool: string[], landing?: boolean) => {
    setViewerPages(pool);
    setViewerIdx(pool.indexOf(src));
    setViewerIsLanding(!!landing);
  };

  // Render a media item — click opens WorkShow
  const renderMedia = (src: string, idx: number, pool: string[], eager?: boolean) => {
    const isLP = /landingpage/i.test(src);
    return (
      <div
        key={`${src}-${idx}`}
        id={/landingpage/i.test(src) ? "lp-section" : (project.pages.includes(src) ? `page-${project.pages.indexOf(src)}` : undefined)}
        onClick={() => openViewer(src, pool, isLP)}
        style={{
          breakInside: "avoid", marginBottom: "16px", borderRadius: "6px",
          overflow: "hidden", cursor: "pointer",
          background: "var(--bg-card)",
        }}
      >
        {isVideoFile(src) ? (
          <LazyMedia
            src={assetPath(src)} isVideo
            loop muted playsInline preload="metadata"
            mediaStyle={{ transition: "transform 0.4s ease" }}
            onMouseEnter={(e) => { const v = e.currentTarget as unknown as HTMLVideoElement; v.play?.(); v.style.transform = "scale(1.03)"; }}
            onMouseLeave={(e) => { const v = e.currentTarget as unknown as HTMLVideoElement; v.pause?.(); v.style.transform = "scale(1)"; }}
          />
        ) : (
          <LazyMedia
            src={assetPath(src)} alt={project.name}
            loading={eager ? "eager" : "lazy"}
            mediaStyle={{ transition: "transform 0.4s ease" }}
            onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.transform = "scale(1.03)"; }}
            onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.transform = "scale(1)"; }}
          />
        )}
      </div>
    );
  };

  // Build feature view
  const buildColumns = () => {
    // AGLD special: all videos → landingpage full width on top, rest in 2-col grid
    const hasOnlyVideos = pagesToShow.length > 0 && pagesToShow.every(isVideoFile);
    if (hasOnlyVideos) {
      return (
        <div>
          {hasLandingpage && landingpages.map((lp, i) => (
            <div key={lp} onClick={() => openViewer(lp, allViewable, true)}
              style={{ marginBottom: "16px", borderRadius: "6px", overflow: "hidden", background: "var(--bg-card)", cursor: "pointer" }}>
              <LazyMedia src={assetPath(lp)} isVideo autoPlay loop muted playsInline />
            </div>
          ))}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
            {pagesToShow.map((src, i) => renderMedia(src, i, allViewable, true))}
          </div>
        </div>
      );
    }

    if (allViewable.length <= 2) {
      return <div>{allViewable.map((src, i) => renderMedia(src, i, allViewable, true))}</div>;
    }

    return (
      <div style={{ columns: "3 280px", columnGap: "16px" }}>
        {allViewable.map((src, i) => renderMedia(src, i, allViewable, i < 3))}
      </div>
    );
  };

  return (
    <div className="flex min-h-screen">
      {/* Sidebar */}
      <aside className="w-[300px] shrink-0 fixed top-[50px] bottom-0 left-0 overflow-y-auto hidden md:block" style={{ background: "var(--bg-primary)" }}>
        <div style={{ padding: "48px 20px 0 20px", textAlign: "center" }}>
          <p style={{ fontFamily: "Arial, sans-serif", fontSize: "26px", fontWeight: 700, color: "var(--text-primary)", lineHeight: "1.3" }}>{project.name}</p>
          <p style={{ fontFamily: "Arial, sans-serif", fontSize: "14px", color: "var(--text-label)", lineHeight: "1.2", marginTop: "8px" }}>{project.category}</p>
        </div>

        <nav style={{ margin: "40px 0 0 0", borderTop: "0.5px solid var(--border-color)", borderBottom: "0.5px solid var(--border-color)", padding: "30px 50px" }}>
          {(project.detailType || project.type).split(" / ").map((item, i, arr) => (
            <button key={item} onClick={() => {
              if (item.toLowerCase() === "presskit") setActiveView("presskit");
              else setActiveView("feature");
            }} className="block w-full text-left transition-colors" style={{
              fontFamily: "Arial, sans-serif", fontSize: "14px",
              fontWeight: (item.toLowerCase() === "presskit" && activeView === "presskit") || (item.toLowerCase() !== "presskit" && activeView === "feature") ? 700 : 400,
              color: "var(--text-primary)", lineHeight: "1.2",
              marginBottom: i < arr.length - 1 ? "16px" : "0",
            }}>
              {item}
            </button>
          ))}
        </nav>

        {(project.website || project.twitter) && (
          <div style={{ padding: "30px 50px" }}>
            {project.website && (
              <a href={project.website} target="_blank" rel="noopener noreferrer" className="flex items-center justify-between w-full transition-opacity hover:opacity-70" style={{ fontFamily: "Arial, sans-serif", fontSize: "14px", color: "var(--text-primary)", lineHeight: "1.2", marginBottom: project.twitter ? "16px" : "0" }}>
                Website <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M7 17L17 7"/><path d="M7 7h10v10"/></svg>
              </a>
            )}
            {project.twitter && (
              <a href={project.twitter} target="_blank" rel="noopener noreferrer" className="flex items-center justify-between w-full transition-opacity hover:opacity-70" style={{ fontFamily: "Arial, sans-serif", fontSize: "14px", color: "var(--text-primary)", lineHeight: "1.2" }}>
                X / Twitter <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M7 17L17 7"/><path d="M7 7h10v10"/></svg>
              </a>
            )}
          </div>
        )}
      </aside>

      {/* Mobile sidebar */}
      <div className="md:hidden fixed top-[50px] left-0 right-0 z-40 backdrop-blur-md px-4 py-3 flex items-center gap-4 overflow-x-auto" style={{ background: theme === "dark" ? "rgba(19,19,19,0.9)" : "rgba(255,255,255,0.9)", borderBottom: "0.5px solid var(--border-color)" }}>
        <span className="shrink-0 text-[14px] font-bold" style={{ color: "var(--text-primary)" }}>{project.name}</span>
        <div className="flex gap-3 ml-auto">
          <button onClick={() => setActiveView("feature")} className="shrink-0" style={{ fontSize: "11px", fontWeight: activeView === "feature" ? 700 : 400, color: activeView === "feature" ? "var(--text-primary)" : "var(--text-muted)" }}>{featureLabel}</button>
          {hasPresskit && (
            <button onClick={() => setActiveView("presskit")} className="shrink-0" style={{ fontSize: "11px", fontWeight: activeView === "presskit" ? 700 : 400, color: activeView === "presskit" ? "var(--text-primary)" : "var(--text-muted)" }}>Presskit</button>
          )}
        </div>
      </div>

      {/* Content area */}
      <div ref={contentRef} className="flex-1 md:ml-[300px] detail-content" style={{ background: "var(--bg-detail)", borderLeft: "0.5px solid var(--border-detail)" }}>
        <motion.div key={activeView} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.3 }}>
          {activeView === "feature" && buildColumns()}
          {activeView === "presskit" && project.presskit && (
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
              {project.presskit.map((pdf) => (
                <PdfRenderer key={pdf} src={assetPath(pdf)} onPageClick={(url) => openViewer(url, [url])} />
              ))}
            </div>
          )}
        </motion.div>
      </div>

      {/* Work_show viewer */}
      {viewerIdx !== null && viewerPages.length > 0 && (
        <WorkShowViewer pages={viewerPages} startIndex={viewerIdx} onClose={() => { setViewerIdx(null); setViewerPages([]); setViewerIsLanding(false); }} isDark={theme === "dark"} isLandingViewer={viewerIsLanding} />
      )}
    </div>
  );
}
