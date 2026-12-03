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
        <p className="text-lg font-semibold text-brand-700">{data.title as string}</p>
      </header>

      <section className="glass p-6 sm:p-8">
        <div className="research-prose" dangerouslySetInnerHTML={{ __html: lead + "</p>" }} />
        <p className="mt-6 mb-4 text-sm font-semibold text-ink">특히 다음 연구 주제에 관심이 있습니다.</p>
        <ol className="grid gap-3 sm:grid-cols-2">
          {topics.map((t, i) => (
            <li key={t} className="flex items-center gap-4 rounded-xl border border-brand-100 bg-white/80 px-4 py-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-brand-400 to-brand-600 text-sm font-bold text-white shadow-[0_4px_12px_-4px_rgb(43_107_230_/_0.6)]">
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
