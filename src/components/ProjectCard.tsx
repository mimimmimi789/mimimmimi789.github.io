import Link from "next/link";
import type { ProjectMeta } from "@/types/content";
import Keywords from "./Keywords";
import { lp, t, type Locale } from "@/lib/i18n";

export default function ProjectCard({ project, index, locale }: { project: ProjectMeta; index?: number; locale: Locale }) {
  return (
    <article className="glass group relative flex flex-col gap-4 p-6 transition-shadow hover:shadow-[0_14px_40px_-14px_rgb(43_107_230_/_0.45)]">
      <div className="flex flex-wrap items-center gap-3">
        {index !== undefined && (
          <span className="icon-tile text-xs font-medium" aria-hidden>
            {String(index + 1).padStart(2, "0")}
          </span>
        )}
        {project.period && <span className="text-xs text-slate-500">{project.period}</span>}
      </div>
      <div>
        <h3 className="text-lg leading-snug font-medium tracking-tight text-ink">
          <Link href={lp(locale, `/research/${project.slug}/`)} className="after:absolute after:inset-0 hover:text-brand-600">
            {project.title}
          </Link>
        </h3>
        <p className="mt-2 text-sm leading-6 text-slate-500">{project.summary}</p>
      </div>
      <Keywords items={project.keywords} />
      <p className="mt-auto text-sm text-brand-600">{t(locale).research.details}</p>
    </article>
  );
}
