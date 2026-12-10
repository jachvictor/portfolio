import { ArrowUpRight } from "lucide-react"; // use whichever icon lib you already import it from
import type { ReactNode } from "react";
// import ResilientImage from "../../components/ResilientImage"; // adjust path
import type { ProjectCaseFile } from "../../data/portfolioData"; // adjust path
import { ResilientImage } from "../ResilientImage";

type Detail = "decision" | "outcome";

interface CaseFileProps {
  project: ProjectCaseFile;
  onInspect?: (project: ProjectCaseFile) => void;
  reverse?: boolean;
  detail?: Detail;
  className?: string;
  children?: ReactNode;
}

const LABEL = "font-mono-tech text-xs text-[#858C93]";
const BODY = "text-sm leading-relaxed text-[#E8ECEA]/85";
const LINK =
  "inline-flex min-h-[42px] items-center gap-1.5 text-xs font-medium text-[#858C93] transition-colors hover:text-[#E8ECEA] whitespace-nowrap shrink-0";

function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div>
      <span className={LABEL}>{label}</span>
      <p className={`mt-1.5 ${BODY}`}>{children}</p>
    </div>
  );
}

function Meta({ project }: { project: ProjectCaseFile }) {
  return (
    <div className={`flex flex-wrap items-center gap-x-3 gap-y-1 ${LABEL}`}>
      <span className="text-[#0FD759] tabular-nums">
        Case File {project.index}
      </span>
      <span aria-hidden="true">/</span>
      <span>{project.category}</span>
      <span aria-hidden="true">/</span>
      <span className="tabular-nums">{project.year}</span>
    </div>
  );
}

function Details({
  project,
  detail,
}: {
  project: ProjectCaseFile;
  detail: Detail;
}) {
  const isOutcome = detail === "outcome";
  return (
    <div
      className={
        isOutcome
          ? "mt-6 grid grid-cols-1 gap-6 border-t border-white/[0.08] pt-5 sm:grid-cols-2"
          : "mt-6 space-y-4 border-t border-white/[0.08] pt-5"
      }
    >
      <Field label="Problem">{project.problem}</Field>
      {isOutcome ? (
        <Field label="Outcome">{project.outcome}</Field>
      ) : (
        <Field label="Key engineering decision">
          {project.engineeringDecisions[0]}
        </Field>
      )}
    </div>
  );
}

function ExternalLink({ href, label }: { href: string; label: string }) {
  return (
    <a href={href} target="_blank" rel="noreferrer" className={LINK}>
      <span>{label}</span>
      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
    </a>
  );
}

function Actions({
  project,
  onInspect,
}: {
  project: ProjectCaseFile;
  onInspect: (project: ProjectCaseFile) => void;
}) {
  return (
    <div className="mt-5 flex flex-wrap items-center gap-4">
      <button
        type="button"
        onClick={() => onInspect(project)}
        className="inline-flex min-h-[42px] items-center gap-2 border border-[#0FD759]/50 bg-[#0FD759]/10 px-4 py-2 text-xs font-medium text-[#0FD759] transition-colors hover:bg-[#0FD759] hover:text-[#05070A] whitespace-nowrap shrink-0"
      >
        <span>Inspect case file</span>
      </button>

      {project.liveUrl && (
        <ExternalLink href={project.liveUrl} label="Live site" />
      )}
      {project.repoUrl && (
        <ExternalLink href={project.repoUrl} label="Source repository" />
      )}
    </div>
  );
}

export default function CaseFile({
  project,
  onInspect,
  reverse = false,
  detail = "decision",
  className = "mb-20",
  children,
}: CaseFileProps) {
  return (
    <article
      className={`${className} grid grid-cols-1 items-stretch gap-8 border-t border-white/[0.09] pt-14 lg:grid-cols-12 lg:gap-12`}
    >
      {/* Visual */}
      <div
        className={`order-1 overflow-hidden border border-white/[0.09] bg-[#080E14] ${
          reverse
            ? "min-h-[280px] lg:order-2 lg:col-span-5"
            : "min-h-[300px] lg:col-span-6"
        }`}
      >
        <ResilientImage
          src={project.image}
          alt={project.imageAlt}
          title={project.name}
          className="h-full w-full object-cover transition-transform duration-700 hover:scale-[1.02]"
        />
      </div>

      {/* Dossier */}
      <div
        className={`order-2 flex flex-col justify-between py-2 ${
          reverse ? "lg:order-1 lg:col-span-7" : "lg:col-span-6"
        }`}
      >
        <div>
          <Meta project={project} />

          <h3 className="mt-4 font-display text-3xl font-semibold tracking-tight text-[#E8ECEA] sm:text-4xl">
            {project.name}
          </h3>

          <p className="mt-4 max-w-[58ch] text-base leading-[1.7] text-[#858C93]">
            {project.summary}
          </p>

          <Details project={project} detail={detail} />
        </div>

        <div className="mt-8 border-t border-white/[0.08] pt-5">
          <p className={LABEL}>
            {project.role} <span aria-hidden="true">·</span>{" "}
            <span className="text-[#E8ECEA]/90">
              {project.stack.join(" · ")}
            </span>
          </p>

          {/* <Actions project={project} onInspect={onInspect} /> */}
          {children}
        </div>
      </div>
    </article>
  );
}
