"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import Lightbox from "@/components/Lightbox";
import ScrollToTop from "@/components/ScrollToTop";
import { assetPath } from "@/lib/basePath";

interface ContactItem { label: string; value: string }
const contacts: ContactItem[] = [
  { label: "Email", value: "495998553@qq.com" },
  { label: "Phone", value: "86 139 367 39333" },
  { label: "Wechat", value: "Evey1_276709" },
];

const aboutMedia = [
  "/about/1.JPEG", "/about/2.JPG", "/about/3.JPG", "/about/4.jpg",
  "/about/5.JPG", "/about/6.JPG", "/about/7.mov", "/about/8.MP4",
  "/about/9.mov", "/about/10.MOV", "/about/11.jpg", "/about/12.JPG",
  "/about/13.JPG", "/about/14.jpg", "/about/15.JPG", "/about/16.JPG",
  "/about/17.JPG", "/about/18.JPG", "/about/19.JPG", "/about/20.JPG",
  "/about/21.JPG", "/about/22.JPG", "/about/23.JPG", "/about/24.JPG",
  "/about/25.JPG", "/about/26.JPG", "/about/27.JPG", "/about/28.JPG",
  "/about/29.JPG", "/about/30.JPG", "/about/31.JPG", "/about/32.JPG",
  "/about/33.JPG", "/about/34.JPG",
];

function isVideo(src: string) {
  return /\.(mov|mp4|webm)$/i.test(src);
}

export default function AboutPage() {
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);
  const [fadeOut, setFadeOut] = useState(false);
  const [lightboxSrc, setLightboxSrc] = useState<string | null>(null);

  const handleCopy = async (value: string, index: number) => {
    await navigator.clipboard.writeText(value);
    setFadeOut(false);
    setCopiedIndex(index);
  };

  useEffect(() => {
    if (copiedIndex === null) return;
    const f = setTimeout(() => setFadeOut(true), 800);
    const c = setTimeout(() => { setCopiedIndex(null); setFadeOut(false); }, 1200);
    return () => { clearTimeout(f); clearTimeout(c); };
  }, [copiedIndex]);

  return (
    <div style={{ background: "var(--bg-secondary)", minHeight: "100vh" }}>
      {/* Header: sticky on all screens, contact hidden on mobile */}
      <section
        style={{
          position: "sticky",
          top: "50px",
          zIndex: 30,
          background: "var(--bg-secondary)",
          borderBottom: "0.5px solid var(--border-color)",
        }}
      >
        <div className="flex flex-col md:flex-row">
          {/* Title */}
          <div className="flex-1 p-5 md:p-[2.8vw_3.7vw_2.8vw_3.7vw]">
            <h1
              className="text-[30px] md:text-[36px] lg:text-[clamp(36px,3.1vw,45px)] leading-[1.2]"
              style={{ fontFamily: "Arial, sans-serif", color: "var(--text-primary)" }}
            >
              I am a designer, diver &amp; photographer<br />
              who believes in magic and stays curious forever.
            </h1>
          </div>

          {/* Contact panel — hidden on mobile */}
          <div
            className="hidden md:block w-full md:w-[24vw] md:max-w-[339px] shrink-0"
            style={{
              background: "var(--bg-primary)",
              borderLeft: "0.5px solid var(--border-color)",
              padding: "30px 28px",
            }}
          >
            <div
              className="flex flex-col"
              style={{ gap: "10px", fontFamily: "Arial, sans-serif" }}
            >
              <p className="text-[12px]" style={{ color: "var(--text-label)", lineHeight: "1.2" }}>
                Contact
              </p>
              {contacts.map((item, i) => (
                <button
                  key={item.label}
                  onClick={() => handleCopy(item.value, i)}
                  className="flex items-start cursor-pointer text-left"
                  style={{ gap: "35px" }}
                >
                  <span
                    className="w-[41px] shrink-0 text-[12px]"
                    style={{ color: "var(--text-label)", lineHeight: "1.2" }}
                  >
                    {item.label}
                  </span>
                  <span
                    className="whitespace-nowrap text-[14px]"
                    style={{
                      color: copiedIndex === i ? "var(--text-muted)" : "var(--text-80)",
                      lineHeight: "1.2",
                      opacity: copiedIndex === i && fadeOut ? 0 : 1,
                      transition: "opacity 0.3s ease, color 0.2s ease",
                    }}
                  >
                    {copiedIndex === i ? "Copied!" : item.value}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Bio text — scrolls normally */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.3 }}
        className="px-6 md:px-[54px] py-8 md:py-10"
        style={{
          fontFamily: "Arial, sans-serif",
          fontSize: "16px",
          lineHeight: "26px",
          color: "var(--text-primary)",
          maxWidth: "863px",
        }}
      >
        <p>
          Outside of work, I enjoy quiet moments spent learning and exploring the
          future of art, products, and human-computer interaction. Right now,
          I&apos;m focused on understanding what AI means for UX design, and on
          leveraging AI to streamline workflows and boost efficiency.
        </p>
        <p className="mt-[26px]">
          Beyond UX design and visual arts, I have a deep curiosity about life and
          the world:
        </p>
        <ul style={{ listStyleType: "disc", paddingLeft: "24px", marginTop: "0" }}>
          <li>Reading &amp; films</li>
          <li>Freediving in the Indo-Pacific, chasing whales and dolphins</li>
          <li>City walks in search of good food</li>
          <li>Fitness, long-distance running &amp; Pilates</li>
          <li>Sketching, oil painting &amp; photography</li>
        </ul>
        <p>
          If you&apos;d like to connect or collaborate, feel free to reach out via
          WeChat, email, or phone—I look forward to meeting you
        </p>
      </motion.section>

      {/* Gallery — 3-column masonry */}
      <section className="px-4 md:px-[30px] pb-[60px]">
        <div className="about-gallery">
          {aboutMedia.map((src, i) => (
            <div
              key={src}
              onClick={() => setLightboxSrc(src)}
              style={{
                breakInside: "avoid",
                marginBottom: "16px",
                borderRadius: "6px",
                overflow: "hidden",
                cursor: "zoom-in",
              }}
            >
              {isVideo(src) ? (
                <video src={assetPath(src)} autoPlay loop muted playsInline className="w-full h-auto block" style={{ transition: "transform 0.4s ease" }} onMouseEnter={(e) => { e.currentTarget.style.transform = "scale(1.03)"; }} onMouseLeave={(e) => { e.currentTarget.style.transform = "scale(1)"; }} />
              ) : (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={assetPath(src)} alt="" className="w-full h-auto block" loading={i < 6 ? "eager" : "lazy"} style={{ transition: "transform 0.4s ease" }} onMouseEnter={(e) => { e.currentTarget.style.transform = "scale(1.03)"; }} onMouseLeave={(e) => { e.currentTarget.style.transform = "scale(1)"; }} />
              )}
            </div>
          ))}
        </div>
      </section>

      <Lightbox
        src={lightboxSrc ? assetPath(lightboxSrc) : ""}
        isVideo={lightboxSrc ? isVideo(lightboxSrc) : false}
        onClose={() => setLightboxSrc(null)}
      />

      <ScrollToTop />
    </div>
  );
}
