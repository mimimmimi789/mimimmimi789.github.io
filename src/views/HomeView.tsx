import Link from "next/link";
import profile from "@/content/profile/profile.json";
import { getAllProjects } from "@/lib/projects";
import { asset } from "@/lib/content";
import { lp, t, type Locale } from "@/lib/i18n";
import ResearchMap from "@/components/ResearchMap";

const EYEBROW = "text-xs font-medium uppercase tracking-[0.3em] text-brand-600";
const GRAD = "bg-gradient-to-r from-brand-500 to-brand-700 bg-clip-text text-transparent";

export default function HomeView({ locale }: { locale: Locale }) {
  const L = t(locale);
  const ko = locale === "ko";
  const all = getAllProjects(locale);
  const featured = all.filter((p) => p.featured).slice(0, 3);
  const [lead, tail] = profile.researchIdentity.split(" & ");

  return (
    <div className="space-y-28">
      {/* Hero */}
      <section className="pt-6">
        <div className="flex items-center gap-5">
          {profile.photo && (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={asset(profile.photo)} alt={L.photoAlt(profile.name)} className="h-16 w-16 rounded-full object-cover object-top ring-2 ring-white sm:h-20 sm:w-20" />
          )}
          <div>
            {ko ? (profile.ko.position && <p className="text-sm font-medium text-brand-600">{profile.ko.position}</p>) : (profile.position && <p className={EYEBROW}>{profile.position}</p>)}
            <p className="mt-1 text-lg font-medium text-ink sm:text-xl">
              {profile.name}<span className="ml-2 text-base font-normal text-slate-400">{profile.koreanName}</span>
            </p>
          </div>
        </div>
        {/* 연구 지향 키워드 (profile.json 의 tags / ko.tags) */}
        <ul aria-label={ko ? "연구 키워드" : "Research keywords"} className="mt-8 flex flex-wrap gap-2">
          {(ko ? profile.ko.tags : profile.tags).map((tag) => (
            <li key={tag} className="rounded-full border border-brand-200/80 bg-white/80 px-3.5 py-1.5 text-sm font-medium text-brand-700 shadow-[0_6px_16px_-10px_rgb(43_107_230_/_0.6)] backdrop-blur-sm">
              <span className="text-brand-400">#</span>{tag}
            </li>
          ))}
        </ul>
        <h1 className="mt-8 text-[2.5rem] font-semibold leading-[1.04] min-[400px]:text-5xl tracking-tight text-ink sm:text-7xl lg:text-8xl">
          {lead}
          {tail && <span className={`block pb-[0.15em] ${GRAD}`}>&amp;&nbsp;{tail}.</span>}
        </h1>
        <div className="mt-8 grid gap-8 md:grid-cols-[1.4fr_1fr] md:items-end">
          <p className="border-l-2 border-brand-500 pl-5 text-[15px] leading-7 text-slate-700">{ko ? profile.ko.introduction : profile.introduction}</p>
          <div className="space-y-5 md:text-right">
            <p className="text-sm text-slate-500">
              {ko ? <>{profile.ko.affiliation}<br />{profile.majorKo} · {profile.doubleMajorKo}</> : <>{profile.affiliation}<br />{profile.major} · {profile.doubleMajor}</>}
            </p>
            <div className="flex flex-wrap gap-3 md:justify-end">
              <Link href={lp(locale, "/research/")} className="btn-primary">Research Projects</Link>
              <Link href={lp(locale, "/cv/")} className="btn-secondary">Academic CV</Link>
            </div>
          </div>
        </div>
      </section>

      {/* Research question */}
      <section aria-labelledby="rq" className="border-y border-brand-100 py-14 text-center">
        <p id="rq" className={EYEBROW}>Research Question</p>
        {ko ? (
          <p className="mx-auto mt-6 max-w-4xl text-3xl font-semibold leading-tight tracking-tight text-ink sm:text-5xl">
            <span className={GRAD}>관측이 부족하고 측정 방식도 서로 다른</span> 자료로 수질을 어떻게 더 잘 추정하고 예측할 수 있을까?
          </p>
        ) : (
          <p className="mx-auto mt-6 max-w-4xl text-3xl font-semibold leading-tight tracking-tight text-ink sm:text-5xl">
            How can we improve water quality estimation and prediction under <span className={GRAD}>limited and heterogeneous</span> monitoring data?
          </p>
        )}
        <p className="mt-6 text-sm tracking-wide text-slate-500">Sparse sampling · Heterogeneous networks · River structure · Generalization</p>
      </section>

      {/* Research at a glance (개념도) */}
      <section aria-labelledby="glance" className="space-y-6">
        <div>
          <p id="glance" className={EYEBROW}>{L.home.visualEyebrow}</p>
          <p className="mt-3 max-w-3xl text-slate-600">{L.home.visualLead}</p>
        </div>
        <ResearchMap locale={locale} />
      </section>

      {/* Research interests */}
      <section aria-labelledby="kw">
        <p id="kw" className={EYEBROW}>Research Interests</p>
        <p className="mt-3 text-slate-600">{L.home.interestsLead}</p>
        <ol className="mt-8 grid gap-x-12 md:grid-cols-2">
          {(ko ? profile.ko.interests : profile.interests).map((k, i) => (
            <li key={k} className="flex items-baseline gap-5 border-t border-brand-100 py-5">
              <span className="w-8 shrink-0 text-sm font-medium text-brand-500">{String(i + 1).padStart(2, "0")}</span>
              <span className="text-xl font-medium tracking-tight text-ink sm:text-2xl">{k}</span>
            </li>
          ))}
        </ol>
      </section>

      {/* Featured projects */}
      <section aria-labelledby="fp">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p id="fp" className={EYEBROW}>Featured Research</p>
            <p className="mt-3 text-slate-600">{L.home.featuredLead}</p>
          </div>
          {all.length > featured.length && (
            <Link href={lp(locale, "/research/")} className="text-sm text-brand-600 hover:underline">{L.home.viewAll(all.length)}</Link>
          )}
        </div>
        <ol className="mt-6 divide-y divide-brand-100 border-y border-brand-100">
          {featured.map((p, i) => (
            <li key={p.slug} className="group relative grid gap-3 py-8 md:grid-cols-[110px_1fr] md:items-baseline md:gap-8">
              <span className="text-5xl font-semibold tracking-tight text-brand-100 transition-colors group-hover:text-brand-300 md:text-6xl">{String(i + 1).padStart(2, "0")}</span>
              <div>
                <h3 className="text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
                  <Link href={lp(locale, `/research/${p.slug}/`)} className="after:absolute after:inset-0 group-hover:text-brand-600">{p.shortTitle}</Link>
                </h3>
                <p className="mt-2 line-clamp-2 max-w-2xl text-sm leading-6 text-slate-500">{p.summary}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      {/* CTA */}
      <section className="pb-24 text-center">
        <p className="text-3xl font-semibold tracking-tight text-ink sm:text-4xl">More about my research<span className="text-brand-500">.</span></p>
        {profile.contact.email && (
          <p className="mt-4 text-sm text-slate-500">
            {L.home.reach}{" "}
            <a href={`mailto:${profile.contact.email}`} className="font-medium text-brand-600 underline-offset-2 hover:underline">{profile.contact.email}</a>
          </p>
        )}
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          {profile.contact.email && <a href={`mailto:${profile.contact.email}`} className="btn-primary">{L.contact}</a>}
          <Link href={lp(locale, "/cv/")} className={profile.contact.email ? "btn-secondary" : "btn-primary"}>Academic CV</Link>
          <Link href={lp(locale, "/interests/")} className="btn-secondary">Future Research</Link>
        </div>
      </section>
    </div>
  );
}
