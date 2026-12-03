import type { Metadata } from "next";
import profile from "@/content/profile/profile.json";
import { getProfileMarkdown } from "@/lib/content";
import SectionTitle from "@/components/SectionTitle";
import Icon from "@/components/Icon";
import identity from "@/content/profile/identity.json";

export const metadata: Metadata = { title: "About", description: "연구자 소개 및 연구 관심 분야" };

export default function AboutPage() {
  const about = getProfileMarkdown("about");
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


      <section aria-labelledby="identity" className="space-y-6">
        <SectionTitle id="identity" description="연구 경험에서 드러난 연구 방식을 정리했습니다.">Research Identity</SectionTitle>

        <div className="panel relative overflow-hidden p-6 sm:p-10">
          <p className="text-xs font-medium uppercase tracking-[0.18em] text-brand-600">My Research Identity</p>
          <h3 className="mt-3 text-2xl font-medium tracking-tight text-ink sm:text-3xl">{identity.title}</h3>
          <p className="mt-1 text-sm text-slate-500">{identity.titleKo}</p>
          <p className="mt-5 max-w-3xl text-[15px] leading-7 text-slate-700">{identity.statement}</p>
          <ul className="mt-5 flex flex-wrap gap-2">
            {identity.tags.map((t) => <li key={t} className="keyword">{t}</li>)}
          </ul>
        </div>

        <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {identity.traits.map((t, i) => (
            <li key={t.en} className="glass flex flex-col gap-3 p-6">
              <div className="flex items-center gap-3">
                <span className="icon-tile"><Icon name={t.icon} /></span>
                <span className="text-xs font-medium text-slate-400">{String(i + 1).padStart(2, "0")}</span>
              </div>
              <div>
                <p className="text-[15px] font-medium text-ink">{t.en}</p>
                <p className="text-xs text-slate-500">{t.ko}</p>
              </div>
              <p className="text-sm leading-6 text-slate-700">{t.desc}</p>
              <p className="mt-auto border-t border-brand-100 pt-3 text-xs leading-5 text-slate-500">{t.example}</p>
            </li>
          ))}
        </ol>

        <div className="glass p-6 sm:p-8">
          <p className="text-sm font-medium text-ink">My Research Approach</p>
          <ol className="mt-5 grid gap-3 sm:grid-cols-5">
            {identity.approach.map((a, i) => (
              <li key={a.step} className="relative rounded-xl border border-brand-100 bg-white/70 p-4">
                <p className="text-[11px] font-medium tracking-wider text-brand-600">{String(i + 1).padStart(2, "0")} · {a.step.toUpperCase()}</p>
                <p className="mt-1 text-sm font-medium text-ink">{a.ko}</p>
                <p className="mt-1 text-xs leading-5 text-slate-500">{a.q}</p>
              </li>
            ))}
          </ol>
        </div>

        <div className="grid gap-4 lg:grid-cols-[1.3fr_1fr]">
          <div className="glass overflow-x-auto p-6">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left text-xs text-slate-400">
                  <th className="pb-3 font-medium">현재 드러나는 강점</th>
                  <th className="pb-3 pl-4 font-medium">석사과정에서 심화할 역량</th>
                </tr>
              </thead>
              <tbody>
                {identity.strengths.map(([a, b]) => (
                  <tr key={a} className="border-t border-brand-100">
                    <td className="py-2.5 text-slate-700">{a}</td>
                    <td className="py-2.5 pl-4 text-slate-500">{b}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <figure className="glass flex flex-col justify-center gap-3 p-6">
            <p className="text-xs font-medium uppercase tracking-[0.18em] text-brand-600">Research Philosophy</p>
            <blockquote className="text-[15px] font-medium leading-7 text-ink">“{identity.philosophy}”</blockquote>
            <figcaption className="text-sm leading-6 text-slate-500">{identity.philosophyKo}</figcaption>
          </figure>
        </div>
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

      <section aria-labelledby="interests" className="space-y-5">
        <SectionTitle id="interests">Research Interests</SectionTitle>
        <ol className="grid gap-3 sm:grid-cols-2">
          {profile.interests.map((k, i) => (
            <li key={k} className="glass flex items-center gap-4 px-5 py-4">
              <span className="icon-tile text-xs font-medium">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="text-sm font-medium text-slate-700">{k}</span>
            </li>
          ))}
        </ol>
        <p className="glass px-6 py-4 text-sm leading-7 text-slate-700">
          <span className="font-semibold text-brand-700">Core question · </span>
          {profile.researchQuestion}
        </p>
      </section>
    </div>
  );
}
