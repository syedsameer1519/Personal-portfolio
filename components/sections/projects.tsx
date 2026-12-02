import { projects } from "@/data/site";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { Shell } from "@/components/shell";

export function Projects() {
  return (
    <section id="projects" className="border-t border-line py-20 md:py-28">
      <Shell>
        <Reveal>
          <SectionHeading index="03" label="Selected work" title="Five projects across web and commerce." />
        </Reveal>
        <div className="mt-10 grid gap-4 md:mt-14 md:grid-cols-2">
          {projects.map((project, index) => (
            <Reveal key={project.title} delay={index * 0.03} className={index === 0 ? "md:col-span-2" : ""}>
              <article
                className={`group h-full rounded-xl border border-line bg-paper p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-accent/50 hover:shadow-[0_12px_32px_rgba(27,48,53,0.07)] md:p-8 ${index === 0 ? "md:flex md:items-start md:justify-between md:gap-12 md:bg-[#edf4ef]" : ""}`}
              >
                <div className={index === 0 ? "md:max-w-2xl" : ""}>
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="rounded bg-accent/10 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.1em] text-accent">
                      {project.number}
                    </span>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-faint">
                      {project.kind}
                    </p>
                  </div>
                  <h3 className="mt-5 text-2xl font-semibold tracking-[-0.04em] text-ink md:text-3xl">
                    {project.title}
                  </h3>
                  <p className="mt-3 max-w-2xl text-[15px] leading-7 text-muted">
                    {project.summary}
                  </p>
                </div>
                <ul className={`mt-6 flex flex-wrap gap-2 ${index === 0 ? "md:mt-1 md:max-w-xs md:justify-end md:pt-1" : ""}`}>
                  {project.stack.map((item) => (
                    <li
                      key={item}
                      className="rounded-full border border-line bg-bg px-3 py-1.5 text-[11px] font-medium text-muted"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>
      </Shell>
    </section>
  );
}
