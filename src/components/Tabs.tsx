"use client";

import { useEffect, useRef, useState } from "react";

type Tab = { key: string; label: string };

/** 접근성(ARIA tabs)을 지키는 간단한 탭. URL 해시(#findings 등)로 특정 탭을 바로 열 수 있습니다. */
export default function Tabs({ tabs, panels }: { tabs: Tab[]; panels: React.ReactNode[] }) {
  const [active, setActive] = useState(0);
  const btns = useRef<(HTMLButtonElement | null)[]>([]);

  useEffect(() => {
    const fromHash = () => {
      const i = tabs.findIndex((t) => `#${t.key}` === window.location.hash);
      if (i >= 0) setActive(i);
    };
    fromHash();
    window.addEventListener("hashchange", fromHash);
    return () => window.removeEventListener("hashchange", fromHash);
  }, [tabs]);

  const select = (i: number, focus = false) => {
    setActive(i);
    history.replaceState(null, "", `#${tabs[i].key}`);
    if (focus) btns.current[i]?.focus();
    btns.current[i]?.scrollIntoView({ block: "nearest", inline: "nearest" });
  };

  const onKey = (e: React.KeyboardEvent) => {
    const n = tabs.length;
    if (e.key === "ArrowRight") select((active + 1) % n, true);
    else if (e.key === "ArrowLeft") select((active - 1 + n) % n, true);
    else if (e.key === "Home") select(0, true);
    else if (e.key === "End") select(n - 1, true);
    else return;
    e.preventDefault();
  };

  return (
    <div>
      <div
        role="tablist"
        aria-label="프로젝트 상세"
        onKeyDown={onKey}
        className="glass z-10 -mx-1 md:sticky md:top-[60px] flex gap-1 overflow-x-auto p-1.5 [scrollbar-width:none]"
      >
        {tabs.map((t, i) => (
          <button
            key={t.key}
            ref={(el) => { btns.current[i] = el; }}
            role="tab"
            id={`tab-${t.key}`}
            aria-selected={active === i}
            aria-controls={`panel-${t.key}`}
            tabIndex={active === i ? 0 : -1}
            onClick={() => select(i)}
            className={`shrink-0 rounded-xl px-4 py-2 text-sm font-medium whitespace-nowrap transition-colors ${
              active === i
                ? "bg-brand-500 text-white shadow-[0_6px_14px_-6px_rgb(43_107_230_/_0.7)]"
                : "text-slate-600 hover:bg-brand-50 hover:text-brand-700"
            }`}
          >
            <span className={`mr-1.5 text-xs ${active === i ? "text-brand-100" : "text-brand-300"}`}>
              {String(i + 1).padStart(2, "0")}
            </span>
            {t.label}
          </button>
        ))}
      </div>
      {panels.map((p, i) => (
        <div
          key={tabs[i].key}
          role="tabpanel"
          id={`panel-${tabs[i].key}`}
          aria-labelledby={`tab-${tabs[i].key}`}
          hidden={active !== i}
          tabIndex={0}
          className="glass mt-5 min-w-0 p-5 focus:outline-none sm:p-8"
        >
          {p}
        </div>
      ))}
    </div>
  );
}
