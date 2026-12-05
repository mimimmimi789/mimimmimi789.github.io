import type { Metadata } from "next";
import ResearchView from "@/views/ResearchView";
import HtmlLang from "@/components/HtmlLang";

export const metadata: Metadata = {
  title: "Research",
  description: "Research projects",
  alternates: { canonical: "/ko/research/", languages: { en: "/research/", ko: "/ko/research/" } },
};

export default function Page() {
  return <><HtmlLang lang="ko" /><ResearchView locale="ko" /></>;
}
