import { Marked } from "marked";
import profile from "@/content/profile/profile.json";

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/<[^>]+>/g, "")
    .replace(/&amp;/g, "and")
    .replace(/[^a-z0-9가-힣\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-");
}

/**
 * Markdown → HTML 변환
 * - h2 제목에 id를 부여해 목차(TOC)에서 링크할 수 있게 합니다.
 * - "> **TODO:** ..." 인용문은 TODO 박스로, "> **진행 상태:** ..." 는 상태 안내 박스로 표시합니다.
 * - profile.json 의 site.showTodoNotes 가 false 이면 TODO 박스를 숨깁니다.
 */
export function renderMarkdown(source: string) {
  const headings: { id: string; text: string }[] = [];
  const marked = new Marked({
    gfm: true,
    renderer: {
      heading({ tokens, depth }) {
        const text = this.parser.parseInline(tokens);
        if (depth === 2) {
          const id = slugify(text);
          headings.push({ id, text });
          return `<h2 id="${id}">${text}</h2>\n`;
        }
        return `<h${depth}>${text}</h${depth}>\n`;
      },
      table(token) {
        // 표가 좁은 화면에서 넘치지 않도록 감쌉니다.
        const header = token.header
          .map((c) => `<th>${this.parser.parseInline(c.tokens)}</th>`)
          .join("");
        const rows = token.rows
          .map((r) => `<tr>${r.map((c) => `<td>${this.parser.parseInline(c.tokens)}</td>`).join("")}</tr>`)
          .join("");
        return `<div class="table-wrap"><table><thead><tr>${header}</tr></thead><tbody>${rows}</tbody></table></div>\n`;
      },
    },
  });

  let html = marked.parse(source, { async: false }) as string;
  html = html
    .replace(/<blockquote>\s*<p><strong>TODO:/g, '<blockquote class="note note-todo"><p><strong>TODO:')
    .replace(/<blockquote>\s*<p><strong>진행 상태:/g, '<blockquote class="note note-status"><p><strong>진행 상태:');
  if (!profile.site.showTodoNotes) {
    html = html.replace(/<blockquote class="note note-todo">[\s\S]*?<\/blockquote>\s*/g, "");
  }
  return { html, headings };
}
