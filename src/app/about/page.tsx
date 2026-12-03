import type { Metadata } from "next";
import profile from "@/content/profile/profile.json";
import { getProfileMarkdown } from "@/lib/content";
import SectionTitle from "@/components/SectionTitle";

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

      <section aria-labelledby="profile" className="space-y-5">
        <SectionTitle id="profile">Profile</SectionTitle>
        <dl className="glass grid gap-x-6 gap-y-3 p-6 sm:grid-cols-[180px_1fr]">
          {facts.map(([k, v]) => (
            <div key={k} className="contents">
              <dt className="text-sm font-semibold text-brand-700">{k}</dt>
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
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brand-500 text-sm font-bold text-white">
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
