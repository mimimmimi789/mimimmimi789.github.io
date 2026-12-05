"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const NAV = [
  { href: "/", label: "Home" },
  { href: "/about/", label: "About" },
  { href: "/research/", label: "Research" },
  { href: "/skills/", label: "Skills" },
  { href: "/interests/", label: "Interests" },
  { href: "/cv/", label: "CV" },
];

export default function SiteHeader({ name, email }: { name: string; email?: string }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href.replace(/\/$/, ""));

  // 페이지 이동 시 모바일 메뉴 닫기
  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const linkClass = (href: string) =>
    `rounded-lg px-3 py-1.5 transition-colors ${
      isActive(href)
        ? "bg-brand-50 font-medium text-brand-700"
        : "text-slate-600 hover:bg-brand-50 hover:text-brand-700"
    }`;

  return (
    <header
      className={`site-header sticky top-0 z-30 border-b bg-white/75 backdrop-blur-md transition-shadow ${
        scrolled ? "border-slate-200/70 shadow-[0_6px_24px_-16px_rgb(26_36_51_/_0.25)]" : "border-slate-200/40"
      }`}
    >
      <div className="mx-auto flex max-w-5xl items-center justify-between gap-6 px-4 py-3 sm:px-6">
        <Link href="/" className="flex items-center gap-2 font-medium tracking-tight text-ink">
          <span aria-hidden className="h-5 w-5 rounded-md bg-gradient-to-b from-brand-400 to-brand-500 shadow-[0_4px_10px_-4px_rgb(43_107_230_/_0.7)]" />
          {name}
        </Link>

        {/* 데스크톱 메뉴 */}
        <nav aria-label="주요 메뉴" className="hidden md:block">
          <ul className="flex items-center gap-x-1 text-sm">
            {NAV.map((item) => (
              <li key={item.href}>
                <Link href={item.href} aria-current={isActive(item.href) ? "page" : undefined} className={linkClass(item.href)}>
                  {item.label}
                </Link>
              </li>
            ))}
            {email && (
              <li className="ml-2">
                <a href={`mailto:${email}`} className="btn-primary !px-3.5 !py-1.5">Contact</a>
              </li>
            )}
          </ul>
        </nav>

        {/* 모바일 메뉴 버튼 */}
        <button
          type="button"
          className="-mr-2 inline-flex h-10 w-10 items-center justify-center rounded-lg text-slate-700 hover:bg-brand-50 md:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? "메뉴 닫기" : "메뉴 열기"}
          onClick={() => setOpen((v) => !v)}
        >
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden>
            {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
          </svg>
        </button>
      </div>

      {open && (
        <nav id="mobile-nav" aria-label="주요 메뉴" className="border-t border-slate-200/60 bg-white/95 md:hidden">
          <ul className="mx-auto grid max-w-5xl gap-1 px-4 py-3 text-[15px]">
            {NAV.map((item) => (
              <li key={item.href}>
                <Link href={item.href} aria-current={isActive(item.href) ? "page" : undefined} className={`block ${linkClass(item.href)} py-2.5`}>
                  {item.label}
                </Link>
              </li>
            ))}
            {email && (
              <li className="pt-2">
                <a href={`mailto:${email}`} className="btn-primary w-full">Contact · {email}</a>
              </li>
            )}
          </ul>
        </nav>
      )}
    </header>
  );
}
