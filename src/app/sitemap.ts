import type { MetadataRoute } from "next";
import { getAllProjects } from "@/lib/projects";
import { SITE_URL } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = SITE_URL + (process.env.NEXT_PUBLIC_BASE_PATH || "");
  const pages = ["/", "/about/", "/research/", "/skills/", "/interests/", "/cv/"];
  const paths = [...pages, ...getAllProjects("en").map((p) => `/research/${p.slug}/`)];
  return paths.flatMap((p) => {
    const languages = { en: base + p, ko: `${base}/ko${p}` };
    return [
      { url: languages.en, alternates: { languages } },
      { url: languages.ko, alternates: { languages } },
    ];
  });
}
