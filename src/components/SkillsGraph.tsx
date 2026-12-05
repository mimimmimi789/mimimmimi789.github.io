"use client";

import { useMemo } from "react";
import skills from "@/content/profile/skills.json";
import type { Locale } from "@/lib/i18n";
import ForceGraph, { type GraphSpec } from "@/components/ForceGraph";

/** 역량 그래프: 가운데 → 역량 분야 → 개별 역량 → 근거 프로젝트 (skills.json의 evidence로 연결) */

type Item = { name: string; usage: string; evidence?: string[] };
type Cat = { category: string; items: Item[] };

const CAT_STYLE: Record<string, { color: string; ko: string }> = {
  "Programming & Tools": { color: "#5b8ef0", ko: "프로그래밍·도구" },
  "Environmental Data Analysis": { color: "#2bb7c4", ko: "환경 데이터 분석" },
  "Statistical & Machine Learning Methods": { color: "#9b7cf0", ko: "통계·머신러닝 기법" },
  "Environmental Research": { color: "#f09a4a", ko: "환경 연구" },
};
const PROJECT_COLOR = "#f472b6";
const PROJECTS: Record<string, { ko: string; en: string }> = {
  "han-river-water-quality-reconstruction": { ko: "한강 TP 시계열 복원", en: "Han River TP Reconstruction" },
  "naerincheon-ss-forecasting": { ko: "내린천 SS 예측", en: "Naerincheon SS Forecasting" },
  "yongin-heavy-rain-route-dashboard": { ko: "용인 호우 위험 경로", en: "Yongin Heavy-Rain Routes" },
  "tancheon-algal-bloom-potential": { ko: "탄천 녹조 발생 가능성", en: "Tancheon Algal Bloom" },
  "pna-livestock-wastewater-design": { ko: "PN/A 공정 설계", en: "PN/A Process Design" },
  "yeongheung-esp-design": { ko: "전기집진기 설계", en: "ESP Design" },
};

function buildSpec(): GraphSpec {
  const cats = (skills.categories as Cat[]).slice(0, 4);
  const nodes: GraphSpec["nodes"] = [{ id: "center", label: { ko: "연구 역량", en: "Research Skills" }, kind: "center", color: "#e2e8f0", r: 16, font: 15 }];
  const links: GraphSpec["links"] = [];
  const used = new Set<string>();
  cats.forEach((c) => {
    const st = CAT_STYLE[c.category] ?? { color: "#94a3b8", ko: c.category };
    const hub = `cat:${c.category}`;
    nodes.push({ id: hub, label: { ko: st.ko, en: c.category }, kind: "hub", color: st.color, r: 10, font: 13 });
    links.push({ s: "center", t: hub, len: 190, k: 0.08 });
    c.items.forEach((it) => {
      const id = `skill:${it.name}`;
      nodes.push({ id, label: { ko: it.name, en: it.name }, kind: "leaf", color: st.color, r: 5.5, font: 11.5, dashed: it.usage !== "applied" });
      links.push({ s: hub, t: id, len: 70, k: 0.06 });
      (it.evidence ?? []).forEach((p) => {
        if (!PROJECTS[p]) return;
        used.add(p);
        links.push({ s: id, t: `project:${p}`, len: 170, k: 0.004 });
      });
    });
  });
  Object.entries(PROJECTS).forEach(([slug, label]) => {
    if (used.has(slug)) nodes.push({ id: `project:${slug}`, label, kind: "leaf", color: PROJECT_COLOR, r: 8, font: 12.5, bold: true });
  });
  return { nodes, links };
}

export default function SkillsGraph({ locale }: { locale: Locale }) {
  const ko = locale === "ko";
  const spec = useMemo(buildSpec, []);
  const cats = (skills.categories as Cat[]).slice(0, 4);
  const legend = [
    ...cats.map((c) => ({ color: CAT_STYLE[c.category]?.color ?? "#94a3b8", label: ko ? CAT_STYLE[c.category]?.ko ?? c.category : c.category })),
    { color: PROJECT_COLOR, label: ko ? "적용한 프로젝트" : "Projects where applied" },
  ];

  return (
    <div>
      <ForceGraph
        locale={locale}
        spec={spec}
        legend={legend}
        ariaLabel={ko ? "연구 역량과 적용 프로젝트 그래프" : "Graph of research skills and the projects where they were applied"}
        hint={ko ? "역량이나 프로젝트를 누르면 연결된 것만 강조돼요. 노드를 끌거나 확대해서 볼 수 있어요." : "Select a skill or project to highlight its connections. Drag nodes or zoom to explore."}
      />
    </div>
  );
}
