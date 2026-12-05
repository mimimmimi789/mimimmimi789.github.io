"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import data from "@/content/profile/coursework.json";
import type { Locale } from "@/lib/i18n";

/**
 * 전공 수업 그래프 (옵시디언 그래프 뷰 스타일)
 * - 가운데: 연구 분야, 그 주위: 분야(테마) 허브, 바깥: 수업
 * - 연관도(tier)가 높을수록 가운데로 끌려옵니다 (방사형 힘)
 * - 노드 드래그, 배경 드래그로 이동, 휠/버튼으로 확대·축소, 노드를 누르면 이웃만 강조
 */

type Theme = keyof typeof data.themes;
const THEMES = Object.keys(data.themes) as Theme[];
const COLORS: Record<Theme, string> = { wq: "#5b8ef0", hydro: "#2bb7c4", chem: "#9b7cf0", air: "#f09a4a", eng: "#94a3b8" };
const TIER_R = [0, 150, 235, 305, 365];
const THEME_LEN: Record<Theme, number> = { wq: 95, hydro: 105, chem: 175, air: 235, eng: 285 };

type N = { id: string; label: { ko: string; en: string }; kind: "center" | "theme" | "course"; theme?: Theme; tier?: number; inProgress?: boolean; x: number; y: number; vx: number; vy: number; fx?: number | null; fy?: number | null; r: number };
type L = { s: number; t: number; len: number; k: number };

function build() {
  const nodes: N[] = [];
  const links: L[] = [];
  const rnd = (i: number) => Math.sin(i * 12.9898) * 43758.5453 % 1; // 결정적 초기 배치
  nodes.push({ id: "center", label: data.center, kind: "center", x: 0, y: 0, vx: 0, vy: 0, r: 16 });
  THEMES.forEach((th, i) => {
    const a = (i / THEMES.length) * Math.PI * 2 - Math.PI / 2;
    nodes.push({ id: th, label: data.themes[th], kind: "theme", theme: th, x: Math.cos(a) * 90, y: Math.sin(a) * 90, vx: 0, vy: 0, r: 9 });
    links.push({ s: 0, t: nodes.length - 1, len: THEME_LEN[th], k: 0.08 });
  });
  data.courses.forEach((c, i) => {
    const ti = 1 + THEMES.indexOf(c.theme as Theme);
    const a = (ti / THEMES.length) * Math.PI * 2 - Math.PI / 2 + rnd(i + 1) * 0.8;
    const r = TIER_R[c.tier];
    nodes.push({ id: c.ko, label: { ko: c.ko, en: c.en }, kind: "course", theme: c.theme as Theme, tier: c.tier, inProgress: (c as { inProgress?: boolean }).inProgress, x: Math.cos(a) * r, y: Math.sin(a) * r, vx: 0, vy: 0, r: [0, 8, 6, 5, 4.5][c.tier] });
    const idx = nodes.length - 1;
    links.push({ s: ti, t: idx, len: 30 + c.tier * 22, k: 0.06 });
    if (c.tier === 1) links.push({ s: 0, t: idx, len: TIER_R[1], k: 0.03 });
  });
  return { nodes, links };
}

function tick(nodes: N[], links: L[], alpha: number) {
  // 반발력
  for (let i = 0; i < nodes.length; i++) {
    for (let j = i + 1; j < nodes.length; j++) {
      const a = nodes[i], b = nodes[j];
      let dx = b.x - a.x, dy = b.y - a.y;
      let d2 = dx * dx + dy * dy;
      if (d2 < 1) { dx = 0.5; dy = 0.5; d2 = 1; }
      const d = Math.sqrt(d2);
      // 반발 + 겹침 방지
      const f = (-3600 * alpha) / d2 - (d < 62 ? (62 - d) * 0.3 : 0);
      const fx = (dx / d) * f, fy = (dy / d) * f;
      a.vx += fx; a.vy += fy; b.vx -= fx; b.vy -= fy;
    }
  }
  // 스프링
  for (const l of links) {
    const a = nodes[l.s], b = nodes[l.t];
    const dx = b.x - a.x, dy = b.y - a.y;
    const d = Math.sqrt(dx * dx + dy * dy) || 1;
    const f = ((d - l.len) / d) * l.k * alpha * 10;
    a.vx += dx * f * 0.5; a.vy += dy * f * 0.5; b.vx -= dx * f * 0.5; b.vy -= dy * f * 0.5;
  }
  // 연관도에 따른 방사형 힘 + 중심
  for (const n of nodes) {
    if (n.kind === "course" && n.tier) {
      const d = Math.sqrt(n.x * n.x + n.y * n.y) || 1;
      const f = ((TIER_R[n.tier] - d) / d) * 0.12 * alpha;
      n.vx += n.x * f; n.vy += n.y * f;
    }
    if (n.kind === "center") { n.vx += -n.x * 0.2; n.vy += -n.y * 0.2; }
  }
  for (const n of nodes) {
    if (n.fx != null) { n.x = n.fx; n.y = n.fy!; n.vx = n.vy = 0; continue; }
    n.vx *= 0.6; n.vy *= 0.6;
    n.x += n.vx; n.y += n.vy;
  }
}

