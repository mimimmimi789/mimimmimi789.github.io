import type { Metadata } from "next";
import { getAllProjects } from "@/lib/projects";
import SectionTitle from "@/components/SectionTitle";
import ProjectCard from "@/components/ProjectCard";
import { STATUS_LABEL } from "@/lib/status";

export const metadata: Metadata = { title: "Research", description: "연구 프로젝트 목록" };

export default function ResearchPage() {
  const projects = getAllProjects();
  return (
    <div className="space-y-10">
      <header className="space-y-3">
        <SectionTitle as="h1">Research Projects</SectionTitle>
        <p className="max-w-2xl text-slate-600">
          수질 관측자료의 통합·재구성, 머신러닝 기반 수질 예측, 영상 기반 수위 측정, 강우유출 분석 기반 호우 피해 안내 관련 프로젝트입니다.
          각 프로젝트의 진행 상태를 함께 표기했습니다.
        </p>
        <ul className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-slate-500" aria-label="진행 상태 범례">
          {(["completed", "results-obtained", "in-progress", "planning"] as const).map((s) => (
            <li key={s}>
              <strong className="font-semibold text-slate-600">{STATUS_LABEL[s].ko}</strong> ({STATUS_LABEL[s].en})
            </li>
          ))}
        </ul>
      </header>
      <div className="grid gap-6">
        {projects.map((p, i) => (
          <ProjectCard key={p.slug} project={p} index={i} />
        ))}
      </div>
    </div>
  );
}
