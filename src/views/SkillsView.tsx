import SectionTitle from "@/components/SectionTitle";
import { t, type Locale } from "@/lib/i18n";
import CourseworkMap from "@/components/CourseworkMap";
import SkillsGraph from "@/components/SkillsGraph";

export default function SkillsView({ locale }: { locale: Locale }) {
  const L = t(locale).skills;

  return (
    <div className="space-y-10">
      <header className="space-y-3">
        <SectionTitle as="h1">{L.title}</SectionTitle>
        <p className="max-w-2xl text-slate-600">{L.lead}</p>
      </header>

      <section aria-labelledby="coursework" className="space-y-5">
        <SectionTitle id="coursework" description={locale === "ko" ? "전공 수업을 연구 분야와 가까운 순서로 배치했습니다. 가운데에 가까울수록 관련이 깊습니다." : "Major courses arranged by relevance to my field. The closer to the center, the more closely related."}>Coursework Map</SectionTitle>
        <CourseworkMap locale={locale} />
      </section>

      <section aria-labelledby="skills-graph" className="space-y-5 pt-6">
        <SectionTitle id="skills-graph" description={locale === "ko" ? "역량을 분야별로 묶고, 실제로 적용한 프로젝트와 연결했습니다." : "Skills grouped by area and linked to the projects where I applied them."}>Skills Graph</SectionTitle>
        <SkillsGraph locale={locale} />
      </section>
    </div>
  );
}
