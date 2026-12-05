"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { splitPath, t } from "@/lib/i18n";

/** 긴 페이지에서 맨 위로 이동하는 버튼 */
export default function BackToTop() {
  const [show, setShow] = useState(false);
  const label = t(splitPath(usePathname()).locale).backToTop;
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 900);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <button
      type="button"
      aria-label={label}
      onClick={() => window.scrollTo({ top: 0 })}
      className={`no-print fixed right-4 bottom-4 z-30 inline-flex h-11 w-11 items-center justify-center rounded-full border border-white bg-white/85 text-brand-600 shadow-[0_10px_24px_-10px_rgb(43_107_230_/_0.6)] backdrop-blur-md transition-all hover:bg-brand-500 hover:text-white sm:right-6 sm:bottom-6 ${
        show ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-2 opacity-0"
      }`}
    >
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
        <path d="M12 19V5M5 12l7-7 7 7" />
      </svg>
    </button>
  );
}
