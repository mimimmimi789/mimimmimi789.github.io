// 콘텐츠 데이터 타입 정의
// 언어: "en"(기본, 루트 주소)과 "ko"(/ko/). 프로젝트 본문은 content/projects/<locale>/ 에 있습니다.
export type Locale = "ko" | "en";

/**
 * 프로젝트 진행 상태
 * - results-obtained : 주요 분석 결과가 도출됨 (제공된 결과만 기재)
 * - in-progress      : 진행 중이며 최종 결과는 아직 확정되지 않음
 * - planning         : 기획·설계·모델 검토 단계 (학습/검증 완료로 표시하지 않음)
 * - completed        : 연구 완료 (논문/보고서 등 최종 산출물 확정 시 사용)
 */
export type ProjectStatus = "results-obtained" | "in-progress" | "planning" | "completed";

export interface ProjectImage {
  src: string; // 예: /images/projects/han-river/figure1.png
  alt: string;
  caption?: string;
}

export interface ProjectMaterial {
  label: string;
  href: string; // 예: /documents/han-river-poster.pdf 또는 외부 URL
  type?: "pdf" | "slides" | "code" | "link" | "dataset";
}

export interface ProjectStat {
  value: string;
  label: string;
}

/** 프로젝트 그래프 (frontmatter의 charts). 제공된 수치만 사용합니다. */
export interface ProjectChart {
  id: string;
  tab: "overview" | "data-methods" | "findings" | "conclusion" | "contributions" | "outlook";
  title: string;
  caption?: string;
  unit?: string;
  type: "bar" | "grouped-bar" | "heatmap";
  items?: { label: string; value: number; highlight?: boolean }[]; // bar
  series?: string[]; // grouped-bar 범례 (최대 2개)
  groups?: { label: string; values: number[] }[]; // grouped-bar
  columns?: string[]; // heatmap 열
  rows?: { label: string; values: number[] }[]; // heatmap 행
  max?: number; // 축 최댓값 (선택)
}

export interface ProjectMeta {
  slug: string;
  order: number;
  title: string;
  shortTitle: string;
  period?: string; // 확인되지 않으면 비워 둡니다
  status: ProjectStatus;
  statusNote?: string;
  role: string;
  keywords: string[];
  summary: string;
  stats?: ProjectStat[]; // 제공된 사실(관측소 수, 기간 등)만 기재
  images?: ProjectImage[];
  materials?: ProjectMaterial[];
  charts?: ProjectChart[];
  featured?: boolean;
}

export interface ProjectSection {
  id: string;
  title: string; // "## " 제목 텍스트
  html: string;
}

export interface Project extends ProjectMeta {
  sections: ProjectSection[]; // "## " 제목 단위로 나눈 본문
}

/** 기술 사용 수준: 실제 연구에 적용 / 검토만 함 / 아직 분류하지 않음(확인 필요) */
export type SkillUsage = "applied" | "reviewed" | "unconfirmed";

export interface SkillItem {
  name: string;
  usage: SkillUsage;
  evidence?: string[]; // 근거가 되는 프로젝트 slug
}

export interface SkillCategory {
  category: string;
  items: SkillItem[];
}
