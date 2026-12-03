import Link from "next/link";
import profile from "@/content/profile/profile.json";
import { getAllProjects } from "@/lib/projects";
import SectionTitle from "@/components/SectionTitle";
import StatusBadge from "@/components/StatusBadge";
import Icon from "@/components/Icon";
import { asset } from "@/lib/content";

const INTEREST_ICONS = ["drop", "spark", "map", "eye", "wave", "network"];
const PROJECT_ICONS = ["network", "wave", "eye", "map"];

export default function HomePage() {
  const all = getAllProjects();
  const featured = all.filter((p) => p.featured).slice(0, 3);

  return (
    <div className="space-y-28">
      {/* Hero */}
      <section className="relative grid items-center gap-12 pt-6 md:grid-cols-[1fr_auto]">
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-brand-600">{profile.position}</p>
          <h1 className="mt-3 text-5xl font-medium tracking-tight text-ink sm:text-6xl">
            {profile.name}
            <span className="ml-3 align-middle text-2xl font-normal text-slate-400">{profile.koreanName}</span>
          </h1>
          <p className="mt-4 text-xl font-normal tracking-tight text-slate-700">{profile.researchIdentity}</p>
          <p className="mt-6 leading-7 text-slate-600">{profile.introduction}</p>
          <p className="mt-4 text-sm text-slate-500">
            {profile.affiliation} · {profile.major} (Major) · {profile.doubleMajor} (Double Major)
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/research/" className="btn-primary">Research Projects</Link>
            <Link href="/cv/" className="btn-secondary">Academic CV</Link>
          </div>
        </div>
        {profile.photo && (
          <div className="relative mx-auto flex h-72 w-72 items-center justify-center md:mx-0">
            <span aria-hidden className="absolute inset-0 rounded-full bg-brand-200/50 blur-3xl" />
            <span aria-hidden className="absolute inset-3 rounded-full border border-white/90 bg-white/40 backdrop-blur-md" />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={asset(profile.photo)}
              alt={`${profile.name} 프로필 사진`}
              className="relative h-56 w-56 rounded-full object-cover object-top ring-4 ring-white shadow-[0_20px_40px_-20px_rgb(43_107_230_/_0.6)]"
            />
          </div>
        )}
      </section>

      {/* Research keywords: stack-style cards */}
      <section aria-labelledby="kw" className="space-y-8">
        <SectionTitle id="kw" nowrap description="제한적이고 이질적인 관측자료로 수질을 추정·예측하는 데이터 기반 모델링을 연구합니다.">
          Research Interests
        </SectionTitle>
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {profile.interests.map((k, i) => (
            <li key={k} className="glass flex flex-col gap-4 p-6">
              <span className="icon-tile"><Icon name={INTEREST_ICONS[i % INTEREST_ICONS.length]} /></span>
              <span className="text-[15px] font-medium text-ink">{k}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* Research question panel */}
      <section aria-labelledby="rq" className="relative">
        <div aria-hidden className="pointer-events-none absolute inset-x-[-20%] top-1/2 -z-10 h-72 -translate-y-1/2 bg-[radial-gradient(closest-side,rgb(140_180_248_/_0.45),transparent)] blur-2xl" />
        <div className="panel mx-auto max-w-2xl px-6 py-10 text-center sm:px-10">
          <h2 id="rq" className="text-2xl font-medium tracking-tight text-ink">Research Question</h2>
          <ul className="mt-8 grid grid-cols-2 gap-6 sm:grid-cols-4">
            {[
              ["clock", "Sparse sampling"],
              ["network", "Heterogeneous networks"],
              ["map", "River structure"],
              ["chart", "Generalization"],
            ].map(([icon, label]) => (
              <li key={label} className="flex flex-col items-center gap-3 text-sm text-slate-600">
                <span className="icon-tile-soft"><Icon name={icon} /></span>
                {label}
              </li>
            ))}
          </ul>
          <div className="glass mt-8 px-6 py-6">
            <p className="text-lg font-medium tracking-tight text-ink">“{profile.researchQuestion}”</p>
          </div>
        </div>
      </section>

      {/* Featured projects */}
      <section aria-labelledby="fp" className="space-y-10">
        <SectionTitle id="fp" align="center" description="연구 질문, 자료, 방법, 결과, 본인 기여를 프로젝트별로 정리했습니다.">
          Featured Research Projects
        </SectionTitle>
        <ol className="grid gap-5 md:grid-cols-3">
          {featured.map((p, i) => (
            <li key={p.slug} className="glass group relative flex flex-col gap-4 p-6 transition-shadow hover:shadow-[0_18px_40px_-18px_rgb(43_107_230_/_0.5)]">
              <div className="flex items-center justify-between">
                <span className="icon-tile"><Icon name={PROJECT_ICONS[i % PROJECT_ICONS.length]} /></span>
                <span className="text-xs font-medium text-slate-400">{String(i + 1).padStart(2, "0")}</span>
              </div>
              <h3 className="text-base leading-snug font-medium text-ink">
                <Link href={`/research/${p.slug}/`} className="after:absolute after:inset-0 group-hover:text-brand-600">
                  {p.shortTitle}
                </Link>
              </h3>
              <p className="line-clamp-3 text-sm leading-6 text-slate-500">{p.summary}</p>
              <div className="mt-auto"><StatusBadge status={p.status} /></div>
            </li>
          ))}
        </ol>
        {all.length > featured.length && (
          <p className="text-center text-sm">
            <Link href="/research/" className="text-brand-600 hover:underline">전체 프로젝트 {all.length}개 보기 →</Link>
          </p>
        )}
      </section>

      {/* CTA */}
      <section className="relative overflow-hidden pb-24 text-center">
        <p className="text-slate-600">연구 내용과 이력을 더 자세히 보시려면</p>
        <div className="mt-5 flex flex-wrap justify-center gap-3">
          <Link href="/cv/" className="btn-primary">Academic CV</Link>
          <Link href="/interests/" className="btn-secondary">Future Research</Link>
        </div>
        <span aria-hidden className="orb -bottom-24 left-[6%] h-44 w-44 opacity-90" />
        <span aria-hidden className="orb -bottom-16 left-[18%] h-28 w-28 opacity-70" />
        <span aria-hidden className="orb -bottom-28 right-[8%] h-36 w-36 opacity-60" />
      </section>
    </div>
  );
}
