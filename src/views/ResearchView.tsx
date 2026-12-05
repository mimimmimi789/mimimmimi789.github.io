import { getAllProjects } from "@/lib/projects";
import { t, type Locale } from "@/lib/i18n";
import SectionTitle from "@/components/SectionTitle";
import ProjectCard from "@/components/ProjectCard";

export default function ResearchView({ locale }: { locale: Locale }) {
  const L = t(locale).research;
  const projects = getAllProjects(locale);
  return (
    <div className="space-y-10">
      <header className="space-y-3">
        <SectionTitle as="h1">{L.title}</SectionTitle>
        <p className="max-w-2xl text-slate-600">{L.lead}</p>
      </header>
      <div className="grid gap-6">
        {projects.map((p, i) => (
          <ProjectCard key={p.slug} project={p} index={i} locale={locale} />
        ))}
      </div>
    </div>
  );
}
