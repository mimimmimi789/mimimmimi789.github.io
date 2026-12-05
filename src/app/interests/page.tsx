import type { Metadata } from "next";
import InterestsView from "@/views/InterestsView";

export const metadata: Metadata = {
  title: "Future Research Interests",
  description: "Future research interests",
  alternates: { canonical: "/interests/", languages: { en: "/interests/", ko: "/ko/interests/" } },
};

export default function Page() {
  return <InterestsView locale="en" />;
}
