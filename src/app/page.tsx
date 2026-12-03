import Link from "next/link";
import profile from "@/content/profile/profile.json";
import { getAllProjects } from "@/lib/projects";
import SectionTitle from "@/components/SectionTitle";
import StatusBadge from "@/components/StatusBadge";
import { asset } from "@/lib/content";

export default function HomePage() {
  const featured = getAllProjects().filter((p) => p.featured).slice(0, 3);

  return (
    <div className="space-y-16">
      {/* Hero */}
      <section className="relative overflow-hidden rounded-3xl glass px-6 py-12 sm:px-10 sm:py-16">
        <div className="flex flex-col-reverse gap-10 md:flex-row md:items-center md:justify-between">
        <div className="relative max-w-2xl">
          <p className="text-sm font-semibold tracking-wide text-brand-600">{profile.position}</p>
          <h1 className="mt-2 text-4xl font-extrabold tracking-tight text-ink sm:text-5xl">
            {profile.name}
            <span className="ml-3 align-middle text-xl font-semibold text-slate-400">{profile.koreanName}</span>
          </h1>
          <p className="mt-3 text-lg font-semibold text-brand-700">{profile.researchIdentity}</p>
          <p className="mt-6 leading-7 text-slate-700">{profile.introduction}</p>
          <p className="mt-4 text-sm text-slate-500">
            {profile.affiliation} · {profile.major} (Major) · {profile.doubleMajor} (Double Major)
          </p>
          <div className="mt-8 flex flex-wrap gap-3 text-sm">
            <Link href="/research/" className="rounded-full bg-brand-500 px-5 py-2.5 font-semibold text-white shadow-[0_6px_16px_-6px_rgb(43_107_230_/_0.7)] hover:bg-brand-600">
              Research Projects
            </Link>
            <Link href="/cv/" className="rounded-full border border-brand-200 bg-white px-5 py-2.5 font-semibold text-brand-700 hover:bg-brand-50">
              Academic CV
            </Link>
          </div>
        </div>
        {profile.photo && (
          <div className="relative mx-auto flex h-64 w-64 shrink-0 items-center justify-center sm:h-72 sm:w-72 md:mx-0">
            {/* 동심원 장식 */}
            <span aria-hidden className="absolute inset-0 rounded-full border border-brand-200/70" />
            <span aria-hidden className="absolute inset-4 rounded-full border border-brand-200/80" />
            <span aria-hidden className="absolute inset-8 rounded-full bg-gradient-to-br from-brand-100 to-brand-300/60" />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={asset(profile.photo)}
              alt={`${profile.name} 프로필 사진`}
              className="relative h-48 w-48 rounded-full object-cover object-top shadow-[0_12px_30px_-10px_rgb(43_107_230_/_0.55)] ring-4 ring-white sm:h-52 sm:w-52"
            />
          </div>
        )}
        </div>
      </section>

      {/* Research question */}
      <section aria-labelledby="rq" className="space-y-5">
        <SectionTitle id="rq">Research Question</SectionTitle>
        <blockquote className="glass border-l-4 border-l-brand-500 px-6 py-5 text-lg leading-8 font-medium text-ink italic">
          “{profile.researchQuestion}”
        </blockquote>
      </section>

      {/* Keywords */}
      <section aria-labelledby="kw" className="space-y-5">
        <SectionTitle id="kw">Research Keywords</SectionTitle>
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {profile.interests.map((k) => (
            <li key={k} className="glass flex items-center gap-3 px-4 py-3 text-sm font-medium text-slate-700">
              <span aria-hidden className="h-2 w-2 shrink-0 rounded-full bg-brand-500 ring-4 ring-brand-100" />
              {k}
            </li>
          ))}
        </ul>
      </section>

      {/* Featured projects: 01 / 02 / 03 */}
      <section aria-labelledby="fp" className="space-y-6">
        <SectionTitle id="fp">Featured Research Projects</SectionTitle>
        <ol className="grid gap-6 md:grid-cols-3">
          {featured.map((p, i) => (
            <li key={p.slug} className="glass relative flex flex-col items-center px-5 pt-8 pb-6 text-center">
              <div className="relative flex h-28 w-28 items-center justify-center rounded-full border border-brand-100 bg-gradient-to-b from-white to-brand-50">
                <span aria-hidden className="absolute inset-2 rounded-full border border-dashed border-brand-200" />
                <span className="text-4xl font-black tracking-tight text-brand-500">{String(i + 1).padStart(2, "0")}</span>
              </div>
              <h3 className="mt-5 text-base leading-snug font-bold text-ink">
                <Link href={`/research/${p.slug}/`} className="after:absolute after:inset-0 hover:text-brand-600">
                  {p.shortTitle}
                </Link>
              </h3>
              <p className="mt-2 line-clamp-3 text-sm leading-6 text-slate-600">{p.summary}</p>
              <div className="mt-4"><StatusBadge status={p.status} /></div>
            </li>
          ))}
        </ol>
      </section>
    </div>
  );
}
