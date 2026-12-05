import type { Locale } from "@/types/content";

export type { Locale };

/** 기본 언어: 영어 (루트 주소). 한국어는 /ko/ 아래에 있습니다. */
export const DEFAULT_LOCALE: Locale = "en";
export const LOCALES: Locale[] = ["en", "ko"];

/** 언어에 맞는 내부 링크 ("/research/" → "/ko/research/") */
export function lp(locale: Locale, path: string) {
  return locale === DEFAULT_LOCALE ? path : `/${locale}${path === "/" ? "/" : path}`;
}

/** 현재 경로에서 언어와 언어를 뺀 경로를 구함 (클라이언트 컴포넌트용) */
export function splitPath(pathname: string): { locale: Locale; rest: string } {
  const m = pathname.match(/^\/ko(\/.*)?$/);
  if (m) return { locale: "ko", rest: m[1] || "/" };
  return { locale: "en", rest: pathname || "/" };
}

export const UI = {
  en: {
    nav: { home: "Home", about: "About", research: "Research", skills: "Skills", interests: "Interests", cv: "CV" },
    contact: "Contact",
    mainMenu: "Main menu",
    footerMenu: "Footer menu",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    backToTop: "Back to top",
    skip: "Skip to content",
    langLabel: "Language",
    photoAlt: (n: string) => `Photo of ${n}`,
    home: {
      interestsLead: "I study data-driven modeling that estimates and predicts water quality from limited and heterogeneous observations.",
      featuredLead: "Each project is organized by research question, data, methods, findings and my contribution.",
      viewAll: (n: number) => `View all ${n} projects →`,
      reach: "Feel free to reach me at",
      visualEyebrow: "Research at a Glance",
      visualLead: "How my projects connect: heterogeneous observations are linked, reconstructed and turned into information people can act on.",
    },
    research: {
      title: "Research Projects",
      lead: "Projects centered on integrating and reconstructing water quality observations and machine-learning-based water quality prediction, also covering algal bloom analysis from hydrological and water quality factors, rainfall-runoff analysis, wastewater treatment and air pollution control design, and vision-based water level measurement.",
      details: "View details →",
      noMaterials: "No research materials are publicly available yet.",
      otherProjects: "Other projects",
      tablist: "Project details",
      project: "Project",
    },
    skills: { title: "Research Skills", lead: "Skills I have actually applied in research projects, grouped by area." },
    cv: { seeSkills: ["Applied vs. reviewed: see the ", " page"] },
    chart: { table: "Show as table", legend: "Legend", item: "Item", value: "Value", unit: "Unit" },
    notFound: "Page not found.",
  },
  ko: {
    nav: { home: "홈", about: "소개", research: "연구", skills: "역량", interests: "관심 연구", cv: "CV" },
    contact: "연락하기",
    mainMenu: "주요 메뉴",
    footerMenu: "하단 메뉴",
    openMenu: "메뉴 열기",
    closeMenu: "메뉴 닫기",
    backToTop: "맨 위로",
    skip: "본문으로 건너뛰기",
    langLabel: "언어",
    photoAlt: (n: string) => `${n} 프로필 사진`,
    home: {
      interestsLead: "관측이 부족하고 측정 방식도 서로 다른 자료로 수질을 추정·예측하는 데이터 기반 모델링을 연구합니다.",
      featuredLead: "연구 질문, 자료, 방법, 결과, 본인 기여를 프로젝트별로 정리했습니다.",
      viewAll: (n: number) => `전체 프로젝트 ${n}개 보기 →`,
      reach: "연락은 이메일로 부탁드립니다:",
      visualEyebrow: "Research at a Glance",
      visualLead: "측정 방식이 서로 다른 관측자료를 연결하고, 비어 있는 수질 정보를 재구성해, 사람이 활용할 수 있는 정보로 만드는 흐름으로 연구들이 이어집니다.",
    },
    research: {
      title: "Research Projects",
      lead: "수질 관측자료의 통합·재구성과 머신러닝 기반 수질 예측을 중심으로, 수문·수질 인자 기반 녹조 분석, 강우유출 분석, 하폐수 처리 공정과 대기오염 방지시설 설계, 영상 기반 수위 측정까지 다룬 프로젝트입니다.",
      details: "상세 보기 →",
      noMaterials: "현재 공개된 연구자료가 없습니다.",
      otherProjects: "다른 프로젝트",
      tablist: "프로젝트 상세",
      project: "Project",
    },
    skills: { title: "Research Skills", lead: "연구 프로젝트에 실제로 적용한 역량을 분야별로 정리했습니다." },
    cv: { seeSkills: ["적용/검토 구분은 ", " 페이지 참고"] },
    chart: { table: "표로 보기", legend: "범례", item: "항목", value: "값", unit: "단위" },
    notFound: "페이지를 찾을 수 없습니다.",
  },
} as const;

export const t = (locale: Locale) => UI[locale];
