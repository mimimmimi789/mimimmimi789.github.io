import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getAllProjects, getProject } from "@/lib/projects";
import ProjectView from "@/views/ProjectView";


export const dynamicParams = false;

export function generateStaticParams() {
  return getAllProjects("en").map((p) => ({ slug: p.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = getProject(slug, "en");
  if (!p) return {};
  return {
    title: p.shortTitle,
    description: p.summary,
    keywords: p.keywords,
    alternates: { canonical: `/research/${slug}/`, languages: { en: `/research/${slug}/`, ko: `/ko/research/${slug}/` } },
  };
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  const project = getProject(slug, "en");
  if (!project) notFound();
  return <ProjectView project={project} locale="en" />;
}
