import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getAllProjects, getProject } from "@/lib/projects";
import { asset } from "@/lib/content";
import StatusBadge from "@/components/StatusBadge";
import Keywords from "@/components/Keywords";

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
  const toc = [...project.headings, { id: "research-materials", text: "Research Materials" }];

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
            <span className="text-sm text-slate-500">Period: {project.period ?? "미기재"}</span>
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

      <div className="grid gap-8 lg:grid-cols-[200px_1fr]">
        <aside className="hidden lg:block">
          <nav aria-label="목차" className="sticky top-24 space-y-1 text-sm">
            <p className="mb-2 font-semibold text-ink">Contents</p>
            {toc.map((h, i) => (
              <a key={h.id} href={`#${h.id}`} className="block rounded px-2 py-1 text-slate-600 hover:bg-brand-50 hover:text-brand-700">
                <span className="mr-1.5 text-brand-400">{i + 1}.</span>{h.text.replace(/&amp;/g, "&")}
              </a>
            ))}
          </nav>
        </aside>

        <div className="glass min-w-0 p-5 sm:p-8">
          <div className="research-prose" dangerouslySetInnerHTML={{ __html: project.html }} />

          {/* 이미지: 있을 때만 표시 */}
          {images.length > 0 && (
            <section className="mt-12 space-y-6" aria-label="Figures">
              {images.map((img) => (
                <figure key={img.src} className="overflow-hidden rounded-xl border border-brand-100 bg-white">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={asset(img.src)} alt={img.alt} className="w-full" loading="lazy" />
                  {img.caption && <figcaption className="px-4 py-2 text-sm text-slate-600">{img.caption}</figcaption>}
                </figure>
              ))}
            </section>
          )}

          <section className="research-prose mt-12">
            <h2 id="research-materials">Research Materials</h2>
            {materials.length > 0 ? (
              <ul className="space-y-2">
                {materials.map((m) => (
                  <li key={m.href}>
                    <a href={asset(m.href)} className="text-brand-600 underline underline-offset-2" target="_blank" rel="noopener noreferrer">
                      {m.label}
                    </a>
                    {m.type && <span className="ml-2 text-xs text-slate-500 uppercase">{m.type}</span>}
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-sm text-slate-500">현재 공개된 연구자료가 없습니다.</p>
            )}
          </section>
        </div>
      </div>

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
