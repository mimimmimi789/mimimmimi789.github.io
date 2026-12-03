import type { Metadata } from "next";
import Link from "next/link";
import skills from "@/content/profile/skills.json";
import type { SkillCategory } from "@/types/content";
import SectionTitle from "@/components/SectionTitle";
import Icon from "@/components/Icon";
import { getAllProjects } from "@/lib/projects";

export const metadata: Metadata = { title: "Research Skills", description: "연구 역량 및 도구" };

const BADGE = {
  applied: { text: "연구 적용", cls: "bg-brand-50 text-brand-700 border border-brand-100" },
  reviewed: { text: "검토", cls: "border border-slate-300 text-slate-600 bg-white" },
} as const;

export default function SkillsPage() {
  const categories = skills.categories as SkillCategory[];
  const titles = Object.fromEntries(getAllProjects().map((p) => [p.slug, p.shortTitle]));

  return (
    <div className="space-y-10">
      <header className="space-y-3">
        <SectionTitle as="h1">Research Skills</SectionTitle>
        <p className="max-w-2xl text-slate-600">분야별 연구 역량입니다. 연구 프로젝트에 실제로 적용한 항목과 검토 단계의 항목을 구분해 표시했습니다.</p>
        <ul className="flex flex-wrap gap-4 text-xs text-slate-600" aria-label="표시 기준">
          <li><span className={`mr-1.5 rounded-full px-2 py-0.5 ${BADGE.applied.cls}`}>{BADGE.applied.text}</span>연구 프로젝트에 적용</li>
          <li><span className={`mr-1.5 rounded-full px-2 py-0.5 ${BADGE.reviewed.cls}`}>{BADGE.reviewed.text}</span>검토·계획 단계</li>
        </ul>
      </header>

      <div className="grid gap-6 md:grid-cols-2">
        {categories.map((c, i) => (
          <section key={c.category} className="glass p-6" aria-labelledby={c.category}>
            <h2 id={c.category} className="mb-5 flex items-center gap-3 text-lg font-medium tracking-tight text-ink">
              <span className="icon-tile"><Icon name={["code", "drop", "chart", "wave"][i % 4]} /></span>{c.category}
            </h2>
            <ul className="divide-y divide-brand-50">
              {c.items.map((s) => (
                <li key={s.name} className="flex flex-wrap items-center justify-between gap-2 py-2.5 text-sm">
                  <span className="text-slate-700">{s.name}</span>
                  {s.usage !== "unconfirmed" && (
                    <span
                      className={`rounded-full px-2 py-0.5 text-xs ${BADGE[s.usage].cls}`}
                      title={s.evidence?.map((e) => titles[e] ?? e).join(", ")}
                    >
                      {BADGE[s.usage].text}
                    </span>
                  )}
                  {s.evidence && s.evidence.length > 0 && (
                    <span className="w-full text-xs text-slate-400">
                      근거:{" "}
                      {s.evidence.map((e, i) => (
                        <span key={e}>
                          {i > 0 && ", "}
                          <Link href={`/research/${e}/`} className="hover:text-brand-600">{titles[e] ?? e}</Link>
                        </span>
                      ))}
                    </span>
                  )}
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
}
