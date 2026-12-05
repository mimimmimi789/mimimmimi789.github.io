"use client";

import { useMemo } from "react";
import data from "@/content/profile/coursework.json";
import type { Locale } from "@/lib/i18n";
import ForceGraph, { type GraphSpec } from "@/components/ForceGraph";

/** 전공 수업 그래프: 가운데 연구 분야 → 분야 허브 → 수업. 연관도(tier)가 높을수록 가운데로 */

type Theme = keyof typeof data.themes;
const THEMES = Object.keys(data.themes) as Theme[];
const COLORS: Record<Theme, string> = { wq: "#5b8ef0", hydro: "#2bb7c4", chem: "#9b7cf0", air: "#f09a4a", eng: "#94a3b8" };
const TIER_R = [0, 150, 235, 305, 365];
const THEME_LEN: Record<Theme, number> = { wq: 95, hydro: 105, chem: 175, air: 235, eng: 285 };
type Course = (typeof data.courses)[number];

function buildSpec(): GraphSpec {
  const nodes: GraphSpec["nodes"] = [{ id: "center", label: data.center, kind: "center", color: "#e2e8f0", r: 16, font: 15 }];
  const links: GraphSpec["links"] = [];
  THEMES.forEach((th) => {
    nodes.push({ id: th, label: data.themes[th], kind: "hub", color: COLORS[th], r: 9, font: 13 });
    links.push({ s: "center", t: th, len: THEME_LEN[th], k: 0.08 });
  });
  (data.courses as Course[]).forEach((c) => {
    nodes.push({ id: c.ko, label: { ko: c.ko, en: c.en }, kind: "leaf", color: COLORS[c.theme as Theme], r: [0, 8, 6, 5, 4.5][c.tier], font: c.tier === 1 ? 13 : 11.5, bold: c.tier === 1, ring: TIER_R[c.tier] });
    links.push({ s: c.theme, t: c.ko, len: 30 + c.tier * 22, k: 0.06 });
    if (c.tier === 1) links.push({ s: "center", t: c.ko, len: TIER_R[1], k: 0.03 });
  });
  return { nodes, links, rings: TIER_R.slice(1) };
}

export default function CourseworkMap({ locale }: { locale: Locale }) {
  const ko = locale === "ko";
  const spec = useMemo(buildSpec, []);
  const legend = [
    ...THEMES.map((k) => ({ color: COLORS[k], label: ko ? data.themes[k].ko : data.themes[k].en })),
  ];

  return (
    <div>
      <ForceGraph
        locale={locale}
        spec={spec}
        legend={legend}
        ariaLabel={ko ? "전공 수업 연관 그래프" : "Graph of major courses by relevance"}
        hint={ko ? "노드를 끌어 보거나 배경을 끌어 이동하고, 휠이나 버튼으로 확대해 보세요. 수업을 누르면 연결만 강조돼요." : "Drag nodes or the background, zoom with the wheel or buttons. Select a course to highlight its connections."}
      />

    </div>
  );
}
