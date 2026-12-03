import type { Metadata } from "next";
import "./globals.css";
import profile from "@/content/profile/profile.json";
import SiteHeader from "@/components/SiteHeader";

export const metadata: Metadata = {
  title: { default: profile.site.title, template: `%s | ${profile.name}` },
  description: profile.site.description,
  authors: [{ name: profile.name }],
  keywords: profile.interests,
  openGraph: {
    title: profile.site.title,
    description: profile.site.description,
    type: "website",
    locale: "ko_KR",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko">
      <body className="min-h-screen font-sans">
        <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-50 focus:rounded focus:bg-white focus:px-3 focus:py-2">
          본문으로 건너뛰기
        </a>
        <SiteHeader name={profile.name} />
        <main id="main" className="mx-auto max-w-5xl px-4 py-10 sm:px-6 sm:py-14">
          {children}
        </main>
        <footer className="border-t border-brand-100/70 py-8 text-center text-xs text-slate-500">
          © {profile.name} ({profile.koreanName}) · Academic Research Portfolio · {profile.site.version}
        </footer>
      </body>
    </html>
  );
}
