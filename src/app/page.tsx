"use client";

import ContactInfo from "@/components/ContactInfo";
import Timeline from "@/components/Timeline";
import ProjectCard from "@/components/ProjectCard";
import ThemeToggle from "@/components/ThemeToggle";
import ScrollToTop from "@/components/ScrollToTop";
import { projects } from "@/data/projects";
import { motion } from "framer-motion";

export default function Home() {
  return (
    <div className="min-h-screen" style={{ background: "var(--bg-primary)" }}>
      {/* Top section */}
      <section className="flex flex-col lg:flex-row lg:min-h-[32vw]">
        {/* Left column — flow layout on mobile, absolute positioning on desktop */}
        <div className="w-full lg:w-[50vw] lg:max-w-[732px] lg:relative lg:min-h-[32vw]">
          {/* EVEY GUAN — scale to fill width on mobile */}
          <div className="flex justify-between home-title-row">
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
              <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }} className="text-[14px]" style={{ color: "var(--text-primary)", lineHeight: "1.5" }}>Central Academy of Fine Arts</motion.p>
              <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }} className="text-[14px]" style={{ color: "var(--text-label)", lineHeight: "1.5", marginTop: "8px" }}>Graduated from CAFA in 2014</motion.p>
              <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.7 }} className="text-[14px]" style={{ color: "var(--text-label)", lineHeight: "1.5", marginTop: "8px" }}>Animation major</motion.p>
            </div>
            <div>
              <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }} className="text-[14px]" style={{ color: "var(--text-primary)", lineHeight: "1.5" }}>10 years of UI/UX design experience</motion.p>
              <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }} className="text-[14px]" style={{ color: "var(--text-label)", lineHeight: "1.5", marginTop: "8px" }}>{"3/10  --  B2B product in Beijing"}</motion.p>
              <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.8 }} className="text-[14px]" style={{ color: "var(--text-label)", lineHeight: "1.5", marginTop: "8px" }}>{"7/10  --  Blockchain / Web3 in Shanghai"}</motion.p>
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
              <span className="shrink-0 text-[14px]" style={{ width: "102px", color: "var(--text-primary)", lineHeight: "1.5" }}>AI Tools</span>
              <span className="text-[14px]" style={{ color: "var(--text-label)", lineHeight: "1.5" }}>Claude code+ Figma / Nanobanana / Midjourney / Gemini</span>
            </div>
            <div className="flex items-start">
              <span className="shrink-0 text-[14px]" style={{ width: "102px", color: "var(--text-primary)", lineHeight: "1.5" }}>Design Tools</span>
              <span className="text-[14px]" style={{ color: "var(--text-label)", lineHeight: "1.5" }}>Adobe PS, AI, XD / Aseprite / Procreate</span>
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
            minHeight: "32vw",
          }}
        >
          <div style={{ padding: "4.3vw 0 0 4.2vw" }}>
            <Timeline />
          </div>
          <div
            className="flex items-center justify-between"
            style={{ position: "absolute", bottom: "4vw", left: "4.2vw", right: "3.5vw" }}
          >
            <div className="flex items-center gap-[12px] text-[14px]">
              <ThemeToggle />
            </div>
            <div className="flex items-center gap-[12px] text-[14px]">
              <span style={{ color: "var(--text-80)" }}>CN</span>
              <span style={{ color: "var(--text-primary)" }}>/</span>
              <span style={{ color: "var(--text-primary)" }}>EN</span>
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
        className="px-4 md:px-8 lg:px-[42px] py-5 lg:pt-[19px] lg:pb-10"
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
