import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { renderMarkdown } from "./markdown";
import type { Locale } from "@/types/content";

const PROFILE_DIR = path.join(process.cwd(), "src", "content", "profile");

/** 한국어는 <name>.md, 영어는 <name>.en.md */
export function getProfileMarkdown(name: "about" | "interests", locale: Locale = "en") {
  const file = locale === "ko" ? `${name}.md` : `${name}.en.md`;
  const raw = fs.readFileSync(path.join(PROFILE_DIR, file), "utf8");
  const { data, content } = matter(raw);
  return { data, ...renderMarkdown(content) };
}

/** basePath(GitHub Pages)를 고려해 public/ 경로를 변환 */
export function asset(href: string) {
  if (/^https?:\/\//.test(href)) return href;
  return `${process.env.NEXT_PUBLIC_BASE_PATH || ""}${href}`;
}
