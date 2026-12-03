import type { Metadata } from "next";
import skills from "@/content/profile/skills.json";
import type { SkillCategory } from "@/types/content";
import SectionTitle from "@/components/SectionTitle";

export const metadata: Metadata = { title: "Research Skills", description: "연구 역량 마인드맵" };

// 데스크톱에서 가운데 노드 기준 각 분야의 위치 (좌상, 우상, 좌하, 우하)
const POS = ["lg:col-start-1 lg:row-start-1", "lg:col-start-3 lg:row-start-1", "lg:col-start-1 lg:row-start-2", "lg:col-start-3 lg:row-start-2"];
const LEFT = [true, false, true, false];

export default function SkillsPage() {
  const categories = (skills.categories as SkillCategory[]).slice(0, 4);

  return (
    <div className="space-y-10">
      <header className="space-y-3">
        <SectionTitle as="h1">Research Skills</SectionTitle>
        <p className="max-w-2xl text-slate-600">연구 프로젝트에 실제로 적용한 역량을 분야별로 정리했습니다.</p>
      </header>

      <div className="relative">
        <svg aria-hidden className="pointer-events-none absolute inset-0 hidden h-full w-full lg:block" preserveAspectRatio="none" viewBox="0 0 100 100">
          {[[35, 4], [65, 4], [35, 55], [65, 55]].map(([x, y]) => (
            <path key={`${x}-${y}`} d={`M50 50 C ${(50 + x) / 2} 50, ${(50 + x) / 2} ${y}, ${x} ${y}`} fill="none" stroke="#c7d7f5" vectorEffect="non-scaling-stroke" style={{ strokeWidth: 1.5 }} />
          ))}
        </svg>

        <div className="relative grid gap-10 lg:grid-cols-[1fr_180px_1fr] lg:grid-rows-2 lg:gap-x-16 lg:gap-y-14">
          <div className="flex items-center justify-center lg:col-start-2 lg:row-span-2 lg:row-start-1">
            <div className="flex h-32 w-32 items-center justify-center rounded-full bg-brand-600 text-center text-base font-medium leading-6 text-white">
              Research<br />Skills
            </div>
          </div>

          {categories.map((c, i) => (
            <section key={c.category} aria-labelledby={`cat-${i}`} className={`${POS[i]} ${LEFT[i] ? "lg:text-right" : ""}`}>
              <h2 id={`cat-${i}`} className="text-lg font-medium tracking-tight text-brand-700">{c.category}</h2>
              <ul className="mt-3 space-y-1.5 text-[15px] text-slate-700">
                {c.items.map((s) => <li key={s.name}>{s.name}</li>)}
              </ul>
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}
