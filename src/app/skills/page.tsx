import type { Metadata } from "next";
import Link from "next/link";
import skills from "@/content/profile/skills.json";
import type { SkillCategory } from "@/types/content";
import SectionTitle from "@/components/SectionTitle";
import Icon from "@/components/Icon";
import { getAllProjects } from "@/lib/projects";

export const metadata: Metadata = { title: "Research Skills", description: "연구 역량 마인드맵" };

const ICONS = ["code", "drop", "chart", "wave"];
// 데스크톱에서 가운데 노드 기준 각 분야 카드의 위치 (좌상, 우상, 좌하, 우하)
const POS = ["lg:col-start-1 lg:row-start-1", "lg:col-start-3 lg:row-start-1", "lg:col-start-1 lg:row-start-2", "lg:col-start-3 lg:row-start-2"];
const SIDE = ["left", "right", "left", "right"] as const;

export default function SkillsPage() {
  const categories = (skills.categories as SkillCategory[]).slice(0, 4);
  const projects = getAllProjects();
  const num = Object.fromEntries(projects.map((p) => [p.slug, String(p.order).padStart(2, "0")]));
  const titles = Object.fromEntries(projects.map((p) => [p.slug, p.shortTitle]));

  return (
    <div className="space-y-10">
      <header className="space-y-3">
        <SectionTitle as="h1">Research Skills</SectionTitle>
        <p className="max-w-2xl text-slate-600">연구 프로젝트에 실제로 적용한 역량을 분야별로 정리했습니다. 각 항목 옆 번호를 누르면 해당 프로젝트로 이동합니다.</p>
      </header>

      <div className="relative">
        {/* 연결선 (데스크톱) */}
        <svg aria-hidden className="pointer-events-none absolute inset-0 hidden h-full w-full lg:block" preserveAspectRatio="none" viewBox="0 0 100 100">
          {[[30, 25], [70, 25], [30, 75], [70, 75]].map(([x, y]) => (
            <path key={`${x}-${y}`} d={`M50 50 C ${(50 + x) / 2} 50, ${(50 + x) / 2} ${y}, ${x} ${y}`} fill="none" stroke="#9db8ee" strokeWidth="0.35" vectorEffect="non-scaling-stroke" style={{ strokeWidth: 2 }} />
          ))}
        </svg>

        <div className="relative grid gap-6 lg:grid-cols-[1fr_220px_1fr] lg:grid-rows-2 lg:gap-x-16 lg:gap-y-10">
          {/* 중심 노드 */}
          <div className="flex items-center justify-center lg:col-start-2 lg:row-span-2 lg:row-start-1">
            <div className="relative flex h-44 w-44 flex-col items-center justify-center rounded-full bg-gradient-to-br from-brand-500 to-brand-700 text-center text-white shadow-[0_24px_48px_-20px_rgb(43_107_230_/_0.7)]">
              <span aria-hidden className="absolute -inset-3 rounded-full border border-brand-200/70" />
              <span className="text-xs uppercase tracking-[0.2em] text-white/80">Kim Minju</span>
              <span className="mt-1 text-lg font-medium leading-6">Research<br />Skills</span>
            </div>
          </div>

          {categories.map((c, i) => (
            <section key={c.category} aria-labelledby={`cat-${i}`} className={`glass relative p-5 ${POS[i]}`}>
              <h2 id={`cat-${i}`} className={`mb-4 flex items-center gap-3 text-base font-medium tracking-tight text-ink ${SIDE[i] === "right" ? "" : "lg:flex-row-reverse lg:text-right"}`}>
                <span className="icon-tile"><Icon name={ICONS[i % ICONS.length]} /></span>
                <span className={SIDE[i] === "right" ? "" : "lg:flex-1"}>{c.category}</span>
              </h2>
              <ul className={`space-y-2 border-brand-200 ${SIDE[i] === "right" ? "border-l pl-4" : "border-l pl-4 lg:border-l-0 lg:border-r lg:pl-0 lg:pr-4"}`}>
                {c.items.map((s) => (
                  <li key={s.name} className={`relative flex flex-wrap items-center gap-x-2 gap-y-1 text-sm ${SIDE[i] === "right" ? "" : "lg:flex-row-reverse"}`}>
                    <span aria-hidden className={`absolute top-1/2 h-px w-3 bg-brand-200 ${SIDE[i] === "right" ? "-left-4" : "-left-4 lg:left-auto lg:-right-4"}`} />
                    <span className="rounded-lg border border-brand-100 bg-white/80 px-2.5 py-1 text-slate-700">{s.name}</span>
                    <span className="flex gap-1">
                      {[...(s.evidence ?? [])].sort((a, b) => (num[a] ?? "").localeCompare(num[b] ?? "")).map((e) => (
                        <Link key={e} href={`/research/${e}/`} title={titles[e] ?? e} className="rounded-full bg-brand-50 px-1.5 text-[10px] font-medium leading-4 text-brand-600 hover:bg-brand-100">
                          {num[e] ?? "?"}
                        </Link>
                      ))}
                    </span>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </div>

      <ol className="flex flex-wrap gap-x-5 gap-y-2 text-xs text-slate-500" aria-label="프로젝트 번호">
        {projects.map((p) => (
          <li key={p.slug}>
            <Link href={`/research/${p.slug}/`} className="hover:text-brand-600">
              <span className="mr-1 rounded-full bg-brand-50 px-1.5 font-medium text-brand-600">{num[p.slug]}</span>{p.shortTitle}
            </Link>
          </li>
        ))}
      </ol>
    </div>
  );
}
