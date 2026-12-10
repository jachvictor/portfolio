import { ArrowDown, ArrowRight } from "lucide-react";
import { motion } from "motion/react";
import videoSrc from "../assets/videos/3D_engineering_artifact_animation_db1fd211.mp4";
import { ENGINEER_PROFILE } from "../data/portfolioData";
import EngineeringVisual from "./EngineeringVisual";

const PILLARS = [
  {
    index: "01",
    title: "Software Architecture",
    detail:
      "Predictable data boundaries, resilient APIs, and maintainable TypeScript systems.",
  },
  {
    index: "02",
    title: "Intelligent Integration",
    detail:
      "Embedding structured AI capabilities inside verifiable, deterministic workflows.",
  },
  {
    index: "03",
    title: "Practical Automation",
    detail:
      "Replacing brittle manual processes with quiet, dependable engineering pipelines.",
  },
];

export function HeroSection() {
  return (
    <section
      id="top"
      className="relative min-h-screen bg-[#05070A] bg-engineering-grid pt-24 pb-16 sm:pt-28 lg:pt-32 lg:pb-20"
    >
      <div className="mx-auto max-w-340 px-5 sm:px-8 lg:px-12">
        {/* Subtle unboxed status & identity line */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="mb-8 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono-tech text-xs text-[#858C93]"
        >
          <span className="text-[#0FD759]">
            {ENGINEER_PROFILE.availability}
          </span>
          <span aria-hidden="true">/</span>
          <span>{ENGINEER_PROFILE.location}</span>
        </motion.div>

        {/* Main Asymmetric Hero Split */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-10 items-stretch">
          {/* Left Column: Editorial Typography & Introduction */}
          <div className="flex flex-col justify-between lg:col-span-7 py-2">
            <div>
              <motion.h1
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.55,
                  delay: 0.05,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="font-display text-[clamp(2.65rem,5.4vw,4.9rem)] font-semibold leading-[0.98] tracking-[-0.03em] text-[#E8ECEA]"
              >
                Engineering what{" "}
                <span className="text-[#0FD759]">doesn&apos;t exist yet.</span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.55,
                  delay: 0.14,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="mt-7 max-w-[58ch] text-base leading-[1.7] text-[#858C93] sm:text-lg"
              >
                I&apos;m{" "}
                <span className="text-[#E8ECEA] font-medium">
                  {ENGINEER_PROFILE.name}
                </span>
                —a software engineer moving beyond surface interfaces into core
                software architecture, intelligent systems, AI integration, and
                practical automation built for real-world constraints.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.5,
                  delay: 0.22,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="mt-9 flex flex-wrap items-center gap-5"
              >
                <a
                  href="#projects"
                  className="inline-flex min-h-11 items-center gap-2.5 bg-[#0FD759] px-6 py-3 text-sm font-semibold text-[#05070A] transition-colors duration-150 hover:bg-[#32e674] whitespace-nowrap shrink-0"
                >
                  <span>Explore case files</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>

                <a
                  href="#about"
                  className="inline-flex min-h-11 items-center gap-2 border border-white/[0.14] px-5 py-3 text-sm font-medium text-[#E8ECEA] transition-colors duration-150 hover:border-[#0FD759]/60 hover:text-[#0FD759] whitespace-nowrap shrink-0"
                >
                  <span>Read engineering thesis</span>
                </a>
              </motion.div>
            </div>

            {/* Subtle scroll cue */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.35 }}
              className="mt-12 hidden lg:flex items-center gap-3 text-xs font-mono-tech text-[#858C93]"
            >
              <ArrowDown
                className="h-3.5 w-3.5 text-[#0FD759]"
                aria-hidden="true"
              />
              <span>
                Scroll to inspect systems, case files, and active experiments
              </span>
            </motion.div>
          </div>

          {/* Right Column: Interactive Living Signal Field */}
          <motion.div
            initial={{ opacity: 0, scale: 0.985 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{
              duration: 0.65,
              delay: 0.15,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="lg:col-span-5 flex"
          >
            {/* <SignalFieldCanvas /> */}
            <EngineeringVisual src={videoSrc} />
          </motion.div>
        </div>

        {/* Full-Width Bottom Architectural Pillars Row */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="mt-14 grid grid-cols-1 border-t border-white/9 pt-8 sm:grid-cols-3 gap-8"
        >
          {PILLARS.map((pillar) => (
            <div key={pillar.index} className="flex flex-col gap-2">
              <div className="flex items-baseline gap-3">
                <span className="font-mono-tech text-xs text-[#0FD759] tabular-nums">
                  {pillar.index}
                </span>
                <h2 className="font-display text-base font-medium text-[#E8ECEA]">
                  {pillar.title}
                </h2>
              </div>
              <p className="text-sm leading-relaxed text-[#858C93]">
                {pillar.detail}
              </p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
