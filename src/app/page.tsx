"use client";

import ContactInfo from "@/components/ContactInfo";
import Timeline from "@/components/Timeline";
import ProjectCard from "@/components/ProjectCard";
import ThemeToggle from "@/components/ThemeToggle";
import LangToggle from "@/components/LangToggle";
import ScrollToTop from "@/components/ScrollToTop";
import { useLang } from "@/lib/i18n";
import { projects } from "@/data/projects";
import { motion } from "framer-motion";

export default function Home() {
  const { t } = useLang();
  return (
    <div className="min-h-screen" style={{ background: "var(--bg-primary)" }}>
      {/* Top section */}
      <section className="flex flex-col lg:flex-row lg:min-h-[532px]">
        {/* Left column — flow layout on mobile, absolute positioning on desktop */}
        <div className="w-full lg:w-[40%] lg:relative lg:min-h-[532px]">
          {/* EVEY GUAN — scale to fill width on mobile */}
          <div className="flex home-title-row">
            <h1
              className="font-bold leading-[1.1] whitespace-nowrap cursor-default home-title-evey"
              style={{ fontFamily: "Arial, sans-serif", fontSize: "clamp(60px, 16vw, 104px)" }}
              onMouseEnter={(e) => {
                const dim = e.currentTarget.querySelector<HTMLElement>("[data-dim]");
                if (dim) dim.style.color = "var(--text-primary)";
              }}
              onMouseLeave={(e) => {
                const dim = e.currentTarget.querySelector<HTMLElement>("[data-dim]");
                if (dim) dim.style.color = "var(--text-dim)";
              }}
            >
              <span style={{ color: "var(--text-primary)" }}>E</span>
              <span data-dim style={{ color: "var(--text-dim)", transition: "color 0.4s ease" }}>VEY</span>
            </h1>
            <h1
              className="font-bold leading-[1.1] whitespace-nowrap cursor-default"
              style={{ fontFamily: "Arial, sans-serif", fontSize: "clamp(60px, 16vw, 104px)" }}
              onMouseEnter={(e) => {
                const dim = e.currentTarget.querySelector<HTMLElement>("[data-dim]");
                if (dim) dim.style.color = "var(--text-primary)";
              }}
              onMouseLeave={(e) => {
                const dim = e.currentTarget.querySelector<HTMLElement>("[data-dim]");
                if (dim) dim.style.color = "var(--text-dim)";
              }}
            >
              <span style={{ color: "var(--text-primary)" }}>G</span>
              <span data-dim style={{ color: "var(--text-dim)", transition: "color 0.4s ease" }}>UAN</span>
            </h1>
          </div>

          {/* Education + Experience */}
          <div className="home-edu-row">
            <div className="home-edu-col">
              <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }} className="text-[14px]" style={{ color: "var(--text-primary)", lineHeight: "1.5" }}>{t("home.edu.school")}</motion.p>
              <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }} className="text-[14px]" style={{ color: "var(--text-label)", lineHeight: "1.5", marginTop: "8px" }}>{t("home.edu.graduated")}</motion.p>
              <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.7 }} className="text-[14px]" style={{ color: "var(--text-label)", lineHeight: "1.5", marginTop: "8px" }}>{t("home.edu.major")}</motion.p>
            </div>
            <div>
              <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }} className="text-[14px]" style={{ color: "var(--text-primary)", lineHeight: "1.5" }}>{t("home.edu.experience")}</motion.p>
              <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }} className="text-[14px]" style={{ color: "var(--text-label)", lineHeight: "1.5", marginTop: "8px" }}>{t("home.edu.beijing")}</motion.p>
              <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.8 }} className="text-[14px]" style={{ color: "var(--text-label)", lineHeight: "1.5", marginTop: "8px" }}>{t("home.edu.shanghai")}</motion.p>
            </div>
          </div>

          {/* Tools band */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.9 }}
            className="home-tools-band"
          >
            <div className="flex items-start">
              <span className="shrink-0 text-[14px]" style={{ width: "102px", color: "var(--text-label)", lineHeight: "1.5" }}>{t("home.tools.ai")}</span>
              <span className="text-[14px]" style={{ color: "var(--text-primary)", lineHeight: "1.5" }}>{t("home.tools.ai.list")}</span>
            </div>
            <div className="flex items-start">
              <span className="shrink-0 text-[14px]" style={{ width: "102px", color: "var(--text-label)", lineHeight: "1.5" }}>{t("home.tools.design")}</span>
              <span className="text-[14px]" style={{ color: "var(--text-primary)", lineHeight: "1.5" }}>{t("home.tools.design.list")}</span>
            </div>
          </motion.div>

          {/* Contact band */}
          <div className="home-contact-band">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.0 }}>
              <ContactInfo />
            </motion.div>
          </div>
        </div>

        {/* Right column — hidden on mobile/tablet */}
        <div
          className="flex-1 relative hidden lg:block"
          style={{
            background: "var(--bg-secondary)",
            borderLeft: "0.5px solid var(--border-color)",
            minHeight: "532px",
          }}
        >
          <div style={{ padding: "62px 0 0 60px" }}>
            <Timeline />
          </div>
          <div
            className="flex items-center justify-between"
            style={{ position: "absolute", bottom: "57px", left: "60px", right: "44px" }}
          >
            <div className="flex items-center gap-[12px] text-[14px]">
              <ThemeToggle />
            </div>
            <div className="flex items-center gap-[12px] text-[14px]">
              <LangToggle />
            </div>
          </div>
        </div>
      </section>

      {/* Mobile/Tablet: Timeline + toggles */}
      <section
        className="lg:hidden"
        style={{
          background: "var(--bg-secondary)",
          borderTop: "0.5px solid var(--border-color)",
          padding: "30px 16px",
        }}
      >
        <Timeline />
        <div className="flex items-center justify-between mt-6">
          <ThemeToggle />
          <div className="flex items-center gap-[12px] text-[14px]">
            <span style={{ color: "var(--text-80)" }}>CN</span>
            <span style={{ color: "var(--text-primary)" }}>/</span>
            <span style={{ color: "var(--text-primary)" }}>EN</span>
          </div>
        </div>
      </section>

      {/* Project cards */}
      <section
        style={{
          background: "var(--bg-secondary)",
          borderTop: "0.5px solid var(--border-color)",
        }}
        className="px-4 md:px-8 lg:px-[44px] py-5 lg:pt-[19px] lg:pb-10"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-x-3 md:gap-y-6 lg:gap-x-3 lg:gap-y-6">
          {projects.map((project, i) => (
            <div key={project.slug} id={`project-${project.slug}`}>
              <ProjectCard project={project} index={i} />
            </div>
          ))}
        </div>
      </section>

      <ScrollToTop />
    </div>
  );
}
