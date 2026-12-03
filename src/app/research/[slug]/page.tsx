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
  const tabs = PROJECT_TABS.map((t) => ({
    key: t.key as string,
    label: t.label as string,
    sections: project.sections.filter((s) => (t.sections as readonly string[]).includes(s.title)),
  })).filter((t) => t.sections.length > 0);
  const extra = project.sections.filter((s) => !known.has(s.title));
  if (extra.length) tabs.push({ key: "more", label: "More", sections: extra });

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
    <div key="materials" className="research-prose">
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
  tabs.push({ key: "materials", label: "Materials", sections: [] });

  return (
    <article className="space-y-10">
      <nav aria-label="breadcrumb" className="text-sm text-slate-500">
        <Link href="/research/" className="hover:text-brand-600">Research</Link>
        <span className="mx-2">/</span>
        <span>Project {String(project.order).padStart(2, "0")}</span>
      </nav>

      {/* 개요 */}
      <header className="glass relative overflow-hidden p-6 sm:p-10">
        <span aria-hidden className="pointer-events-none absolute top-4 right-6 hidden text-7xl leading-none font-black text-brand-100 select-none md:block">
          {String(project.order).padStart(2, "0")}
        </span>
        <div className="relative space-y-4">
          <div className="flex flex-wrap items-center gap-3">
            <StatusBadge status={project.status} />
            {project.period && <span className="text-sm text-slate-500">Period: {project.period}</span>}
          </div>
          <h1 className="max-w-3xl md:pr-28 text-2xl leading-tight font-extrabold tracking-tight text-ink sm:text-3xl">
            {project.title}
          </h1>
          <p className="max-w-3xl leading-7 text-slate-700">{project.summary}</p>
          <p className="text-sm"><span className="font-semibold text-brand-700">Role · </span>{project.role}</p>
          <Keywords items={project.keywords} />
          {project.statusNote && (
            <p className="rounded-lg bg-brand-50 px-3 py-2 text-sm text-brand-800">
              <strong className="font-semibold">진행 상태:</strong> {project.statusNote}
            </p>
          )}
        </div>
      </header>

      {/* 제공된 사실 기반 수치 */}
      {project.stats && project.stats.length > 0 && (
        <ul className="grid grid-cols-2 gap-5 sm:grid-cols-4" aria-label="Dataset overview">
          {project.stats.map((s) => (
            <li key={s.label} className="mx-auto w-full max-w-[160px]">
              <div className="stat-bubble">
                <span className="text-xl font-extrabold sm:text-2xl">{s.value}</span>
                <span className="mt-1 text-[11px] leading-tight opacity-90">{s.label}</span>
              </div>
            </li>
          ))}
        </ul>
      )}

      <Tabs tabs={tabs.map(({ key, label }) => ({ key, label }))} panels={panels} />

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
