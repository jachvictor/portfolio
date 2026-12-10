import { ArrowUpRight, Lock } from "lucide-react";

export default function RepoCard({
  project,
  setSelectedProject,
}: {
  project: any;
  setSelectedProject: (project: any) => void;
}) {
  return (
    <div className="mt-6 flex flex-wrap items-center gap-3">
      {/* Primary CTA */}
      <button
        type="button"
        onClick={() => setSelectedProject(project)}
        className="inline-flex min-h-[42px] shrink-0 items-center gap-2 whitespace-nowrap bg-[#0FD759] px-5 py-2.5 text-xs font-semibold text-[#05070A] transition-colors hover:bg-[#32e674]"
      >
        <span>Read full architecture notes</span>
      </button>

      {/* Split Repositories (Frontend / Backend) */}
      {project.repos?.frontend || project.repos?.backend ? (
        <div className="inline-flex min-h-[42px] shrink-0 items-stretch divide-x divide-white/[0.14] border border-white/[0.14] bg-white/[0.02]">
          {project.repos.frontend &&
            (project.repos.frontend.private || !project.repos.frontend.url ? (
              <span
                title="Frontend repository is private"
                className="inline-flex cursor-not-allowed items-center gap-1.5 whitespace-nowrap px-3.5 py-2.5 text-xs font-medium text-[#E8ECEA]/45"
              >
                <Lock className="h-3.5 w-3.5 opacity-70" aria-hidden="true" />
                <span>Frontend (Private)</span>
              </span>
            ) : (
              <a
                href={project.repos.frontend.url}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 whitespace-nowrap px-3.5 py-2.5 text-xs font-medium text-[#E8ECEA] transition-colors hover:bg-[#0FD759]/[0.08] hover:text-[#0FD759]"
              >
                <span>Frontend Repo</span>
                <ArrowUpRight
                  className="h-3.5 w-3.5 opacity-80"
                  aria-hidden="true"
                />
              </a>
            ))}

          {project.repos.backend &&
            (project.repos.backend.private || !project.repos.backend.url ? (
              <span
                title="Backend repository is private"
                className="inline-flex cursor-not-allowed items-center gap-1.5 whitespace-nowrap px-3.5 py-2.5 text-xs font-medium text-[#E8ECEA]/45"
              >
                <Lock className="h-3.5 w-3.5 opacity-70" aria-hidden="true" />
                <span>Backend (Private)</span>
              </span>
            ) : (
              <a
                href={project.repos.backend.url}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 whitespace-nowrap px-3.5 py-2.5 text-xs font-medium text-[#E8ECEA] transition-colors hover:bg-[#0FD759]/[0.08] hover:text-[#0FD759]"
              >
                <span>Backend Repo</span>
                <ArrowUpRight
                  className="h-3.5 w-3.5 opacity-80"
                  aria-hidden="true"
                />
              </a>
            ))}
        </div>
      ) : (
        project.repoUrl && (
          <a
            href={project.repoUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex min-h-[42px] shrink-0 items-center gap-1.5 whitespace-nowrap border border-white/[0.14] px-4 py-2.5 text-xs font-medium text-[#E8ECEA] transition-colors hover:border-[#0FD759]/50 hover:text-[#0FD759]"
          >
            <span>Repository</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        )
      )}
    </div>
  );
}
