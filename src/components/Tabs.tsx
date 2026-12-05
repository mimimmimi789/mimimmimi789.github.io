"use client";

import { useEffect, useRef, useState } from "react";

type Tab = { key: string; label: string };

/** 접근성(ARIA tabs)을 지키는 간단한 탭. URL 해시(#findings 등)로 특정 탭을 바로 열 수 있습니다. */
export default function Tabs({ tabs, panels, label = "Project details" }: { tabs: Tab[]; panels: React.ReactNode[]; label?: string }) {
  const [active, setActive] = useState(0);
  const btns = useRef<(HTMLButtonElement | null)[]>([]);
  const wrap = useRef<HTMLDivElement>(null);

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
    // 탭 영역이 화면 위로 지나가 있으면 탭 상단으로 이동
    const top = wrap.current?.getBoundingClientRect().top ?? 0;
    if (top < 0) wrap.current?.scrollIntoView({ block: "start" });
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
    <div ref={wrap} className="scroll-mt-20">
      <div className="relative md:sticky md:top-[60px] z-10">
      <div
        role="tablist"
        aria-label={label}
        onKeyDown={onKey}
        className="glass flex gap-1 overflow-x-auto p-1.5 pr-8 [scrollbar-width:none] md:pr-1.5"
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
            className={`shrink-0 rounded-lg px-4 py-2 text-sm whitespace-nowrap transition-colors ${
              active === i
                ? "bg-brand-500 font-medium text-white shadow-[0_6px_14px_-6px_rgb(43_107_230_/_0.7)]"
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
      {/* 모바일: 탭이 더 있음을 알리는 오른쪽 페이드 */}
      <div aria-hidden className="pointer-events-none absolute inset-y-1 right-1 w-10 rounded-r-2xl bg-gradient-to-l from-white to-transparent md:hidden" />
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
