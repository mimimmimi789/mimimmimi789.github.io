"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { Locale } from "@/lib/i18n";

/**
 * 옵시디언 그래프 뷰 스타일의 힘 기반 그래프 (외부 라이브러리 없음)
 * - ring이 있는 노드는 가운데로부터 그 거리로 끌려옵니다 (연관도 표현)
 * - 노드 드래그, 배경 드래그로 이동, 휠/버튼으로 확대·축소, 노드를 누르면 이웃만 강조
 * - 노드+라벨 영역끼리 밀어내 글자가 겹치지 않게 합니다
 */

export type GraphNodeSpec = {
  id: string;
  label: { ko: string; en: string };
  kind: "center" | "hub" | "leaf";
  color: string;
  r: number;
  font: number;
  bold?: boolean;
  ring?: number; // 가운데로부터 목표 거리 (있으면 방사형 힘 적용)
  dashed?: boolean;
};
export type GraphSpec = { nodes: GraphNodeSpec[]; links: { s: string; t: string; len: number; k: number }[]; rings?: number[] };
export type LegendItem = { color: string; label: string; dashed?: boolean };

type N = GraphNodeSpec & { w?: number; h?: number; x: number; y: number; vx: number; vy: number; fx?: number | null; fy?: number | null };
type L = { s: number; t: number; len: number; k: number };

