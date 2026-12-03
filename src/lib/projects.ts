import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import type { Locale, Project, ProjectMeta, ProjectSection } from "@/types/content";
import { renderMarkdown, slugify } from "./markdown";

const PROJECTS_DIR = path.join(process.cwd(), "src", "content", "projects");

function dirFor(locale: Locale) {
  return path.join(PROJECTS_DIR, locale);
}

/** 본문을 "## 제목" 단위로 나눠 각각 HTML로 변환 (탭 구성에 사용) */
function splitSections(content: string): ProjectSection[] {
  return content
    .split(/^## /m)
    .slice(1)
    .map((chunk) => {
      const nl = chunk.indexOf("\n");
      const title = (nl === -1 ? chunk : chunk.slice(0, nl)).trim();
      const body = nl === -1 ? "" : chunk.slice(nl + 1);
      return { id: slugify(title), title, html: renderMarkdown(body).html };
    });
}

function readProject(locale: Locale, file: string): Project {
  const raw = fs.readFileSync(path.join(dirFor(locale), file), "utf8");
  const { data, content } = matter(raw);
  const slug = file.replace(/\.mdx?$/, "");
  return {
    ...(data as Omit<ProjectMeta, "slug">),
    period: data.period || undefined,
    slug,
    sections: splitSections(content),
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
