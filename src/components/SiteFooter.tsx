"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import profile from "@/content/profile/profile.json";
import { lp, splitPath, t } from "@/lib/i18n";

export default function SiteFooter() {
  const { locale } = splitPath(usePathname());
  const L = t(locale);
  const ko = locale === "ko";
  const email = profile.contact.email;
  const nav = (["about", "research", "skills", "interests", "cv"] as const).map((k) => ({ href: lp(locale, `/${k}/`), label: L.nav[k] }));

  return (
    <footer className="site-footer border-t border-brand-100/70">
      <div className="mx-auto flex max-w-5xl flex-col gap-6 px-4 py-10 text-sm sm:px-6 md:flex-row md:items-start md:justify-between">
        <div className="space-y-1.5">
          <p className="font-medium text-ink">{profile.name} <span className="font-normal text-slate-400">{profile.koreanName}</span></p>
          {(ko ? profile.ko.position : profile.position) && <p className="text-slate-500">{ko ? profile.ko.position : profile.position}</p>}
          <p className="text-slate-500">{ko ? `${profile.ko.affiliation} · ${profile.majorKo}` : `${profile.affiliation} · ${profile.major}`}</p>
          {email && (
            <p className="pt-1">
              <a href={`mailto:${email}`} className="text-brand-600 underline-offset-2 hover:underline">{email}</a>
            </p>
          )}
        </div>
        <nav aria-label={L.footerMenu}>
          <ul className="flex flex-wrap gap-x-5 gap-y-2 text-slate-500 md:justify-end">
            {nav.map((n) => (
              <li key={n.href}><Link href={n.href} className="hover:text-brand-600">{n.label}</Link></li>
            ))}
          </ul>
        </nav>
      </div>
      <p className="pb-8 text-center text-xs text-slate-400">© {new Date().getFullYear()} {profile.name} ({profile.koreanName}) · Academic Research Portfolio</p>
    </footer>
  );
}
