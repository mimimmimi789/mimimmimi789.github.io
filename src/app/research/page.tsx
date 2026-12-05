import type { Metadata } from "next";
import ResearchView from "@/views/ResearchView";

export const metadata: Metadata = {
  title: "Research",
  description: "Research projects",
  alternates: { canonical: "/research/", languages: { en: "/research/", ko: "/ko/research/" } },
};

export default function Page() {
  return <ResearchView locale="en" />;
}
