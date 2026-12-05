import type { Metadata, Viewport } from "next";
import Link from "next/link";
import "./globals.css";
import profile from "@/content/profile/profile.json";
import SiteHeader from "@/components/SiteHeader";
import BackToTop from "@/components/BackToTop";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: profile.site.title, template: `%s | ${profile.name}` },
  description: profile.site.description,
  authors: [{ name: profile.name }],
  keywords: profile.interests,
  openGraph: {
    title: profile.site.title,
    description: profile.site.description,
    type: "website",
    locale: "ko_KR",
    url: "/",
    siteName: `${profile.name} · Research Portfolio`,
    images: profile.photo ? [{ url: profile.photo, alt: profile.name }] : undefined,
  },
  twitter: { card: "summary", title: profile.site.title, description: profile.site.description },
};

export const viewport: Viewport = { themeColor: "#ffffff" };

const FOOT_NAV = [
  { href: "/about/", label: "About" },
  { href: "/research/", label: "Research" },
  { href: "/skills/", label: "Skills" },
  { href: "/interests/", label: "Interests" },
  { href: "/cv/", label: "CV" },
];

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const email = profile.contact.email;
  return (
    <html lang="ko">
      <head>
        {/* Pretendard 웹폰트 (한글·영문 가독성) — 필요한 글자만 내려받는 dynamic subset */}
        <link rel="preconnect" href="https://cdn.jsdelivr.net" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css"
        />
      </head>
      <body className="min-h-screen font-sans">
        <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-50 focus:rounded focus:bg-white focus:px-3 focus:py-2">
          본문으로 건너뛰기
        </a>
        <SiteHeader name={profile.name} email={email} />
        <main id="main" className="mx-auto max-w-5xl px-4 py-10 sm:px-6 sm:py-14">
          {children}
        </main>
        <footer className="site-footer border-t border-brand-100/70">
          <div className="mx-auto flex max-w-5xl flex-col gap-6 px-4 py-10 text-sm sm:px-6 md:flex-row md:items-start md:justify-between">
            <div className="space-y-1.5">
              <p className="font-medium text-ink">{profile.name} <span className="font-normal text-slate-400">{profile.koreanName}</span></p>
              <p className="text-slate-500">{profile.position}</p>
              <p className="text-slate-500">{profile.affiliation} · {profile.major}</p>
              {email && (
                <p className="pt-1">
                  <a href={`mailto:${email}`} className="text-brand-600 underline-offset-2 hover:underline">{email}</a>
                </p>
              )}
            </div>
            <nav aria-label="하단 메뉴">
              <ul className="flex flex-wrap gap-x-5 gap-y-2 text-slate-500 md:justify-end">
                {FOOT_NAV.map((n) => (
                  <li key={n.href}><Link href={n.href} className="hover:text-brand-600">{n.label}</Link></li>
                ))}
              </ul>
            </nav>
          </div>
          <p className="pb-8 text-center text-xs text-slate-400">© {new Date().getFullYear()} {profile.name} ({profile.koreanName}) · Academic Research Portfolio</p>
        </footer>
        <BackToTop />
      </body>
    </html>
  );
}
