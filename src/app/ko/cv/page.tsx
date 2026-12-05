import type { Metadata } from "next";
import CVView from "@/views/CVView";
import HtmlLang from "@/components/HtmlLang";

export const metadata: Metadata = {
  title: "Academic CV",
  description: "Academic CV of Kim Minju",
  alternates: { canonical: "/ko/cv/", languages: { en: "/cv/", ko: "/ko/cv/" } },
};

export default function Page() {
  return <><HtmlLang lang="ko" /><CVView locale="ko" /></>;
}
