import type { Metadata } from "next";
import SkillsView from "@/views/SkillsView";

export const metadata: Metadata = {
  title: "Research Skills",
  description: "Research skills",
  alternates: { canonical: "/skills/", languages: { en: "/skills/", ko: "/ko/skills/" } },
};

export default function Page() {
  return <SkillsView locale="en" />;
}
