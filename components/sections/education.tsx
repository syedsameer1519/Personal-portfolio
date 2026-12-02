import { education } from "@/data/site";
import { RecordList } from "@/components/record-list";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { Shell } from "@/components/shell";

export function Education() {
  return (
    <section id="education" className="border-t border-line py-24 md:py-32">
      <Shell>
        <Reveal>
          <SectionHeading index="05" label="Education" title="MBBS at European University." />
        </Reveal>
        <Reveal>
          <RecordList items={education} />
        </Reveal>
      </Shell>
    </section>
  );
}
