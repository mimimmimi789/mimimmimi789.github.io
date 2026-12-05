import type { Metadata } from "next";
import InterestsView from "@/views/InterestsView";
import HtmlLang from "@/components/HtmlLang";

export const metadata: Metadata = {
  title: "Future Research Interests",
  description: "Future research interests",
  alternates: { canonical: "/ko/interests/", languages: { en: "/interests/", ko: "/ko/interests/" } },
};

export default function Page() {
  return <><HtmlLang lang="ko" /><InterestsView locale="ko" /></>;
}
