import type { Metadata } from "next";
import SkillsView from "@/views/SkillsView";
import HtmlLang from "@/components/HtmlLang";

export const metadata: Metadata = {
  title: "Research Skills",
  description: "Research skills",
  alternates: { canonical: "/ko/skills/", languages: { en: "/skills/", ko: "/ko/skills/" } },
};

export default function Page() {
  return <><HtmlLang lang="ko" /><SkillsView locale="ko" /></>;
}
