import type { Metadata } from "next";
import AboutView from "@/views/AboutView";

export const metadata: Metadata = {
  title: "About",
  description: "About Kim Minju — research identity and profile",
  alternates: { canonical: "/about/", languages: { en: "/about/", ko: "/ko/about/" } },
};

export default function Page() {
  return <AboutView locale="en" />;
}
