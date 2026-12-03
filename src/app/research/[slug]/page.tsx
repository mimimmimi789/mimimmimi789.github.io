import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getAllProjects, getProject } from "@/lib/projects";
import { asset } from "@/lib/content";
import StatusBadge from "@/components/StatusBadge";
import Keywords from "@/components/Keywords";
import Tabs from "@/components/Tabs";
import Chart from "@/components/Chart";
import { PROJECT_TABS } from "@/lib/tabs";

export const dynamicParams = false;

export function generateStaticParams() {
  return getAllProjects().map((p) => ({ slug: p.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) return {};
  return { title: p.shortTitle, description: p.summary, keywords: p.keywords };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const all = getAllProjects();
  const idx = all.findIndex((p) => p.slug === slug);
  const prev = all[idx - 1];
  const next = all[idx + 1];
  const images = project.images ?? [];
  const materials = project.materials ?? [];

  // Markdown "## 제목"들을 탭 단위로 묶기 (src/lib/tabs.ts)
  const known = new Set<string>(PROJECT_TABS.flatMap((t) => [...t.sections]));
  // 내용이 비어 있는 섹션(숨겨진 TODO만 있는 경우)은 표시하지 않음
  const filled = project.sections.filter((s) => s.html.trim() !== "");
  const tabs = PROJECT_TABS.map((t) => ({
    key: t.key as string,
    label: t.label as string,
    sections: filled.filter((s) => (t.sections as readonly string[]).includes(s.title)),
  })).filter((t) => t.sections.length > 0);
  const extra = filled.filter((s) => !known.has(s.title));
  if (extra.length) tabs.push({ key: "more", label: "More", sections: extra });

  const hasMaterials = materials.length > 0 || images.length > 0;
  const panels = [
    ...tabs.map((t) => (
      <div key={t.key} className="research-prose">
        {t.sections.map((s) => (
          <section key={s.id} aria-labelledby={s.id} className="mb-10 last:mb-0">
            <h2 id={s.id}>{s.title}</h2>
            <div dangerouslySetInnerHTML={{ __html: s.html }} />
          </section>
        ))}
        {(project.charts ?? []).filter((c) => c.tab === t.key).map((c) => <Chart key={c.id} chart={c} />)}
      </div>
    )),
    hasMaterials && <div key="materials" className="research-prose">
      <h2 id="research-materials">Research Materials</h2>
      {materials.length > 0 ? (
        <ul>
          {materials.map((m) => (
            <li key={m.href}>
              <a href={asset(m.href)} target="_blank" rel="noopener noreferrer">{m.label}</a>
              {m.type && <span className="ml-2 text-xs text-slate-500 uppercase">{m.type}</span>}
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-sm text-slate-500">현재 공개된 연구자료가 없습니다.</p>
      )}
      {/* 이미지: 있을 때만 표시 */}
      {images.map((img) => (
        <figure key={img.src} className="mt-6 overflow-hidden rounded-xl border border-brand-100 bg-white">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={asset(img.src)} alt={img.alt} className="w-full" loading="lazy" />
          {img.caption && <figcaption className="px-4 py-2 text-sm text-slate-600">{img.caption}</figcaption>}
        </figure>
      ))}
    </div>,
  ];
  if (hasMaterials) tabs.push({ key: "materials", label: "Materials", sections: [] });

  return (
    <article className="space-y-10">
      <nav aria-label="breadcrumb" className="text-sm text-slate-500">
        <Link href="/research/" className="hover:text-brand-600">Research</Link>
        <span className="mx-2">/</span>
        <span>Project {String(project.order).padStart(2, "0")}</span>
      </nav>

      {/* 개요 */}
      <header className="space-y-5">
        <div className="flex flex-wrap items-center gap-3">
          <span className="icon-tile text-xs font-medium">{String(project.order).padStart(2, "0")}</span>
          <StatusBadge status={project.status} />
          {project.period && <span className="text-sm text-slate-500">{project.period}</span>}
        </div>
        <h1 className="max-w-4xl text-3xl leading-tight font-medium tracking-tight text-ink sm:text-4xl">{project.title}</h1>
        <p className="max-w-3xl leading-7 text-slate-600">{project.summary}</p>
        <p className="text-sm text-slate-600"><span className="text-slate-400">Role · </span>{project.role}</p>
        <Keywords items={project.keywords} />
      </header>

      {/* 제공된 사실 기반 수치 + 진행 상태 */}
      {(project.stats?.length || project.statusNote) && (
        <section className="relative">
          <div aria-hidden className="pointer-events-none absolute inset-x-[-15%] top-1/2 -z-10 h-64 -translate-y-1/2 bg-[radial-gradient(closest-side,rgb(140_180_248_/_0.4),transparent)] blur-2xl" />
          <div className="panel p-5 sm:p-8">
            {project.stats && project.stats.length > 0 && (
              <ul className="grid grid-cols-2 gap-4 lg:grid-cols-4" aria-label="Key figures">
                {project.stats.map((s) => (
                  <li key={s.label} className="stat-card">
                    <p className="text-2xl font-medium tracking-tight text-brand-600 sm:text-3xl">{s.value}</p>
                    <p className="mt-1.5 text-xs leading-snug text-slate-500">{s.label}</p>
                  </li>
                ))}
              </ul>
            )}
            {project.statusNote && (
              <div className="glass mt-5 px-5 py-4 text-center text-sm leading-6 text-slate-600">
                <span className="font-medium text-ink">진행 상태 · </span>{project.statusNote}
              </div>
            )}
          </div>
        </section>
      )}

      <Tabs tabs={tabs.map(({ key, label }) => ({ key, label }))} panels={panels.filter(Boolean)} />

      <nav aria-label="다른 프로젝트" className="flex flex-col justify-between gap-3 text-sm sm:flex-row">
        {prev ? (
          <Link href={`/research/${prev.slug}/`} className="glass px-4 py-3 hover:text-brand-600">← {prev.shortTitle}</Link>
        ) : <span />}
        {next ? (
          <Link href={`/research/${next.slug}/`} className="glass px-4 py-3 text-right hover:text-brand-600">{next.shortTitle} →</Link>
        ) : <span />}
      </nav>
    </article>
  );
}
