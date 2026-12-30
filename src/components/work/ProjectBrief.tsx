import type { Project } from "@/content/projects";
import { ArrowLink } from "@/components/ui/ArrowLink";

export function ProjectExample({ project }: { project: Project }) {
  return (
    <figure className="border-y border-line-strong py-4">
      <figcaption className="eyebrow leading-relaxed">
        <span className="text-ember">Sample</span> · {project.example}
      </figcaption>
      <dl className="mt-3 text-sm">
        {project.stats.map(({ label, value }) => (
          <div
            key={label}
            className="flex items-baseline justify-between gap-4 py-1.5 text-muted last:mt-2 last:border-t last:border-line last:pt-3 last:pb-0 last:font-medium last:text-ink"
          >
            <dt>{label}</dt>
            <dd className="text-right font-mono text-[0.8125rem] tabular-nums">{value}</dd>
          </div>
        ))}
      </dl>
    </figure>
  );
}

export function ProjectBrief({ project }: { project: Project }) {
  const [primary] = project.links;
  return (
    <article
      id={project.slug}
      className="shell grid scroll-mt-20 items-center gap-y-8 py-12 md:grid-cols-12 md:gap-x-8 lg:gap-x-12 lg:py-16"
    >
      <div className="md:col-span-7">
        <p className="eyebrow leading-relaxed">
          <span className="mr-4 text-ember">{project.index}</span>{project.kicker}
        </p>
        <h3 className="display mt-4 text-[clamp(2rem,1.4rem+2vw,3rem)]">{project.name}</h3>
        <p className="prose-lede mt-4 max-w-xl">{project.summary}</p>
        <div className="mt-5 flex flex-wrap items-center gap-x-7 gap-y-1">
          <ArrowLink className="min-h-11" href={`/work/${project.slug}/`}>
            Read the case study<span className="sr-only"> for {project.name}</span>
          </ArrowLink>
          {primary && (
            <ArrowLink className="min-h-11" href={primary.href} external>
              {primary.label}
            </ArrowLink>
          )}
        </div>
      </div>
      <div className="md:col-span-5 lg:col-span-4 lg:col-start-9">
        <ProjectExample project={project} />
      </div>
    </article>
  );
}
