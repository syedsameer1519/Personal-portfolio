import { about } from "@/data/site";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { Shell } from "@/components/shell";

export function About() {
  return (
    <section id="about" className="border-t border-line py-24 md:py-32">
      <Shell>
        <Reveal>
          <SectionHeading index="01" label="About" title={about.title} />
        </Reveal>
        <div className="mt-12 grid gap-12 md:mt-16 md:grid-cols-12">
          <div className="space-y-6 md:col-span-7 md:col-start-6">
            {about.paragraphs.map((paragraph) => (
              <Reveal key={paragraph}>
                <p className="text-[17px] leading-[1.7] text-muted">{paragraph}</p>
              </Reveal>
            ))}
          </div>
        </div>
        <dl className="mt-16 grid border-t border-line md:grid-cols-3">
          {about.notes.map((note, index) => (
            <Reveal key={note.label} delay={index * 0.05} className="border-b border-line py-6 md:border-b-0 md:border-r md:px-6 md:first:pl-0 md:last:border-r-0 md:last:pr-0">
              <dt className="text-[11px] uppercase tracking-[0.18em] text-faint">
                {note.label}
              </dt>
              <dd className="mt-3 text-ink">{note.value}</dd>
            </Reveal>
          ))}
        </dl>
      </Shell>
    </section>
  );
}