export default function CourseworkMap({ locale }: { locale: Locale }) {
  const ko = locale === "ko";
  const sim = useMemo(build, []);
  const [, setFrame] = useState(0);
  const [hover, setHover] = useState<number | null>(null);
  const [sel, setSel] = useState<number | null>(null);
  const [view, setView] = useState({ x: 0, y: 0, k: 1 });
  const [narrow, setNarrow] = useState(false);
  const W = narrow ? 600 : 960;
  const H = narrow ? 640 : 640;
  const fs = narrow ? 1.6 : 1;
  const userMoved = useRef(false);
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const ro = new ResizeObserver(() => setNarrow(el.clientWidth < 640));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  // 사용자가 직접 움직이기 전까지는 그래프 전체가 화면에 맞도록 자동 맞춤
  const fit = useCallback(() => {
    if (userMoved.current) return;
    let x0 = Infinity, x1 = -Infinity, y0 = Infinity, y1 = -Infinity;
    for (const n of sim.nodes) { x0 = Math.min(x0, n.x); x1 = Math.max(x1, n.x); y0 = Math.min(y0, n.y); y1 = Math.max(y1, n.y); }
    const k = Math.min(W / (x1 - x0 + (narrow ? 150 : 220) * fs), H / (y1 - y0 + 90 * fs), 1.4);
    setView({ k, x: (-(x0 + x1) / 2) * k, y: (-(y0 + y1) / 2 + 8 * fs) * k });
  }, [sim, W, H, fs, narrow]);
  const fitRef = useRef(fit);
  fitRef.current = fit;
  const alpha = useRef(1);
  const raf = useRef<number | null>(null);
  const svg = useRef<SVGSVGElement>(null);
  const drag = useRef<{ type: "node"; i: number; moved: boolean } | { type: "pan"; sx: number; sy: number; vx: number; vy: number } | null>(null);

  const run = useCallback(() => {
    if (raf.current != null) return;
    const step = () => {
      tick(sim.nodes, sim.links, alpha.current);
      alpha.current *= 0.985;
      fitRef.current();
      setFrame((f) => f + 1);
      if (alpha.current > 0.02 || drag.current?.type === "node") raf.current = requestAnimationFrame(step);
      else raf.current = null;
    };
    raf.current = requestAnimationFrame(step);
  }, [sim]);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      for (let i = 0; i < 300; i++) { tick(sim.nodes, sim.links, alpha.current); alpha.current *= 0.985; }
      fitRef.current();
      setFrame((f) => f + 1);
    } else run();
    return () => { if (raf.current != null) cancelAnimationFrame(raf.current); raf.current = null; };
  }, [run, sim]);
  useEffect(() => { fit(); }, [fit]);

  const toWorld = (e: { clientX: number; clientY: number }) => {
    const b = svg.current!.getBoundingClientRect();
    const sx = ((e.clientX - b.left) / b.width) * W - W / 2;
    const sy = ((e.clientY - b.top) / b.height) * H - H / 2;
    return [(sx - view.x) / view.k, (sy - view.y) / view.k];
  };

  const neighbors = useMemo(() => {
    const m = new Map<number, Set<number>>();
    sim.links.forEach((l) => {
      if (!m.has(l.s)) m.set(l.s, new Set());
      if (!m.has(l.t)) m.set(l.t, new Set());
      m.get(l.s)!.add(l.t); m.get(l.t)!.add(l.s);
    });
    return m;
  }, [sim]);

  const focus = hover ?? sel;
  const isLit = (i: number) => focus === null || i === focus || neighbors.get(focus)?.has(i);
  const zoom = (f: number) => { userMoved.current = true; setView((v) => ({ ...v, k: Math.min(3, Math.max(0.3, v.k * f)) })); };

  const color = (n: N) => (n.kind === "center" ? "#e2e8f0" : COLORS[n.theme!]);
  const fontSize = (n: N) => fs * (n.kind === "center" ? 15 : n.kind === "theme" ? 13 : n.tier === 1 ? 13 : 11.5);

  return (
    <div ref={box}>
      <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
        <p className="text-xs text-slate-500">
          {ko ? "노드를 끌어 보거나 배경을 끌어 이동하고, 휠이나 버튼으로 확대해 보세요. 수업을 누르면 연결만 강조돼요." : "Drag nodes or the background, zoom with the wheel or buttons. Select a course to highlight its connections."}
        </p>
        <div className="flex gap-1.5 text-sm">
          <button type="button" aria-label={ko ? "확대" : "Zoom in"} onClick={() => zoom(1.2)} className="h-9 w-9 rounded-lg border border-slate-200 bg-white text-slate-600 hover:text-brand-700">+</button>
          <button type="button" aria-label={ko ? "축소" : "Zoom out"} onClick={() => zoom(1 / 1.2)} className="h-9 w-9 rounded-lg border border-slate-200 bg-white text-slate-600 hover:text-brand-700">−</button>
          <button type="button" onClick={() => { userMoved.current = false; setSel(null); alpha.current = 0.6; sim.nodes.forEach((n) => { n.fx = n.fy = null; }); run(); }} className="rounded-lg border border-slate-200 bg-white px-3 text-xs text-slate-600 hover:text-brand-700">
            {ko ? "처음으로" : "Reset"}
          </button>
        </div>
      </div>

      <div className="overflow-hidden rounded-2xl border border-slate-800 bg-[#14171f] shadow-[0_20px_50px_-25px_rgb(15_23_42_/_0.8)]">
        <svg
          ref={svg}
          viewBox={`${-W / 2} ${-H / 2} ${W} ${H}`}
          className={`block w-full touch-none select-none ${narrow ? "aspect-[600/640]" : "aspect-[960/640]"}`}
          role="img"
          aria-label={ko ? "전공 수업 연관 그래프" : "Graph of major courses by relevance"}
          onWheel={(e) => { zoom(e.deltaY < 0 ? 1.1 : 1 / 1.1); }}
          onPointerDown={(e) => {
            const target = (e.target as Element).closest("[data-i]");
            (e.currentTarget as Element).setPointerCapture(e.pointerId);
            if (target) {
              const i = Number(target.getAttribute("data-i"));
              drag.current = { type: "node", i, moved: false };
              const [x, y] = toWorld(e);
              sim.nodes[i].fx = x; sim.nodes[i].fy = y;
              alpha.current = Math.max(alpha.current, 0.3); run();
            } else {
              userMoved.current = true;
              drag.current = { type: "pan", sx: e.clientX, sy: e.clientY, vx: view.x, vy: view.y };
            }
          }}
          onPointerMove={(e) => {
            const d = drag.current;
            if (!d) return;
            if (d.type === "node") {
              const [x, y] = toWorld(e);
              sim.nodes[d.i].fx = x; sim.nodes[d.i].fy = y; d.moved = true; userMoved.current = true;
              alpha.current = Math.max(alpha.current, 0.3); run();
            } else {
              const b = svg.current!.getBoundingClientRect();
              setView((v) => ({ ...v, x: d.vx + ((e.clientX - d.sx) / b.width) * W, y: d.vy + ((e.clientY - d.sy) / b.height) * H }));
            }
          }}
          onPointerUp={() => {
            const d = drag.current;
            if (d?.type === "node") {
              const n = sim.nodes[d.i];
              if (!d.moved) setSel((s) => (s === d.i ? null : d.i));
              n.fx = n.fy = null; alpha.current = Math.max(alpha.current, 0.2); run();
            }
            drag.current = null;
          }}
        >
          <g transform={`translate(${view.x} ${view.y}) scale(${view.k})`}>
            {/* 연관도 고리 (희미하게) */}
            {TIER_R.slice(1).map((r) => <circle key={r} r={r} fill="none" stroke="#ffffff" strokeOpacity="0.04" strokeDasharray="3 6" />)}
            {sim.links.map((l, i) => {
              const a = sim.nodes[l.s], b = sim.nodes[l.t];
              const lit = focus !== null && (l.s === focus || l.t === focus);
              return <line key={i} x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke={lit ? color(sim.nodes[l.t]) : "#94a3b8"} strokeOpacity={focus === null ? 0.25 : lit ? 0.9 : 0.06} strokeWidth={lit ? 1.6 : 1} />;
            })}
            {sim.nodes.map((n, i) => {
              const lit = isLit(i);
              const label = ko ? n.label.ko : n.label.en;
              const showLabel = n.kind !== "course" || (focus === null ? !narrow || view.k > 1.1 : lit);
              return (
                <g
                  key={n.id}
                  data-i={i}
                  transform={`translate(${n.x} ${n.y})`}
                  style={{ cursor: "pointer", outline: "none" }}
                  opacity={lit ? 1 : 0.18}
                  onPointerEnter={() => setHover(i)}
                  onPointerLeave={() => setHover(null)}
                  tabIndex={0}
                  role="button"
                  aria-label={label}
                  onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { setSel((s) => (s === i ? null : i)); e.preventDefault(); } }}
                  onFocus={() => setHover(i)}
                  onBlur={() => setHover(null)}
                >
                  {(focus === i || n.kind === "center") && <circle r={n.r + 6} fill={color(n)} opacity="0.18" />}
                  <circle r={n.r} fill={color(n)} stroke={n.inProgress ? "#fff" : "none"} strokeWidth={n.inProgress ? 1.5 : 0} strokeDasharray={n.inProgress ? "2 2" : undefined} />
                  {showLabel && (
                    <text y={n.r + fontSize(n) + 2} textAnchor="middle" fontSize={fontSize(n) / Math.max(view.k, 1)} fontWeight={n.kind !== "course" || n.tier === 1 ? 600 : 400} fill={n.kind === "course" ? "#cbd5e1" : "#f1f5f9"} style={{ paintOrder: "stroke", stroke: "#14171f", strokeWidth: 3 }}>
                      {label}
                    </text>
                  )}
                </g>
              );
            })}
          </g>
        </svg>
        <ul className="flex flex-wrap justify-center gap-x-4 gap-y-1.5 border-t border-white/5 px-3 py-3 text-xs text-slate-300">
          {THEMES.map((k) => (
            <li key={k} className="flex items-center gap-1.5">
              <span className="inline-block h-2.5 w-2.5 rounded-full" style={{ background: COLORS[k] }} />
              {ko ? data.themes[k].ko : data.themes[k].en}
            </li>
          ))}
          <li className="flex items-center gap-1.5 text-slate-400"><span className="inline-block h-2.5 w-2.5 rounded-full border border-dashed border-white" />{ko ? "수강 중" : "in progress"}</li>
        </ul>
      </div>

      {/* 연관도 순 목록 */}
      <ol className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {data.tiers.map((t, i) => (
          <li key={t.en} className="glass p-4">
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-brand-600">{String(i + 1).padStart(2, "0")} · {ko ? t.ko : t.en}</p>
            <ul className="mt-2 space-y-1 text-sm text-slate-700">
              {data.courses.filter((c) => c.tier === i + 1).map((c) => (
                <li key={c.ko} className="flex items-center gap-2">
                  <span aria-hidden className="inline-block h-2 w-2 shrink-0 rounded-full" style={{ background: COLORS[c.theme as Theme] }} />
                  {ko ? c.ko : c.en}{(c as { inProgress?: boolean }).inProgress && <span className="text-xs text-slate-400">({ko ? "수강 중" : "in progress"})</span>}
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
    </div>
  );
}
