"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { lp, type Locale } from "@/lib/i18n";

/** EN / 한국어 전환. 같은 페이지의 다른 언어 주소로 이동하고, 열려 있던 탭(#hash)도 유지합니다. */
export default function LangSwitch({ locale, rest, label }: { locale: Locale; rest: string; label: string }) {
  const [hash, setHash] = useState("");
  useEffect(() => {
    const read = () => setHash(window.location.hash);
    read();
    window.addEventListener("hashchange", read);
    // 탭 전환은 replaceState라 hashchange가 없으므로 클릭 직전에 다시 읽음
    return () => window.removeEventListener("hashchange", read);
  }, []);

  const opts: { l: Locale; text: string; title: string }[] = [
    { l: "en", text: "EN", title: "English" },
    { l: "ko", text: "한국어", title: "한국어" },
  ];

  return (
    <div role="group" aria-label={label} className="no-print inline-flex rounded-lg border border-slate-200 bg-white/80 p-0.5 text-xs">
      {opts.map((o) => {
        const active = o.l === locale;
        return (
          <Link
            key={o.l}
            href={lp(o.l, rest) + hash}
            hrefLang={o.l}
            lang={o.l}
            title={o.title}
            aria-current={active ? "true" : undefined}
            onClick={() => {
              setHash(window.location.hash);
            }}
            onMouseEnter={() => setHash(window.location.hash)}
            onFocus={() => setHash(window.location.hash)}
            className={`rounded-md px-2.5 py-1 font-medium transition-colors ${
              active ? "bg-brand-500 text-white" : "text-slate-500 hover:text-brand-700"
            }`}
          >
            {o.text}
          </Link>
        );
      })}
    </div>
  );
}
