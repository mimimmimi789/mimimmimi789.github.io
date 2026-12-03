import Link from "next/link";
import type { ProjectMeta } from "@/types/content";
import StatusBadge from "./StatusBadge";
import Keywords from "./Keywords";

export default function ProjectCard({ project, index }: { project: ProjectMeta; index?: number }) {
  return (
    <article className="glass group relative flex flex-col gap-4 p-6 transition-shadow hover:shadow-[0_14px_40px_-14px_rgb(43_107_230_/_0.45)]">
      <div className="flex flex-wrap items-center gap-3">
        {index !== undefined && (
          <span className="text-3xl font-black tracking-tight text-brand-200" aria-hidden>
            {String(index + 1).padStart(2, "0")}
          </span>
        )}
        <StatusBadge status={project.status} />
        <span className="text-xs text-slate-500">
          {project.period ? project.period : "기간 미기재"}
        </span>
      </div>
      <div>
        <h3 className="text-lg leading-snug font-bold text-ink">
          <Link href={`/research/${project.slug}/`} className="after:absolute after:inset-0 hover:text-brand-600">
            {project.title}
          </Link>
        </h3>
        <p className="mt-2 text-sm leading-6 text-slate-600">{project.summary}</p>
      </div>
      <Keywords items={project.keywords} />
      <p className="mt-auto text-sm font-medium text-brand-600">상세 보기 →</p>
    </article>
  );
}
