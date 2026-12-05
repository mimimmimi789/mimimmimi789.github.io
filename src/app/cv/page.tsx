import type { Metadata } from "next";
import CVView from "@/views/CVView";

export const metadata: Metadata = {
  title: "Academic CV",
  description: "Academic CV of Kim Minju",
  alternates: { canonical: "/cv/", languages: { en: "/cv/", ko: "/ko/cv/" } },
};

export default function Page() {
  return <CVView locale="en" />;
}
