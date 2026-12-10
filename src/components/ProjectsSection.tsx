import { ArrowUpRight, ChevronDown, ChevronUp, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { CaseFile, RepoCard } from "../components";
import {
  ENGINEERING_EXPERIMENTS,
  FEATURED_PROJECTS,
  type ProjectCaseFile,
} from "../data/portfolioData";
import { ResilientImage } from "./ResilientImage";

type ExperimentFilter = "All" | "AI Systems" | "Automation" | "APIs & Tools";

export function ProjectsSection() {
  const basProject = FEATURED_PROJECTS[0];
  const zikfairProject = FEATURED_PROJECTS[1];
  const eceProject = FEATURED_PROJECTS[2];
  const calculatorProject = FEATURED_PROJECTS[3];
  const cipherSkillProject = FEATURED_PROJECTS[4];

  const [activePipelineId, setActivePipelineId] = useState(
    basProject.pipelineStages?.[0]?.id ?? "face-vector",
  );
  const [selectedProject, setSelectedProject] =
    useState<ProjectCaseFile | null>(null);
  const [experimentFilter, setExperimentFilter] =
    useState<ExperimentFilter>("All");
  const [expandedExperimentId, setExpandedExperimentId] = useState<
    string | null
  >(ENGINEERING_EXPERIMENTS[0].id);

  const activeStage =
    basProject.pipelineStages?.find((s) => s.id === activePipelineId) ??
    basProject.pipelineStages?.[0];

  const filteredExperiments =
    experimentFilter === "All"
      ? ENGINEERING_EXPERIMENTS
      : ENGINEERING_EXPERIMENTS.filter(
          (exp) => exp.category === experimentFilter,
        );

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSelectedProject(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <section
      id="projects"
      className="relative border-t border-white/[0.08] bg-[#05070A] py-24 sm:py-28 lg:py-36"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
        {/* Section Heading */}
        <div className="mb-16 flex flex-col justify-between gap-6 border-b border-white/[0.08] pb-10 lg:flex-row lg:items-end">
          <div>
            <div className="mb-4 flex items-center gap-3 font-mono-tech text-xs text-[#858C93]">
              <span className="text-[#0FD759] tabular-nums">02</span>
              <span aria-hidden="true">/</span>
              <span>Selected engineering case files</span>
            </div>
            <h2 className="font-display text-[clamp(2rem,4vw,3.35rem)] font-semibold leading-[1.08] tracking-[-0.025em] text-[#E8ECEA]">
              Systems built for real friction.
            </h2>
          </div>
          <p className="max-w-[44ch] text-sm leading-relaxed text-[#858C93] sm:text-base">
            Each project starts with an operational bottleneck—then resolves it
            through deliberate data modeling, verification boundaries, and clean
            software architecture.
          </p>
        </div>

        {/* CASE FILE 01 — IMMERSIVE FULL-WIDTH PRESENTATION: BAS */}
        <article className="mb-24 border border-white/[0.09] bg-[#070C12]">
          {/* Immersive Visual Header */}
          <div className="relative aspect-[16/9] max-h-[540px] w-full overflow-hidden border-b border-white/[0.09]">
            <ResilientImage
              src={basProject.image}
              alt={basProject.imageAlt}
              title={basProject.name}
              className="h-full w-full object-cover transition-transform duration-700 hover:scale-[1.015]"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#05070A] via-[#05070A]/45 to-transparent"
            />
            <div className="absolute inset-x-0 bottom-0 p-6 sm:p-10 lg:p-12">
              <div className="mb-3 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono-tech text-xs text-[#E8ECEA]/80">
                <span className="text-[#0FD759] tabular-nums">
                  Case File {basProject.index}
                </span>
                <span aria-hidden="true">/</span>
                <span>{basProject.category}</span>
                <span aria-hidden="true">/</span>
                <span className="tabular-nums">{basProject.year}</span>
              </div>
              <h3 className="font-display text-[clamp(1.75rem,3.6vw,3rem)] font-semibold leading-[1.08] tracking-[-0.02em] text-[#E8ECEA]">
                {basProject.name}
              </h3>
            </div>
          </div>

          {/* BAS Technical Breakdown & Interactive Verification Pipeline */}
          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Left Narrative & Metadata */}
            <div className="flex flex-col justify-between border-b border-white/[0.08] p-6 sm:p-10 lg:col-span-6 lg:border-b-0 lg:border-r">
              <div>
                <p className="text-base leading-[1.7] text-[#E8ECEA] sm:text-lg">
                  {basProject.summary}
                </p>

                <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 border-t border-white/[0.08] pt-6">
                  <div>
                    <span className="block font-mono-tech text-xs text-[#858C93]">
                      Problem solved
                    </span>
                    <p className="mt-2 text-sm leading-relaxed text-[#E8ECEA]/85">
                      {basProject.problem}
                    </p>
                  </div>
                  <div>
                    <span className="block font-mono-tech text-xs text-[#858C93]">
                      Role &amp; outcome
                    </span>
                    <p className="mt-2 text-sm font-medium text-[#0FD759]">
                      {basProject.role}
                    </p>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#858C93]">
                      {basProject.outcome}
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-8 border-t border-white/[0.08] pt-6">
                <span className="block font-mono-tech text-xs text-[#858C93]">
                  Stack &amp; mechanisms
                </span>
                <p className="mt-2 font-mono-tech text-xs leading-relaxed text-[#E8ECEA]/90">
                  {basProject.stack.join(" · ")}
                </p>

                <RepoCard
                  project={basProject}
                  setSelectedProject={setSelectedProject}
                />
              </div>
            </div>

            {/* Right: Interactive 3-Gate Verification Pipeline */}
            <div className="bg-[#0A1720]/45 p-6 sm:p-10 lg:col-span-6 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-4">
                  <span className="font-mono-tech text-xs text-[#0FD759]">
                    Interactive Verification Pipeline
                  </span>
                  <span className="font-mono-tech text-[11px] text-[#858C93]">
                    Select a gate to inspect constraints
                  </span>
                </div>

                {/* Gate Selector Tabs */}
                <div
                  className="mt-5 grid grid-cols-1 gap-2 sm:grid-cols-3"
                  role="tablist"
                  aria-label="BAS verification pipeline gates"
                >
                  {basProject.pipelineStages?.map((stage) => {
                    const active = stage.id === activePipelineId;
                    return (
                      <button
                        key={stage.id}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => setActivePipelineId(stage.id)}
                        className={`flex flex-col items-start border px-3.5 py-3 text-left transition-colors ${
                          active
                            ? "border-[#0FD759] bg-[#0FD759]/10 text-[#E8ECEA]"
                            : "border-white/[0.08] bg-[#05070A]/60 text-[#858C93] hover:border-white/25 hover:text-[#E8ECEA]"
                        }`}
                      >
                        <span
                          className={`font-mono-tech text-[11px] tabular-nums ${
                            active ? "text-[#0FD759]" : "text-[#858C93]"
                          }`}
                        >
                          {stage.step}
                        </span>
                        <span className="mt-1 text-xs font-medium leading-snug">
                          {stage.layer}
                        </span>
                      </button>
                    );
                  })}
                </div>

                {/* Active Gate Details */}
                {activeStage && (
                  <motion.div
                    key={activeStage.id}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.2 }}
                    className="mt-6 border border-white/[0.08] bg-[#05070A]/85 p-5 sm:p-6"
                  >
                    <h4 className="font-display text-lg font-medium text-[#E8ECEA]">
                      {activeStage.title}
                    </h4>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#858C93]">
                      {activeStage.summary}
                    </p>

                    <div className="mt-5 grid grid-cols-1 gap-4 border-t border-white/[0.08] pt-4 sm:grid-cols-2">
                      <div>
                        <span className="block font-mono-tech text-[11px] text-[#67E8F9]">
                          Real-world constraint
                        </span>
                        <p className="mt-1.5 text-xs leading-relaxed text-[#E8ECEA]/85">
                          {activeStage.constraint}
                        </p>
                      </div>
                      <div>
                        <span className="block font-mono-tech text-[11px] text-[#0FD759]">
                          Engineering resolution
                        </span>
                        <p className="mt-1.5 text-xs leading-relaxed text-[#E8ECEA]/85">
                          {activeStage.resolution}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                )}
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-white/[0.08] pt-4 font-mono-tech text-[11px] text-[#858C93]">
                <span>
                  Trust boundary: Client capture vs. server verification
                </span>
                <span className="text-[#0FD759]">3-gate sequence</span>
              </div>
            </div>
          </div>
        </article>

        {/* CASE FILE 02 — ZIKFAIR (Asymmetric Visual Left + Technical Dossier Right) */}
        <article className="mb-20 grid grid-cols-1 items-stretch gap-8 border-t border-white/[0.09] pt-14 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-6 overflow-hidden border border-white/[0.09] bg-[#080E14] min-h-[300px]">
            <ResilientImage
              src={zikfairProject.image}
              alt={zikfairProject.imageAlt}
              title={zikfairProject.name}
              className="h-full w-full object-cover transition-transform duration-700 hover:scale-[1.02]"
            />
          </div>

          <div className="flex flex-col justify-between lg:col-span-6 py-2">
            <div>
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono-tech text-xs text-[#858C93]">
                <span className="text-[#0FD759] tabular-nums">
                  Case File {zikfairProject.index}
                </span>
                <span aria-hidden="true">/</span>
                <span>{zikfairProject.category}</span>
                <span aria-hidden="true">/</span>
                <span className="tabular-nums">{zikfairProject.year}</span>
              </div>

              <h3 className="mt-4 font-display text-3xl font-semibold tracking-tight text-[#E8ECEA] sm:text-4xl">
                {zikfairProject.name}
              </h3>

              <p className="mt-4 text-base leading-[1.7] text-[#858C93]">
                {zikfairProject.summary}
              </p>

              <div className="mt-6 border-t border-white/[0.08] pt-5 space-y-4">
                <div>
                  <span className="font-mono-tech text-xs text-[#858C93]">
                    Problem
                  </span>
                  <p className="mt-1 text-sm leading-relaxed text-[#E8ECEA]/85">
                    {zikfairProject.problem}
                  </p>
                </div>
                <div>
                  <span className="font-mono-tech text-xs text-[#858C93]">
                    Key engineering decision
                  </span>
                  <p className="mt-1 text-sm leading-relaxed text-[#E8ECEA]/85">
                    {zikfairProject.engineeringDecisions[0]}
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-8 border-t border-white/[0.08] pt-5">
              <p className="font-mono-tech text-xs text-[#858C93]">
                {zikfairProject.role} <span aria-hidden="true">·</span>{" "}
                <span className="text-[#E8ECEA]/90">
                  {zikfairProject.stack.join(" · ")}
                </span>
              </p>

              <RepoCard
                project={zikfairProject}
                setSelectedProject={setSelectedProject}
              />
            </div>
          </div>
        </article>

        {/* CASE FILE 03 — ECE HUB (Inverted Rhythm: Editorial Dossier Left + Visual Right) */}
        <article className="mb-24 grid grid-cols-1 items-stretch gap-8 border-t border-white/[0.09] pt-14 lg:grid-cols-12 lg:gap-12">
          <div className="order-2 flex flex-col justify-between lg:order-1 lg:col-span-7 py-2">
            <div>
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono-tech text-xs text-[#858C93]">
                <span className="text-[#0FD759] tabular-nums">
                  Case File {eceProject.index}
                </span>
                <span aria-hidden="true">/</span>
                <span>{eceProject.category}</span>
                <span aria-hidden="true">/</span>
                <span className="tabular-nums">{eceProject.year}</span>
              </div>

              <h3 className="mt-4 font-display text-3xl font-semibold tracking-tight text-[#E8ECEA] sm:text-4xl">
                {eceProject.name}
              </h3>

              <p className="mt-4 max-w-[58ch] text-base leading-[1.7] text-[#858C93]">
                {eceProject.summary}
              </p>

              <div className="mt-6 grid grid-cols-1 gap-6 border-t border-white/[0.08] pt-5 sm:grid-cols-2">
                <div>
                  <span className="font-mono-tech text-xs text-[#858C93]">
                    Problem
                  </span>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#E8ECEA]/85">
                    {eceProject.problem}
                  </p>
                </div>
                <div>
                  <span className="font-mono-tech text-xs text-[#858C93]">
                    Outcome
                  </span>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#E8ECEA]/85">
                    {eceProject.outcome}
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-8 border-t border-white/[0.08] pt-5">
              <p className="font-mono-tech text-xs text-[#858C93]">
                {eceProject.role} <span aria-hidden="true">·</span>{" "}
                <span className="text-[#E8ECEA]/90">
                  {eceProject.stack.join(" · ")}
                </span>
              </p>

              <RepoCard
                project={eceProject}
                setSelectedProject={setSelectedProject}
              />
            </div>
          </div>

          <div className="order-1 lg:order-2 lg:col-span-5 overflow-hidden border border-white/[0.09] bg-[#080E14] min-h-[280px]">
            <ResilientImage
              src={eceProject.image}
              alt={eceProject.imageAlt}
              title={eceProject.name}
              className="h-full w-full object-cover transition-transform duration-700 hover:scale-[1.02]"
            />
          </div>
        </article>
        {/* CASE FILE 04 — CALCULATOR (Inverted Rhythm: Editorial Dossier Left + Visual Right) */}
        <CaseFile project={calculatorProject}>
          <RepoCard
            project={calculatorProject}
            setSelectedProject={setSelectedProject}
          />
        </CaseFile>

        {/* CASE FILE 05 — CIPHER SKILL (Asymmetric Visual Left + Technical Dossier Right) */}
        <CaseFile project={cipherSkillProject} reverse={true}>
          <RepoCard
            project={cipherSkillProject}
            setSelectedProject={setSelectedProject}
          />
        </CaseFile>

        {/* OTHER ENGINEERING EXPERIMENTS LEDGER */}
        <div className="border-t border-white/[0.09] pt-16">
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <div>
              <span className="font-mono-tech text-xs text-[#0FD759]">
                04 / Other Engineering Experiments
              </span>
              <h3 className="mt-2 font-display text-2xl font-semibold text-[#E8ECEA] sm:text-3xl">
                Focused prototypes, APIs &amp; automation tools
              </h3>
            </div>

            {/* Interactive Category Filter Controls */}
            <div
              className="flex flex-wrap items-center gap-1.5 border border-white/[0.09] bg-[#080E14] p-1"
              role="group"
              aria-label="Filter engineering experiments"
            >
              {(
                ["All", "AI Systems", "Automation", "APIs & Tools"] as const
              ).map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setExperimentFilter(cat)}
                  className={`px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                    experimentFilter === cat
                      ? "bg-[#0FD759] text-[#05070A]"
                      : "text-[#858C93] hover:text-[#E8ECEA]"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Ledger List */}
          <div className="mt-8 border-t border-white/[0.08]">
            {filteredExperiments.map((exp) => {
              const isOpen = expandedExperimentId === exp.id;
              return (
                <div key={exp.id} className="border-b border-white/[0.08]">
                  <button
                    type="button"
                    onClick={() =>
                      setExpandedExperimentId(isOpen ? null : exp.id)
                    }
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-4 py-5 text-left transition-colors hover:bg-white/[0.015] px-2 sm:px-4"
                  >
                    <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:gap-6">
                      <span className="font-mono-tech text-xs text-[#0FD759] tabular-nums shrink-0">
                        {exp.index}
                      </span>
                      <span className="font-display text-lg font-medium text-[#E8ECEA]">
                        {exp.name}
                      </span>
                      <span className="font-mono-tech text-xs text-[#858C93]">
                        {exp.category} · {exp.year}
                      </span>
                    </div>
                    <div className="flex items-center gap-4 shrink-0">
                      <span className="hidden md:inline font-mono-tech text-xs text-[#858C93]">
                        {exp.statusNote}
                      </span>
                      {isOpen ? (
                        <ChevronUp
                          className="h-4 w-4 text-[#0FD759]"
                          aria-hidden="true"
                        />
                      ) : (
                        <ChevronDown
                          className="h-4 w-4 text-[#858C93]"
                          aria-hidden="true"
                        />
                      )}
                    </div>
                  </button>

                  {isOpen && (
                    <div className="grid grid-cols-1 gap-6 bg-[#080E14] px-4 py-6 sm:px-10 md:grid-cols-12">
                      <div className="md:col-span-7">
                        <p className="text-sm leading-relaxed text-[#E8ECEA]/90">
                          {exp.summary}
                        </p>
                        <p className="mt-3 font-mono-tech text-xs text-[#858C93]">
                          {exp.stack.join(" · ")}
                        </p>
                      </div>
                      <div className="md:col-span-5 flex flex-col justify-between gap-4 border-t border-white/[0.08] pt-4 md:border-t-0 md:border-l md:pt-0 md:pl-6">
                        <div>
                          <span className="block font-mono-tech text-[11px] text-[#0FD759]">
                            Technical focus
                          </span>
                          <p className="mt-1 text-xs leading-relaxed text-[#858C93]">
                            {exp.technicalFocus}
                          </p>
                        </div>
                        {exp.repoUrl && (
                          <a
                            href={exp.repoUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#E8ECEA] hover:text-[#0FD759] w-fit"
                          >
                            <span>Inspect code</span>
                            <ArrowUpRight
                              className="h-3.5 w-3.5"
                              aria-hidden="true"
                            />
                          </a>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Case File Full Architectural Dossier Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            role="dialog"
            aria-modal="true"
            aria-labelledby="case-file-modal-title"
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#05070A]/85 p-4 backdrop-blur-sm sm:p-8"
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 12 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[88vh] w-full max-w-3xl overflow-y-auto border border-white/[0.14] bg-[#070D14] p-6 sm:p-10"
            >
              <div className="flex items-start justify-between gap-4 border-b border-white/[0.08] pb-5">
                <div>
                  <div className="font-mono-tech text-xs text-[#0FD759]">
                    Case File {selectedProject.index} ·{" "}
                    {selectedProject.category} · {selectedProject.year}
                  </div>
                  <h3
                    id="case-file-modal-title"
                    className="mt-2 font-display text-2xl font-semibold text-[#E8ECEA] sm:text-3xl"
                  >
                    {selectedProject.name}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  aria-label="Close case file"
                  className="inline-flex h-10 w-10 items-center justify-center border border-white/[0.12] text-[#858C93] transition-colors hover:border-[#0FD759] hover:text-[#0FD759]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="mt-6 space-y-6">
                <div>
                  <span className="font-mono-tech text-xs text-[#858C93]">
                    Overview &amp; Role
                  </span>
                  <p className="mt-2 text-sm leading-relaxed text-[#E8ECEA]">
                    {selectedProject.summary}
                  </p>
                  <p className="mt-2 font-mono-tech text-xs text-[#0FD759]">
                    Role: {selectedProject.role}
                  </p>
                </div>

                <div className="border-t border-white/[0.08] pt-5">
                  <span className="font-mono-tech text-xs text-[#858C93]">
                    Problem Being Solved
                  </span>
                  <p className="mt-2 text-sm leading-relaxed text-[#E8ECEA]/90">
                    {selectedProject.problem}
                  </p>
                </div>

                <div className="border-t border-white/[0.08] pt-5">
                  <span className="font-mono-tech text-xs text-[#858C93]">
                    Engineering Decisions &amp; Challenges
                  </span>
                  <ul className="mt-3 space-y-2.5">
                    {selectedProject.engineeringDecisions.map((decision, i) => (
                      <li
                        key={i}
                        className="flex items-start gap-3 text-sm leading-relaxed text-[#E8ECEA]/90"
                      >
                        <span className="font-mono-tech text-xs text-[#0FD759] tabular-nums mt-1">
                          0{i + 1}
                        </span>
                        <span>{decision}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="border-t border-white/[0.08] pt-5">
                  <span className="font-mono-tech text-xs text-[#858C93]">
                    Architecture Notes
                  </span>
                  <p className="mt-2 text-sm leading-relaxed text-[#E8ECEA]/85">
                    {selectedProject.architectureNotes}
                  </p>
                </div>

                <div className="border-t border-white/[0.08] pt-5">
                  <span className="font-mono-tech text-xs text-[#858C93]">
                    Outcome
                  </span>
                  <p className="mt-2 text-sm leading-relaxed text-[#E8ECEA]/90">
                    {selectedProject.outcome}
                  </p>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.08] pt-5">
                  <span className="font-mono-tech text-xs text-[#858C93]">
                    {selectedProject.stack.join(" · ")}
                  </span>
                  {selectedProject.liveUrl && (
                    <a
                      href={selectedProject.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 bg-[#0FD759] px-4 py-2 text-xs font-semibold text-[#05070A] hover:bg-[#32e674]"
                    >
                      <span>View Live Demo</span>
                      <ArrowUpRight
                        className="h-3.5 w-3.5"
                        aria-hidden="true"
                      />
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
