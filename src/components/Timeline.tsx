"use client";

import { timelineGroups, projects, type TimelineEntry } from "@/data/projects";
import { useLang } from "@/lib/i18n";

interface TimelineProps {
  onProjectClick?: (slug: string) => void;
}

export default function Timeline({ onProjectClick }: TimelineProps) {
  const { t } = useLang();
  const handleClick = (slug: string) => {
    if (onProjectClick) {
      onProjectClick(slug);
      return;
    }
    const el = document.getElementById(`project-${slug}`);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  };

  const resolveEntry = (entry: TimelineEntry) => {
    if (typeof entry === "string") {
      const p = projects.find((pr) => pr.slug === entry);
      return { name: p?.name || entry, slug: entry, disabled: false };
    }
    return { name: entry.name, slug: entry.slug || "", disabled: !!entry.disabled };
  };

  return (
    <div className="flex flex-col gap-[20px]" style={{ fontFamily: "Arial, sans-serif" }}>
      {timelineGroups.map((group) => (
        <div key={group.label} className="flex items-start" style={{ gap: group.label === "Freelancer" ? "25px" : "60px" }}>
          <span
            className="shrink-0 text-[14px]"
            style={{ color: "var(--text-primary)", lineHeight: "1.2" }}
          >
            {group.label}
          </span>
          <div className="flex flex-wrap gap-x-1">
            {group.projects.map((entry, i) => {
              const { name, slug, disabled } = resolveEntry(entry);

              if (disabled) {
                return (
                  <span
                    key={name}
                    className="text-[14px]"
                    style={{ color: "var(--text-muted)", lineHeight: "1.2" }}
                  >
                    {name}
                    {i < group.projects.length - 1 && (
                      <span style={{ color: "var(--text-primary)" }}>{" / "}</span>
                    )}
                  </span>
                );
              }

              return (
                <button
                  key={`${slug}-${i}`}
                  onClick={() => handleClick(slug)}
                  className="relative text-[14px] cursor-pointer group"
                  style={{ color: "var(--text-primary)", lineHeight: "1.2" }}
                >
                  <span className="relative">
                    {name}
                    <span
                      className="absolute left-0 bottom-0 h-[1px] w-0 group-hover:w-full"
                      style={{ background: "var(--text-primary)", transition: "width 0.3s ease" }}
                    />
                  </span>
                  {i < group.projects.length - 1 && (
                    <span style={{ color: "var(--text-primary)" }}>{" / "}</span>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      ))}

      <div className="flex items-center" style={{ gap: "44px" }}>
        <span className="text-[14px]" style={{ color: "var(--text-primary)", lineHeight: "1.2" }}>
          {t("timeline.aiwork")}
        </span>
        <span className="text-[14px]" style={{ color: "var(--text-subtle)", lineHeight: "1.2" }}>
          {t("timeline.update")}
        </span>
      </div>
    </div>
  );
}
