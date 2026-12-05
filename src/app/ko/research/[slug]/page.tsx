import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getAllProjects, getProject } from "@/lib/projects";
import ProjectView from "@/views/ProjectView";
import HtmlLang from "@/components/HtmlLang";

export const dynamicParams = false;

export function generateStaticParams() {
  return getAllProjects("ko").map((p) => ({ slug: p.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = getProject(slug, "ko");
  if (!p) return {};
  return {
    title: p.shortTitle,
    description: p.summary,
    keywords: p.keywords,
    alternates: { canonical: `/ko/research/${slug}/`, languages: { en: `/research/${slug}/`, ko: `/ko/research/${slug}/` } },
  };
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  const project = getProject(slug, "ko");
  if (!project) notFound();
  return <><HtmlLang lang="ko" /><ProjectView project={project} locale="ko" /></>;
}
