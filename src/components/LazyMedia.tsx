"use client";

import { useState, useRef, CSSProperties } from "react";

interface LazyMediaProps {
  src: string;
  alt?: string;
  isVideo?: boolean;
  className?: string;
  style?: CSSProperties;
  mediaClassName?: string;
  mediaStyle?: CSSProperties;
  loading?: "eager" | "lazy";
  onMouseEnter?: React.MouseEventHandler;
  onMouseLeave?: React.MouseEventHandler;
  index?: number;
  autoPlay?: boolean;
  loop?: boolean;
  muted?: boolean;
  playsInline?: boolean;
  preload?: string;
  controls?: boolean;
}

export default function LazyMedia({
  src, alt, isVideo, className, style, mediaClassName, mediaStyle, loading,
  onMouseEnter, onMouseLeave,
  autoPlay, loop, muted, playsInline, preload, controls,
}: LazyMediaProps) {
  const [loaded, setLoaded] = useState(false);

  return (
    <div style={{ position: "relative", ...style }} className={className}>
      {/* Placeholder — uses CSS var so it follows light/dark automatically */}
      <div
        className="lazy-media-placeholder"
        style={{
          position: "absolute",
          inset: 0,
          opacity: loaded ? 0 : 1,
          transition: "opacity 0.5s ease",
          pointerEvents: "none",
          zIndex: 1,
        }}
      />
      {/* Actual media */}
      {isVideo ? (
        <video
          src={src}
          className={mediaClassName || "w-full h-auto block"}
          style={{ opacity: loaded ? 1 : 0, transition: "opacity 0.5s ease", ...mediaStyle }}
          autoPlay={autoPlay}
          loop={loop}
          muted={muted}
          playsInline={playsInline}
          preload={preload}
          controls={controls}
          onLoadedData={() => setLoaded(true)}
          onMouseEnter={onMouseEnter}
          onMouseLeave={onMouseLeave}
        />
      ) : (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={src}
          alt={alt || ""}
          className={mediaClassName || "w-full h-auto block"}
          style={{ opacity: loaded ? 1 : 0, transition: "opacity 0.5s ease", ...mediaStyle }}
          loading={loading}
          onLoad={() => setLoaded(true)}
          onMouseEnter={onMouseEnter}
          onMouseLeave={onMouseLeave}
        />
      )}
    </div>
  );
}
