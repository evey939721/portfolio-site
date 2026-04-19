"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { useTheme } from "@/lib/theme";
import { assetPath } from "@/lib/basePath";
import type { Project } from "@/data/projects";
import LazyMedia from "@/components/LazyMedia";

interface ProjectCardProps {
  project: Project;
  index: number;
}

export default function ProjectCard({ project, index }: ProjectCardProps) {
  const { theme } = useTheme();

  const hoverSrc =
    theme === "dark" && project.hoverImageDark
      ? project.hoverImageDark
      : project.hoverImage;

  const hasHover = !!hoverSrc;

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: (index % 4) * 0.08 }}
      className="w-full"
    >
      <Link
        href={`/work/${project.slug}`}
        className="block group transition-colors"
        style={{ background: "var(--bg-card)", borderRadius: "6px", overflow: "hidden" }}
      >
        <div
          className="transition-colors"
          style={{ padding: "18px 9px 0 9px" }}
          onMouseEnter={(e) => { e.currentTarget.style.background = "var(--bg-card-hover)"; }}
          onMouseLeave={(e) => { e.currentTarget.style.background = "transparent"; }}
        >
          <div className="flex items-baseline justify-between">
            <p className="text-[14px]" style={{ color: "var(--text-primary)", lineHeight: "1.2" }}>{project.name}</p>
          </div>
          <p className="text-[12px] mt-[3px]" style={{ color: "var(--text-muted)", lineHeight: "1.2" }}>{project.category}</p>
          <div className="mt-[9px]" style={{ height: "0.5px", background: "var(--border-color)", opacity: 0.8 }} />
          <div className="flex items-baseline justify-between mt-[9px] mb-[12px]">
            <p className="text-[12px]" style={{ color: "var(--text-muted)", lineHeight: "1.2" }}>{project.type}</p>
            <span className="text-[12px]" style={{ color: "var(--text-muted)", lineHeight: "1.2" }}>{project.pages.length}</span>
          </div>
        </div>

        <div className="relative w-full aspect-square overflow-hidden" style={{ background: "var(--bg-card)" }}>
          <LazyMedia
            src={assetPath(project.coverImage)}
            alt={project.name}
            mediaClassName="w-full h-full object-cover block"
            className={`absolute inset-0 w-full h-full ${hasHover ? "group-hover:opacity-0 transition-opacity duration-400 ease-in-out" : "group-hover:scale-105 transition-transform duration-400 ease-in-out"}`}
            style={{ width: "100%", height: "100%" }}
          />
          {hasHover && (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={assetPath(hoverSrc)}
              alt={`${project.name} hover`}
              className="absolute inset-0 w-full h-full object-cover opacity-0 transition-opacity duration-400 ease-in-out group-hover:opacity-100"
            />
          )}
        </div>
      </Link>
    </motion.div>
  );
}
