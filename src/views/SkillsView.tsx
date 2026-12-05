import skills from "@/content/profile/skills.json";
import type { SkillCategory } from "@/types/content";
import SectionTitle from "@/components/SectionTitle";
import { t, type Locale } from "@/lib/i18n";
import CourseworkMap from "@/components/CourseworkMap";


// 데스크톱에서 가운데 노드 기준 각 분야의 위치 (좌상, 우상, 좌하, 우하)
const POS = ["lg:col-start-1 lg:row-start-1", "lg:col-start-3 lg:row-start-1", "lg:col-start-1 lg:row-start-2", "lg:col-start-3 lg:row-start-2"];
const LEFT = [true, false, true, false];

export default function SkillsView({ locale }: { locale: Locale }) {
  const L = t(locale).skills;
  const categories = (skills.categories as SkillCategory[]).slice(0, 4);

  return (
    <div className="space-y-10">
      <header className="space-y-3">
        <SectionTitle as="h1">{L.title}</SectionTitle>
        <p className="max-w-2xl text-slate-600">{L.lead}</p>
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

      <section aria-labelledby="coursework" className="space-y-5 pt-10">
        <SectionTitle id="coursework" description={locale === "ko" ? "전공 수업을 연구 분야와 가까운 순서로 배치했습니다. 가운데에 가까울수록 관련이 깊습니다." : "Major courses arranged by relevance to my field. The closer to the center, the more closely related."}>Coursework Map</SectionTitle>
        <CourseworkMap locale={locale} />
      </section>
    </div>
  );
}
