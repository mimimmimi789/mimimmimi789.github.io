import type { Metadata } from "next";
import { getProfileMarkdown } from "@/lib/content";

export const metadata: Metadata = { title: "Future Research Interests", description: "향후 연구 관심 분야" };

const EYEBROW = "text-xs font-medium uppercase tracking-[0.3em] text-brand-600";
const GRAD = "bg-gradient-to-r from-brand-500 to-brand-700 bg-clip-text text-transparent";

export default function InterestsPage() {
  const { data, html } = getProfileMarkdown("interests");
  const topics = (data.topics as string[]) ?? [];
  const paras = html.split("</p>").map((p) => p.replace(/<\/?p>/g, "").trim()).filter(Boolean);
  const [lead, ...rest] = paras;
  const title = data.title as string;
  const cut = title.lastIndexOf("Water Quality");
  const head = cut > 0 ? title.slice(0, cut).trim().replace(/-/g, "\u2011") : title;
  const tail = cut > 0 ? title.slice(cut) : "";

  return (
    <div className="space-y-20 pb-16">
      <header className="pt-6">
        <h1 className={EYEBROW}>Future Research Interests</h1>
        <p className="mt-6 text-[2.5rem] font-semibold leading-[1.04] min-[400px]:text-5xl tracking-tight text-ink sm:text-7xl lg:text-8xl">
          {head}
          {tail && <span className={`block pb-[0.15em] ${GRAD}`}>{tail}.</span>}
        </p>
        {lead && <p className="mt-8 max-w-3xl border-l-2 border-brand-500 pl-5 break-keep text-lg leading-8 text-slate-700" dangerouslySetInnerHTML={{ __html: lead }} />}
      </header>

      <section aria-labelledby="topics">
        <p id="topics" className={EYEBROW}>Research Topics</p>
        <ol className="mt-4 divide-y divide-brand-100 border-y border-brand-100">
          {topics.map((t, i) => (
            <li key={t} className="flex items-baseline gap-6 py-6 sm:gap-10">
              <span className="w-14 shrink-0 text-4xl font-semibold tracking-tight text-brand-100 sm:w-20 sm:text-6xl">{String(i + 1).padStart(2, "0")}</span>
              <span className="break-keep text-2xl font-semibold tracking-tight text-ink sm:text-4xl">{t}</span>
            </li>
          ))}
        </ol>
      </section>

      {rest.length > 0 && (
        <section aria-labelledby="next" className="text-center">
          <p id="next" className={EYEBROW}>In Graduate School</p>
          {rest.map((p) => (
            <p key={p} className="mx-auto mt-6 max-w-3xl break-keep text-2xl font-semibold leading-snug tracking-tight text-ink sm:text-3xl" dangerouslySetInnerHTML={{ __html: p }} />
          ))}
        </section>
      )}
    </div>
  );
}
