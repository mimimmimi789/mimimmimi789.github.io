import Link from "next/link";
import cv from "@/content/profile/cv.json";
import profile from "@/content/profile/profile.json";
import skills from "@/content/profile/skills.json";
import { asset } from "@/lib/content";
import SectionTitle from "@/components/SectionTitle";
import TodoNote from "@/components/TodoNote";
import PrintButton from "@/components/PrintButton";
import { lp, t, type Locale } from "@/lib/i18n";


function Section({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return (
    <section aria-labelledby={id} className="grid gap-3 border-t border-brand-100 py-6 first:border-t-0 sm:grid-cols-[200px_1fr]">
      <h2 id={id} className="flex items-center gap-2.5 text-sm font-medium text-ink">
        <span aria-hidden className="h-4 w-4 rounded bg-gradient-to-b from-brand-400 to-brand-500" />{title}
      </h2>
      <div className="space-y-3 text-sm text-slate-700">{children}</div>
    </section>
  );
}

/** 항목이 비어 있으면 TODO 표시 (임의로 채우지 않음) */
type Entry = string | { text: string; href?: string; linkLabel?: string };

function EmptyList({ items, what }: { items: Entry[]; what: string }) {
  if (items.length > 0) {
    return (
      <ul className="list-disc space-y-2 pl-5">
        {items.map((x, i) =>
          typeof x === "string" ? (
            <li key={i}>{x}</li>
          ) : (
            <li key={i}>
              {x.text}
              {x.href && (
                <>
                  {" "}
                  <a href={x.href} className="text-brand-600 underline underline-offset-2" target="_blank" rel="noopener noreferrer">
                    {x.linkLabel ?? x.href}
                  </a>
                </>
              )}
            </li>
          ),
        )}
      </ul>
    );
  }
  return <TodoNote>{what} — 확인된 항목이 있으면 cv.json 에 추가 (없으면 섹션 유지 또는 삭제 결정)</TodoNote>;
}

export default function CVView({ locale }: { locale: Locale }) {
  const L = t(locale);
  const c = profile.contact;
  const hasContact = Boolean(c.email || c.github || c.orcid);

  return (
    <div className="space-y-8">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div className="flex items-center gap-5">
          {profile.photo && (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={asset(profile.photo)} alt={L.photoAlt(profile.name)} className="h-24 w-24 shrink-0 rounded-full object-cover object-top ring-4 ring-white shadow-[0_8px_20px_-8px_rgb(43_107_230_/_0.5)]" />
          )}
        <div className="space-y-2">
          <SectionTitle as="h1">Academic CV</SectionTitle>
          <p className="text-lg font-medium text-ink">{profile.name} <span className="text-slate-400">({profile.koreanName})</span></p>
          {profile.position && <p className="text-sm text-slate-600">{profile.position}</p>}
        </div>
        </div>
        {/* CV PDF가 있을 때만 다운로드 버튼 표시 (cv.json 의 pdf) */}
        <div className="no-print flex flex-wrap gap-3">
          {cv.pdf && (
            <a href={asset(cv.pdf)} className="btn-primary" download>
              Download CV (PDF)
            </a>
          )}
          <PrintButton />
        </div>
      </header>

      <div className="glass px-6 sm:px-8">
        <Section id="education" title="Education">
          {cv.education.map((e) => (
            <div key={e.institution} className="space-y-1">
              <p className="font-semibold text-ink">{e.institution}</p>
              <p>{e.degree}{e.period && ` · ${e.period}`}</p>
              {e.todo && <TodoNote>{e.todo}</TodoNote>}
            </div>
          ))}
          <div className="space-y-1">
            <p className="font-semibold text-ink">Prospective: {cv.prospective.degree}</p>
          </div>
        </Section>

        <Section id="interests" title="Research Interests">
          <ul className="list-disc space-y-1 pl-5">{profile.interests.map((i) => <li key={i}>{i}</li>)}</ul>
        </Section>

        <Section id="experience" title="Research Experience">
          {cv.researchExperience.map((r) => (
            <div key={r.slug} className="space-y-0.5">
              <Link href={lp(locale, `/research/${r.slug}/`)} className="font-semibold text-ink hover:text-brand-600">{r.title}</Link>
              <p className="text-slate-600">{r.role}{r.period ? ` · ${r.period}` : ""}</p>
            </div>
          ))}
          <TodoNote>{cv.researchExperienceTodo}</TodoNote>
        </Section>

        <Section id="skills" title="Technical Skills">
          {skills.categories.map((s) => (
            <p key={s.category}><span className="font-semibold text-ink">{s.category}: </span>{s.items.map((i) => i.name).join(", ")}</p>
          ))}
          <p className="text-xs text-slate-500">{L.cv.seeSkills[0]}<Link href={lp(locale, "/skills/")} className="underline">Skills</Link>{L.cv.seeSkills[1]}</p>
        </Section>

        <Section id="publications" title="Publications"><EmptyList items={cv.publications as Entry[]} what="논문" /></Section>
        <Section id="presentations" title="Conference Presentations"><EmptyList items={cv.presentations} what="학회 발표" /></Section>
        <Section id="awards" title="Awards"><EmptyList items={cv.awards} what="수상" /></Section>
        {cv.certifications.length > 0 && <Section id="certifications" title="Certifications"><EmptyList items={cv.certifications} what="자격증" /></Section>}
        {cv.englishProficiency.length > 0 && <Section id="english" title="English Proficiency"><EmptyList items={cv.englishProficiency} what="공인 영어성적" /></Section>}

        <Section id="contact" title="Contact">
          {hasContact ? (
            <ul className="space-y-1">
              {c.email && <li>Email: <a className="text-brand-600 underline" href={`mailto:${c.email}`}>{c.email}</a></li>}
              {c.github && <li>GitHub: <a className="text-brand-600 underline" href={c.github}>{c.github}</a></li>}
              {c.orcid && <li>ORCID: <a className="text-brand-600 underline" href={c.orcid}>{c.orcid}</a></li>}
            </ul>
          ) : (
            <TodoNote>공개할 연락처(이메일 등)를 profile.json 의 contact 에 입력</TodoNote>
          )}
        </Section>
      </div>
    </div>
  );
}
