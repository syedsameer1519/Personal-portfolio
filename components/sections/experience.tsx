import { experience } from "@/data/site";
import { RecordList } from "@/components/record-list";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { Shell } from "@/components/shell";

export function Experience() {
  return (
    <section id="experience" className="border-t border-line py-24 md:py-32">
      <Shell>
        <Reveal>
          <SectionHeading
            index="04"
            label="Experience"
            title="Independent work and customer service."
          />
        </Reveal>
        <Reveal>
          <RecordList items={experience} />
        </Reveal>
      </Shell>
    </section>
  );
}
