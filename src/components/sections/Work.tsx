import { earlierProjects, recentProjects, type Project } from "@/content/projects";
import { ArrowLink } from "@/components/ui/ArrowLink";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { ProjectBrief } from "@/components/work/ProjectBrief";
import { ProjectEditorial } from "@/components/work/ProjectEditorial";
import { ProjectTrace } from "@/components/work/ProjectTrace";
import { ProjectGrid } from "@/components/work/ProjectGrid";

const layouts = {
  brief: ProjectBrief,
  editorial: ProjectEditorial,
  trace: ProjectTrace,
  grid: ProjectGrid,
} as const;

function renderProject(project: Project) {
  const Layout = layouts[project.layout];
  return <Layout key={project.slug} project={project} />;
}

export function Work() {
  return (
    <section id="work" aria-labelledby="work-heading" className="scroll-mt-20">
      <div className="shell pt-24 sm:pt-32">
        <SectionHeader
          index="01"
          headingId="work-heading"
          label="Selected work"
          title={<>Recent <span className="display-serif">applications.</span></>}
        />
      </div>

      <div className="mt-12 divide-y divide-line border-y border-line">
        {recentProjects.map(renderProject)}
      </div>

      <nav id="earlier-work" aria-label="Earlier case studies" className="shell scroll-mt-20 pt-16">
        <p className="eyebrow">Earlier case studies</p>
        <div className="mt-4 flex flex-wrap gap-x-7 gap-y-2">
          {earlierProjects.map((p) => (
            <ArrowLink key={p.slug} href={`/work/${p.slug}/`} className="min-h-11">{p.name}</ArrowLink>
          ))}
        </div>
      </nav>
      <div className="mt-4 divide-y divide-line">
        {earlierProjects.map(renderProject)}
      </div>
    </section>
  );
}
