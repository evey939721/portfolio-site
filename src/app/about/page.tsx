"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import Lightbox from "@/components/Lightbox";
import ScrollToTop from "@/components/ScrollToTop";
import { assetPath } from "@/lib/basePath";
import { useLang } from "@/lib/i18n";
import LazyMedia from "@/components/LazyMedia";

interface ContactItem { label: string; value: string; link?: string }
const contacts: ContactItem[] = [
  { label: "Email", value: "495998553@qq.com", link: "mailto:495998553@qq.com" },
  { label: "Phone", value: "86 139 367 39333" },
  { label: "Wechat", value: "Evey1_276709" },
  { label: "TG", value: "eveyguan9393", link: "https://t.me/eveyguan9393" },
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
  "/about/33.JPG", "/about/34.JPG", "/about/35.webp", "/about/36.webp",
];

function isVideo(src: string) {
  return /\.(mov|mp4|webm)$/i.test(src);
}

export default function AboutPage() {
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);
  const [fadeOut, setFadeOut] = useState(false);
  const [lightboxSrc, setLightboxSrc] = useState<string | null>(null);
  const { t, lang } = useLang();

  const handleCopy = async (item: ContactItem, index: number) => {
    if (item.link) {
      if (item.link.startsWith("mailto:")) {
        window.location.href = item.link;
      } else {
        window.open(item.link, "_blank", "noopener");
      }
      return;
    }
    await navigator.clipboard.writeText(item.value);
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
          <div className="flex-[4] p-5 md:p-[40px_44px] lg:p-[53px_44px_40px_44px]">
            <h1
              className="text-[30px] md:text-[36px] lg:text-[clamp(36px,3.1vw,45px)]"
              style={{ fontFamily: "Arial, sans-serif", color: "var(--text-primary)", lineHeight: lang === "zh" ? "1.4" : "1.2" }}
            >
              {t("about.title.line1.pre")}<span className={lang === "en" ? "uppercase font-bold" : "font-bold"}>{t("about.title.word.designer")}</span>{t("about.title.line1.mid1")}<span className={lang === "en" ? "uppercase font-bold" : "font-bold"}>{t("about.title.word.diver")}</span> &amp; <span className={lang === "en" ? "uppercase font-bold" : "font-bold"}>{t("about.title.word.photographer")}</span><br />
              {t("about.title.line2")}
            </h1>
          </div>

          {/* Contact panel — hidden on mobile */}
          <div
            className="hidden md:block flex-[1] shrink-0"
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
                {t("contact.title")}
              </p>
              {contacts.map((item, i) => (
                <button
                  key={item.label}
                  onClick={() => handleCopy(item, i)}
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
                    className={`whitespace-nowrap text-[14px]${item.link ? " group/link" : ""}`}
                    style={{
                      color: copiedIndex === i ? "var(--text-muted)" : "var(--text-80)",
                      lineHeight: "1.2",
                      opacity: copiedIndex === i && fadeOut ? 0 : 1,
                      transition: "opacity 0.3s ease, color 0.2s ease",
                      position: "relative",
                    }}
                  >
                    <span className={item.link ? "relative contact-link-text" : ""}>
                      {copiedIndex === i ? t("contact.copied") : item.value}
                      {item.link && (
                        <span
                          className="absolute left-0 bottom-0 h-[1px] w-0 group-hover/link:w-full"
                          style={{ background: "var(--text-primary)", transition: "width 0.3s ease" }}
                        />
                      )}
                    </span>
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
        className="px-6 md:px-[44px] py-8 md:py-10"
        style={{
          fontFamily: "Arial, sans-serif",
          fontSize: "16px",
          lineHeight: "26px",
          color: "var(--text-primary)",
          maxWidth: "863px",
        }}
      >
        <p>{t("about.bio.1")}</p>
        <p className="mt-[26px]">{t("about.bio.2")}</p>
        <ul style={{ listStyleType: "disc", paddingLeft: "24px", marginTop: "0" }}>
          <li>{t("about.bio.list.1")}</li>
          <li>{t("about.bio.list.2")}</li>
          <li>{t("about.bio.list.3")}</li>
          <li>{t("about.bio.list.4")}</li>
          <li>{t("about.bio.list.5")}</li>
        </ul>
        <p>{t("about.bio.3")}</p>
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
                <LazyMedia
                  src={assetPath(src)} isVideo
                  autoPlay loop muted playsInline
                  mediaStyle={{ transition: "transform 0.4s ease" }}
                  onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.transform = "scale(1.03)"; }}
                  onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.transform = "scale(1)"; }}
                />
              ) : (
                <LazyMedia
                  src={assetPath(src)} alt=""
                  loading={i < 6 ? "eager" : "lazy"}
                  mediaStyle={{ transition: "transform 0.4s ease" }}
                  onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.transform = "scale(1.03)"; }}
                  onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.transform = "scale(1)"; }}
                />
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
