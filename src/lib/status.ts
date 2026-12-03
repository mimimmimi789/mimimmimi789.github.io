import type { ProjectStatus, SkillUsage } from "@/types/content";

export const STATUS_LABEL: Record<ProjectStatus, { ko: string; en: string }> = {
  "results-obtained": { ko: "주요 결과 도출", en: "Key results obtained" },
  "in-progress": { ko: "진행 중 · 결과 미확정", en: "In progress" },
  planning: { ko: "기획 · 모델 검토 단계", en: "Planning" },
  completed: { ko: "완료", en: "Completed" },
};

export const USAGE_LABEL: Record<SkillUsage, string> = {
  applied: "연구 적용",
  reviewed: "검토",
  unconfirmed: "",
};
