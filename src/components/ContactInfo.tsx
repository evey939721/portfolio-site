"use client";

import { useState, useEffect } from "react";

interface ContactItem {
  label: string;
  value: string;
}

const contacts: ContactItem[] = [
  { label: "Email", value: "495998553@qq.com" },
  { label: "Phone", value: "86 139 367 39333" },
  { label: "Wechat", value: "Evey1_276709" },
];

export default function ContactInfo({ compact }: { compact?: boolean }) {
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);
  const [fadeOut, setFadeOut] = useState(false);

  const handleCopy = async (value: string, index: number) => {
    await navigator.clipboard.writeText(value);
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
        Contact
      </p>
      {contacts.map((item, i) => (
        <button
          key={item.label}
          onClick={() => handleCopy(item.value, i)}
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
            className="whitespace-nowrap"
            style={{
              fontSize: "14px",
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
  );
}
