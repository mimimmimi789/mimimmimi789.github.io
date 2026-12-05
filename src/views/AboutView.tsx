import profile from "@/content/profile/profile.json";
import { getProfileMarkdown } from "@/lib/content";
import SectionTitle from "@/components/SectionTitle";
import identity from "@/content/profile/identity.json";
import story from "@/content/profile/story.json";
import type { Locale } from "@/lib/i18n";


export default function AboutView({ locale }: { locale: Locale }) {
  const ko = locale === "ko";
  const about = getProfileMarkdown("about", locale);
  const facts = [
    ["Name", `${profile.name} (${profile.koreanName})`],
    ["Affiliation", profile.affiliation],
    ["Major", `${profile.major} (${profile.majorKo})`],
    ["Double Major", `${profile.doubleMajor} (${profile.doubleMajorKo})`],
    ["Intended Degree", profile.intendedDegree],
    ...(profile.contact.email ? [["Email", profile.contact.email]] : []),
  ];

  return (
    <div className="space-y-14">
      <header className="space-y-3">
        <SectionTitle as="h1">About</SectionTitle>
        <p className="text-slate-600">{profile.researchIdentity}</p>
      </header>

      <section className="glass p-6 sm:p-8">
        <div className="research-prose max-w-none text-[15px]" dangerouslySetInnerHTML={{ __html: about.html }} />
      </section>


      {/* In My Own Words: 본인 인터뷰 답변 기반 (story.json) */}
      <section aria-labelledby="own-words" className="space-y-10">
        <SectionTitle id="own-words" description={story.subtitle[locale]}>{story.title}</SectionTitle>
        <figure className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-brand-500 to-brand-700 px-6 py-10 text-white sm:px-10 sm:py-14">
          <div aria-hidden className="pointer-events-none absolute -top-16 -right-10 h-56 w-56 rounded-full bg-white/10" />
          <span aria-hidden className="block text-6xl leading-none font-semibold text-white/40">“</span>
          <blockquote className="relative mt-2 max-w-3xl text-2xl leading-snug font-semibold tracking-tight sm:text-4xl">{story.quote[locale]}</blockquote>
          <figcaption className="mt-5 text-sm text-brand-100">— {profile.name} {ko ? `(${profile.koreanName})` : ""}</figcaption>
        </figure>
        <ol className="grid gap-5 md:grid-cols-2">
          {story.items.map((it, i) => (
            <li key={it.en.title} className="glass p-6">
              <p className="flex items-baseline gap-3">
                <span className="text-sm font-medium text-brand-500">{String(i + 1).padStart(2, "0")}</span>
                <span className="text-lg font-semibold tracking-tight text-ink">{it[locale].title}</span>
              </p>
              <div className="mt-3 space-y-3 text-[15px] leading-7 text-slate-700">
                {it[locale].body.map((b) => <p key={b}>{b}</p>)}
              </div>
            </li>
          ))}
        </ol>
        <p className="text-center text-lg font-medium text-ink sm:text-xl">{story.closing[locale]}</p>
      </section>

      <section aria-labelledby="identity" className="space-y-16">
        <SectionTitle id="identity" description={ko ? identity.subtitleKo : "A researcher who looks at problems from many angles, digs until the cause is found, and builds useful answers"}>Research Identity</SectionTitle>

        {/* 타이틀 */}
        <div>
          <p className="text-xs font-medium uppercase tracking-[0.3em] text-brand-600">{identity.eyebrow}</p>
          <h3 className="mt-5 text-[2.5rem] font-semibold leading-[0.98] min-[400px]:text-5xl tracking-tight text-ink sm:text-7xl lg:text-8xl">
            Many Angles,
            <span className="block bg-gradient-to-r from-brand-500 to-brand-700 bg-clip-text pb-[0.15em] text-transparent">One Useful Answer.</span>
          </h3>
          <div className="mt-8 grid gap-8 md:grid-cols-[1fr_1.2fr] md:items-start">
            <p className="text-lg font-medium leading-7 text-ink sm:text-xl">
              {identity.subtitle}
              <span className="mt-3 block text-sm font-normal italic leading-6 text-slate-500">{identity.tagline}</span>
            </p>
            <div className="space-y-3 border-l-2 border-brand-500 pl-5 text-[15px] leading-7 text-slate-700">
              {(ko ? identity.intro : identity.introEn).map((t) => <p key={t}>{t}</p>)}
            </div>
          </div>
        </div>

        {/* Research DNA */}
        <div className="border-y border-brand-100 py-10">
          <p className="text-xs font-medium uppercase tracking-[0.3em] text-brand-600">Research DNA · {identity.dna.caption}</p>
          <ol className="mt-6 grid gap-6 md:grid-cols-3">
            {identity.dna.steps.map((d, i) => (
              <li key={d.en}>
                <p className="text-5xl font-semibold tracking-tight text-ink md:text-4xl lg:text-5xl">
                  {d.en}<span className="text-brand-500">.</span>
                </p>
                <p className="mt-2 text-sm text-slate-500"><span className="mr-2 font-medium text-brand-600">{String(i + 1).padStart(2, "0")}</span>{ko ? d.ko : d.enDesc}</p>
              </li>
            ))}
          </ol>
          <p className="mt-8 text-2xl font-medium tracking-tight text-slate-300 sm:text-3xl">
            + <span className="text-ink">{identity.dna.base}</span>
            <span className="ml-3 align-middle text-sm font-normal text-slate-500">{ko ? identity.dna.baseKo : identity.dna.baseEn}</span>
          </p>
        </div>

        {/* Principles */}
        <div>
          <p className="text-xs font-medium uppercase tracking-[0.3em] text-brand-600">My Research Principles</p>
          <ol className="mt-4 divide-y divide-brand-100">
            {identity.principles.map((t, i) => (
              <li key={t.en} className="grid gap-2 py-6 md:grid-cols-[110px_1fr_1fr] md:items-baseline md:gap-8">
                <span className="text-5xl font-semibold tracking-tight text-brand-100 md:text-6xl">{String(i + 1).padStart(2, "0")}</span>
                <div>
                  <p className="text-2xl font-semibold tracking-tight text-ink sm:text-3xl">{t.en}</p>
                  <p className="mt-1 text-[15px] text-slate-700">{ko ? t.ko : t.enDesc}</p>
                </div>
                <p className="text-sm leading-6 text-slate-500">{ko ? t.example : t.exampleEn}</p>
              </li>
            ))}
          </ol>
        </div>

        {/* Philosophy */}
        <figure className="text-center">
          <p className="text-xs font-medium uppercase tracking-[0.3em] text-brand-600">Research Philosophy</p>
          <blockquote className="mx-auto mt-6 max-w-4xl text-3xl font-semibold leading-tight tracking-tight text-ink sm:text-5xl">
            “Not the most complex model,
            but the most <span className="bg-gradient-to-r from-brand-500 to-brand-700 bg-clip-text text-transparent">useful and defensible</span> solution.”
          </blockquote>
          <figcaption className="mt-5 text-[15px] text-slate-500">{ko ? identity.philosophyKo : identity.philosophyEn}</figcaption>
        </figure>
      </section>

      <section aria-labelledby="profile" className="space-y-5">
        <SectionTitle id="profile">Profile</SectionTitle>
        <dl className="glass grid gap-x-6 gap-y-3 p-6 sm:grid-cols-[180px_1fr]">
          {facts.map(([k, v]) => (
            <div key={k} className="contents">
              <dt className="text-sm font-medium text-slate-400">{k}</dt>
              <dd className="text-sm text-slate-700">{v}</dd>
            </div>
          ))}
        </dl>
      </section>

    </div>
  );
}
