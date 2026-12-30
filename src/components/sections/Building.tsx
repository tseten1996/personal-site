import { tools, exploring } from "@/content/building";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { ArrowLink } from "@/components/ui/ArrowLink";

export function Building() {
  return (
    <section id="building" aria-labelledby="building-heading" className="scroll-mt-20 py-24 sm:py-32">
      <div className="shell">
        <SectionHeader
          index="04"
          headingId="building-heading"
          label="Currently"
          title={<>More tools <span className="display-serif">I’m building.</span></>}
        />

        <div className="mt-14 grid gap-x-12 gap-y-14 lg:grid-cols-12">
          <ul className="border-t border-line lg:col-span-7">
            {tools.map((tool) => (
              <li className="border-b border-line py-6" key={tool.name}>
                <div className="flex flex-wrap items-baseline justify-between gap-3">
                  <h3 className="text-xl tracking-tight">{tool.name}</h3>
                  {tool.href ? (
                    <ArrowLink href={tool.href} external>Open {tool.name}</ArrowLink>
                  ) : (
                    <span className="eyebrow">Private</span>
                  )}
                </div>
                <p className="prose-body mt-2">{tool.description}</p>
              </li>
            ))}
          </ul>
          <div className="lg:col-span-4 lg:col-start-9">
            <h3 className="eyebrow">Questions I’m exploring</h3>
            <ol className="mt-5 space-y-5">
              {exploring.map((item, i) => (
                <li key={item} className="flex gap-4">
                  <span aria-hidden="true" className="mt-1.5 font-mono text-[0.6875rem] text-ember">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <p className="prose-body text-[0.9375rem]">{item}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