function build(spec: GraphSpec) {
  const idx = new Map(spec.nodes.map((n, i) => [n.id, i]));
  const nodes: N[] = spec.nodes.map((n) => ({ ...n, x: 0, y: 0, vx: 0, vy: 0 }));
  const links: L[] = spec.links.map((l) => ({ s: idx.get(l.s)!, t: idx.get(l.t)!, len: l.len, k: l.k }));
  // 결정적 초기 배치: 허브는 원형으로, 잎 노드는 자기 허브 방향으로, 나머지는 이웃들의 평균 위치에
  const hubs = nodes.map((n, i) => (n.kind === "hub" ? i : -1)).filter((i) => i >= 0);
  const angle = new Map<number, number>();
  hubs.forEach((h, j) => angle.set(h, (j / hubs.length) * Math.PI * 2 - Math.PI / 2));
  hubs.forEach((h) => { const a = angle.get(h)!; nodes[h].x = Math.cos(a) * 110; nodes[h].y = Math.sin(a) * 110; });
  const placed = new Set<number>([0, ...hubs]);
  let jitter = 1;
  for (const l of links) {
    const [h, c] = angle.has(l.s) ? [l.s, l.t] : angle.has(l.t) ? [l.t, l.s] : [-1, -1];
    if (h < 0 || placed.has(c) || nodes[c].kind !== "leaf") continue;
    const a = angle.get(h)! + ((jitter++ * 0.61803) % 1 - 0.5) * 1.1;
    const r = nodes[c].ring ?? 200;
    nodes[c].x = Math.cos(a) * r; nodes[c].y = Math.sin(a) * r;
    placed.add(c);
  }
  nodes.forEach((n, i) => {
    if (placed.has(i)) return;
    const nb = links.filter((l) => l.s === i || l.t === i).map((l) => nodes[l.s === i ? l.t : l.s]);
    n.x = nb.reduce((t, m) => t + m.x, 0) / (nb.length || 1) + ((i * 37) % 20) - 10;
    n.y = nb.reduce((t, m) => t + m.y, 0) / (nb.length || 1) + ((i * 53) % 20) - 10;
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
  // 글자 겹침 방지: 노드+라벨 영역(사각형)끼리 밀어냄
  for (let i = 0; i < nodes.length; i++) {
    const a = nodes[i];
    if (!a.w) continue;
    for (let j = i + 1; j < nodes.length; j++) {
      const b = nodes[j];
      if (!b.w) continue;
      const ax = Math.max(a.r, a.w / 2) + 6, bx = Math.max(b.r, b.w / 2) + 6;
      const acy = a.y + (a.h! - a.r) / 2, bcy = b.y + (b.h! - b.r) / 2;
      const ox = ax + bx - Math.abs(b.x - a.x);
      const oy = (a.r + a.h!) / 2 + (b.r + b.h!) / 2 + 4 - Math.abs(bcy - acy);
      if (ox <= 0 || oy <= 0) continue;
      const fixedA = a.fx != null || a.kind === "center", fixedB = b.fx != null || b.kind === "center";
      const sa = fixedA ? 0 : fixedB ? 1 : 0.5, sb = fixedB ? 0 : fixedA ? 1 : 0.5;
      if (ox < oy) { const d = (b.x >= a.x ? 1 : -1) * ox * 0.5; a.x -= d * sa; b.x += d * sb; }
      else { const d = (bcy >= acy ? 1 : -1) * oy * 0.5; a.y -= d * sa; b.y += d * sb; }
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
    if (n.ring) {
      const d = Math.sqrt(n.x * n.x + n.y * n.y) || 1;
      const f = ((n.ring - d) / d) * 0.12 * alpha;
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

function textWidth(t: string, size: number) {
  let w = 0;
  for (const ch of t) w += /[가-힣]/.test(ch) ? 1.02 : ch === " " ? 0.3 : /[A-Z&]/.test(ch) ? 0.66 : 0.54;
  return w * size;
}

export default function ForceGraph({ locale, spec, legend, ariaLabel, hint }: { locale: Locale; spec: GraphSpec; legend: LegendItem[]; ariaLabel: string; hint: string }) {
  const ko = locale === "ko";
  const sim = useMemo(() => build(spec), [spec]);
  const [, setFrame] = useState(0);
  const [hover, setHover] = useState<number | null>(null);
  const [sel, setSel] = useState<number | null>(null);
  const [view, setView] = useState({ x: 0, y: 0, k: 1 });
  const [narrow, setNarrow] = useState(false);
  const W = narrow ? 600 : 960;
  const H = narrow ? 640 : 640;
  const fs = narrow ? 1.6 : 1;
  // 라벨 크기를 노드에 기록해 겹침 방지에 사용
  const sizedFor = useRef("");
  const key = `${locale}-${narrow}`;
  if (sizedFor.current !== key) {
    sizedFor.current = key;
    for (const n of sim.nodes) {
      const visible = n.kind !== "leaf" || !narrow;
      const f = n.font * fs;
      n.w = visible ? textWidth(ko ? n.label.ko : n.label.en, f) : n.r * 2;
      n.h = visible ? n.r + f + 4 : n.r;
    }
  }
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
  useEffect(() => { alpha.current = Math.max(alpha.current, 0.5); run(); }, [key, run]);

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

  const color = (n: N) => n.color;
  const fontSize = (n: N) => fs * n.font;

  return (
    <div ref={box}>
      <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
        <p className="text-xs text-slate-500">
          {hint}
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
          aria-label={ariaLabel}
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
            {(spec.rings ?? []).map((r) => <circle key={r} r={r} fill="none" stroke="#ffffff" strokeOpacity="0.04" strokeDasharray="3 6" />)}
            {sim.links.map((l, i) => {
              const a = sim.nodes[l.s], b = sim.nodes[l.t];
              const lit = focus !== null && (l.s === focus || l.t === focus);
              return <line key={i} x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke={lit ? color(sim.nodes[l.t]) : "#94a3b8"} strokeOpacity={focus === null ? 0.25 : lit ? 0.9 : 0.06} strokeWidth={lit ? 1.6 : 1} />;
            })}
            {sim.nodes.map((n, i) => {
              const lit = isLit(i);
              const label = ko ? n.label.ko : n.label.en;
              const showLabel = n.kind !== "leaf" || (focus === null ? !narrow || view.k > 1.1 : lit);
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
                  <circle r={n.r} fill={color(n)} stroke={n.dashed ? "#fff" : "none"} strokeWidth={n.dashed ? 1.5 : 0} strokeDasharray={n.dashed ? "2 2" : undefined} />
                  {showLabel && (
                    <text y={n.r + fontSize(n) + 2} textAnchor="middle" fontSize={fontSize(n) / Math.max(view.k, 1)} fontWeight={n.kind !== "leaf" || n.bold ? 600 : 400} fill={n.kind === "leaf" ? "#cbd5e1" : "#f1f5f9"} style={{ paintOrder: "stroke", stroke: "#14171f", strokeWidth: 3 }}>
                      {label}
                    </text>
                  )}
                </g>
              );
            })}
          </g>
        </svg>
        <ul className="flex flex-wrap justify-center gap-x-4 gap-y-1.5 border-t border-white/5 px-3 py-3 text-xs text-slate-300">
          {legend.map((it) => (
            <li key={it.label} className="flex items-center gap-1.5">
              <span className={`inline-block h-2.5 w-2.5 rounded-full ${it.dashed ? "border border-dashed border-white" : ""}`} style={{ background: it.dashed ? "transparent" : it.color }} />
              {it.label}
            </li>
          ))}
        </ul>
      </div>

    </div>
  );
}
