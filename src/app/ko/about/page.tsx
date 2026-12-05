import type { Metadata } from "next";
import AboutView from "@/views/AboutView";
import HtmlLang from "@/components/HtmlLang";

export const metadata: Metadata = {
  title: "About",
  description: "About Kim Minju — research identity and profile",
  alternates: { canonical: "/ko/about/", languages: { en: "/about/", ko: "/ko/about/" } },
};

export default function Page() {
  return <><HtmlLang lang="ko" /><AboutView locale="ko" /></>;
}
