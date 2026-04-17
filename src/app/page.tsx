"use client";

import ContactInfo from "@/components/ContactInfo";
import Timeline from "@/components/Timeline";
import ProjectCard from "@/components/ProjectCard";
import ThemeToggle from "@/components/ThemeToggle";
import { projects } from "@/data/projects";
import { motion } from "framer-motion";

export default function Home() {
  return (
    <div className="min-h-screen" style={{ background: "var(--bg-primary)" }}>
      {/* Top section: two columns on desktop, stacked on mobile/tablet */}
      <section className="flex flex-col lg:flex-row" style={{ minHeight: "462px" }}>
        {/* Left column: Name + Info + Tools + Contact */}
        <div className="w-full lg:max-w-[732px] relative" style={{ minHeight: "462px" }}>
          {/* EVEY GUAN */}
          <div className="flex px-6 md:px-[54px]">
            <h1
              className="text-[48px] md:text-[80px] lg:text-[104px] font-bold leading-[1.2] whitespace-nowrap cursor-default"
              style={{ fontFamily: "Arial, sans-serif" }}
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
              className="text-[56px] md:text-[80px] lg:text-[104px] font-bold leading-[1.2] whitespace-nowrap cursor-default ml-5 md:ml-9 lg:ml-[49px]"
              style={{ fontFamily: "Arial, sans-serif" }}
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

          {/* Education + Experience row */}
          <div className="flex flex-col md:flex-row gap-5 md:gap-0 px-7 lg:px-[59px] mt-[2px]">
            <div className="md:w-[324px]">
              <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }} className="text-[14px]" style={{ color: "var(--text-primary)", lineHeight: "1.2" }}>Central Academy of Fine Arts</motion.p>
              <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }} className="text-[14px] mt-[8px]" style={{ color: "var(--text-label)", lineHeight: "1.2" }}>Graduated from CAFA in 2014</motion.p>
              <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.7 }} className="text-[14px] mt-[8px]" style={{ color: "var(--text-label)", lineHeight: "1.2" }}>Animation major</motion.p>
            </div>
            <div>
              <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }} className="text-[14px]" style={{ color: "var(--text-primary)", lineHeight: "1.2" }}>10 years of UI/UX design experience</motion.p>
              <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }} className="text-[14px] mt-[8px]" style={{ color: "var(--text-label)", lineHeight: "1.2" }}>{"3/10  --  B2B product in Beijing"}</motion.p>
              <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.8 }} className="text-[14px] mt-[8px]" style={{ color: "var(--text-label)", lineHeight: "1.2" }}>{"7/10  --  Blockchain / Web3 in Shanghai"}</motion.p>
            </div>
          </div>

          {/* Tools band */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.9 }}
            className="absolute left-0 right-0 flex flex-col justify-center gap-[8px] px-7 lg:px-[59px]"
            style={{
              top: "220px",
              height: "91px",
              background: "var(--bg-primary)",
              borderTop: "0.5px solid var(--border-color)",
              borderBottom: "0.5px solid var(--border-color)",
            }}
          >
            <div className="flex items-center">
              <span className="w-[102px] shrink-0 text-[14px]" style={{ color: "var(--text-primary)", lineHeight: "1.2" }}>AI Tools</span>
              <span className="text-[14px]" style={{ color: "var(--text-label)", lineHeight: "1.2" }}>Claude code+ Figma / Nanobanana / Midjourney / Gemini</span>
            </div>
            <div className="flex items-center">
              <span className="w-[102px] shrink-0 text-[14px]" style={{ color: "var(--text-primary)", lineHeight: "1.2" }}>Design Tools</span>
              <span className="text-[14px]" style={{ color: "var(--text-label)", lineHeight: "1.2" }}>Adobe PS, AI, XD / Aseprite / Procreate</span>
            </div>
          </motion.div>

          {/* Contact band */}
          <div
            className="absolute left-0 right-0 px-7 lg:px-[60px] py-6"
            style={{
              top: "310px",
              height: "152px",
              background: "var(--bg-contact)",
              borderTop: "0.5px solid var(--border-color)",
            }}
          >
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.0 }}>
              <ContactInfo />
            </motion.div>
          </div>
        </div>

        {/* Right column: Timeline + toggles — hidden on mobile/tablet */}
        <div
          className="flex-1 relative hidden lg:block"
          style={{
            background: "var(--bg-secondary)",
            borderLeft: "0.5px solid var(--border-color)",
            minHeight: "462px",
          }}
        >
          <div style={{ padding: "62px 0 0 60px" }}>
            <Timeline />
          </div>
          <div
            className="flex items-center justify-between"
            style={{ position: "absolute", bottom: "57px", left: "60px", right: "50px" }}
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
          padding: "30px 28px",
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

      {/* Project cards section */}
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
    </div>
  );
}
