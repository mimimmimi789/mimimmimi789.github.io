import type { Metadata } from "next";
import HomeView from "@/views/HomeView";
import HtmlLang from "@/components/HtmlLang";

export const metadata: Metadata = {
  alternates: { canonical: "/ko/", languages: { en: "/", ko: "/ko/" } },
};

export default function Page() {
  return <><HtmlLang lang="ko" /><HomeView locale="ko" /></>;
}
