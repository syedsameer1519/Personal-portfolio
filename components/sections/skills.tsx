import { skillGroups } from "@/data/site";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { Shell } from "@/components/shell";

export function Skills() {
  return (
    <section id="skills" className="border-t border-line py-24 md:py-32">
      <Shell>
        <Reveal>
          <SectionHeading
            index="02"
            label="Skills"
            title="Frontend, design, and delivery."
          />
        </Reveal>
        <div className="mt-14 grid gap-12 md:mt-16 md:grid-cols-3 md:gap-10">
          {skillGroups.map((group, index) => (
            <Reveal key={group.label} delay={index * 0.06}>
              <h3 className="text-[11px] uppercase tracking-[0.2em] text-faint">
                {group.label}
              </h3>
              <ul className="mt-5">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="border-t border-line py-3.5 text-[15px] tracking-[-0.01em] text-ink"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </Shell>
    </section>
  );
}
