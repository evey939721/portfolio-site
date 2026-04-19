"use client";

import { useState, useEffect } from "react";
import { useLang } from "@/lib/i18n";

interface ContactItem {
  label: string;
  value: string;
  link?: string;
}

const contacts: ContactItem[] = [
  { label: "Email", value: "495998553@qq.com", link: "mailto:495998553@qq.com" },
  { label: "Phone", value: "86 139 367 39333" },
  { label: "Wechat", value: "Evey1_276709" },
  { label: "TG", value: "eveyguan9393", link: "https://t.me/eveyguan9393" },
];

export default function ContactInfo({ compact }: { compact?: boolean }) {
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);
  const [fadeOut, setFadeOut] = useState(false);
  const { t } = useLang();

  const handleClick = async (item: ContactItem, index: number) => {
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
    const fadeTimer = setTimeout(() => setFadeOut(true), 800);
    const clearTimer = setTimeout(() => {
      setCopiedIndex(null);
      setFadeOut(false);
    }, 1200);
    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(clearTimer);
    };
  }, [copiedIndex]);

  return (
    <div className="flex flex-col" style={{ gap: compact ? "6px" : "10px" }}>
      <p
        style={{
          fontSize: compact ? "12px" : "14px",
          color: "var(--text-label)",
          lineHeight: "1.2",
        }}
      >
        {t("contact.title")}
      </p>
      {contacts.map((item, i) => (
        <button
          key={item.label}
          onClick={() => handleClick(item, i)}
          className="flex items-start cursor-pointer text-left"
          style={{ gap: "40px" }}
        >
          <span
            className="w-[48px] shrink-0"
            style={{
              fontSize: compact ? "12px" : "14px",
              color: "var(--text-label)",
              lineHeight: "1.2",
            }}
          >
            {item.label}
          </span>
          <span
            className={`whitespace-nowrap${item.link ? " group/link" : ""}`}
            style={{
              fontSize: "14px",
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
  );
}
