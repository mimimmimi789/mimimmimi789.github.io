import type { Metadata, Viewport } from "next";
import "./globals.css";
import profile from "@/content/profile/profile.json";
import SiteHeader from "@/components/SiteHeader";
import BackToTop from "@/components/BackToTop";
import SiteFooter from "@/components/SiteFooter";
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
    locale: "en_US",
    alternateLocale: ["ko_KR"],
    url: "/",
    siteName: `${profile.name} · Research Portfolio`,
    images: profile.photo ? [{ url: profile.photo, alt: profile.name }] : undefined,
  },
  twitter: { card: "summary", title: profile.site.title, description: profile.site.description },
};

export const viewport: Viewport = { themeColor: "#ffffff" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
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
          Skip to content
        </a>
        <SiteHeader name={profile.name} email={profile.contact.email} />
        <main id="main" className="mx-auto max-w-5xl px-4 py-10 sm:px-6 sm:py-14">
          {children}
        </main>
        <SiteFooter />
        <BackToTop />
      </body>
    </html>
  );
}
