import type { Metadata } from "next";
import HomeView from "@/views/HomeView";

export const metadata: Metadata = {
  alternates: { canonical: "/", languages: { en: "/", ko: "/ko/" } },
};

export default function Page() {
  return <HomeView locale="en" />;
}
