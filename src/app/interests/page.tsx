import type { Metadata } from "next";
import { getProfileMarkdown } from "@/lib/content";
import SectionTitle from "@/components/SectionTitle";

export const metadata: Metadata = { title: "Future Research Interests", description: "향후 연구 관심 분야" };

export default function InterestsPage() {
  const { data, html } = getProfileMarkdown("interests");
  const topics = (data.topics as string[]) ?? [];
  const [lead, ...rest] = html.split("</p>");

  return (
    <div className="space-y-10">
      <header className="space-y-3">
        <SectionTitle as="h1">Future Research Interests</SectionTitle>
        <p className="text-lg text-slate-600">{data.title as string}</p>
      </header>

      <section className="glass p-6 sm:p-8">
        <div className="research-prose" dangerouslySetInnerHTML={{ __html: lead + "</p>" }} />
        <p className="mt-6 mb-4 text-sm font-semibold text-ink">특히 다음 연구 주제에 관심이 있습니다.</p>
        <ol className="grid gap-3 sm:grid-cols-2">
          {topics.map((t, i) => (
            <li key={t} className="glass flex items-center gap-4 px-4 py-4">
              <span className="icon-tile text-xs font-medium">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="text-sm font-medium text-slate-700">{t}</span>
            </li>
          ))}
        </ol>
        <div className="research-prose mt-6" dangerouslySetInnerHTML={{ __html: rest.join("</p>") }} />
      </section>
    </div>
  );
}
