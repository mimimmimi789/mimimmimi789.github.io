import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import type { Locale, Project, ProjectMeta } from "@/types/content";
import { renderMarkdown } from "./markdown";

const PROJECTS_DIR = path.join(process.cwd(), "src", "content", "projects");

function dirFor(locale: Locale) {
  return path.join(PROJECTS_DIR, locale);
}

function readProject(locale: Locale, file: string): Project {
  const raw = fs.readFileSync(path.join(dirFor(locale), file), "utf8");
  const { data, content } = matter(raw);
  const slug = file.replace(/\.mdx?$/, "");
  const { html, headings } = renderMarkdown(content);
  return {
    ...(data as Omit<ProjectMeta, "slug">),
    period: data.period || undefined,
    slug,
    html,
    headings,
  };
}

/** content/projects/<locale>/ 안의 .md 파일을 읽어 order 순으로 반환 (목록 자동 생성) */
export function getAllProjects(locale: Locale = "ko"): Project[] {
  const dir = dirFor(locale);
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir)
    .filter((f) => /\.mdx?$/.test(f) && !f.startsWith("_"))
    .map((f) => readProject(locale, f))
    .sort((a, b) => a.order - b.order);
}

export function getProject(slug: string, locale: Locale = "ko"): Project | undefined {
  return getAllProjects(locale).find((p) => p.slug === slug);
}
