/**
 * 프로젝트 상세 페이지 탭 구성
 * Markdown의 "## 제목"을 아래 탭으로 묶습니다. 여기에 없는 제목은 마지막 콘텐츠 탭(Limitations & Future) 뒤 "More" 탭에 들어갑니다.
 * Research Materials 탭은 frontmatter의 images / materials 로 자동 생성됩니다.
 */
export const PROJECT_TABS = [
  { key: "overview", label: "Overview", sections: ["Research Background", "Research Questions", "Research Objectives"] },
  { key: "data-methods", label: "Data & Methods", sections: ["Study Area & Dataset", "Methodology"] },
  { key: "findings", label: "Findings", sections: ["Research Findings"] },
  { key: "conclusion", label: "Conclusion", sections: ["Conclusion"] },
  { key: "contributions", label: "My Contributions", sections: ["My Contributions"] },
  { key: "outlook", label: "Limitations & Future", sections: ["Limitations", "Future Directions"] },
] as const;
