import type { MetadataRoute } from "next";
import { getAllProjects } from "@/lib/projects";
import { SITE_URL } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = SITE_URL + (process.env.NEXT_PUBLIC_BASE_PATH || "");
  const pages = ["/", "/about/", "/research/", "/skills/", "/interests/", "/cv/"];
  return [
    ...pages.map((p) => ({ url: base + p })),
    ...getAllProjects().map((p) => ({ url: `${base}/research/${p.slug}/` })),
  ];
}
