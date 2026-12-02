import type { Metadata } from "next";
import type { ReactNode } from "react";
import { education, experience, profile, projects, skillGroups } from "@/data/site";
import { PrintButton } from "@/components/print-button";

export const metadata: Metadata = {
  title: "CV",
  description: `Curriculum vitae for ${profile.name}.`,
};

export default function CvPage() {
  return (
    <main className="cv-page min-h-svh bg-bg px-4 py-10 text-[#1c1b19] md:py-16">
      <div className="no-print mx-auto mb-6 flex max-w-[760px] items-center justify-between gap-4">
        <a href="/" className="text-[12px] uppercase tracking-[0.16em] text-muted hover:text-ink">
          Back to portfolio
        </a>
        <div className="flex items-center gap-3">
          <PrintButton />
          <a
            href="/cv.md"
            className="border border-line px-4 py-2 text-[11px] uppercase tracking-[0.16em] text-ink"
          >
            Download Markdown
          </a>
        </div>
      </div>

      <article className="cv-sheet mx-auto max-w-[760px] bg-[#f6f4ef] px-7 py-10 md:px-14 md:py-14">
        <header>
          <h1 className="font-serif text-5xl italic tracking-[-0.04em]">{profile.name}</h1>
          <p className="mt-3 text-sm uppercase tracking-[0.16em] text-[#5e594f]">{profile.role}</p>
          <p className="mt-4 text-sm text-[#5e594f]">
            {profile.location}
            <span className="px-2">·</span>
            <a href={profile.github}>GitHub</a>
            <span className="px-2">·</span>
            <a href={profile.linkedin}>LinkedIn</a>
          </p>
        </header>

        <Section title="Selected studies">
          {projects.map((project) => (
            <Item
              key={project.title}
              title={project.title}
              meta={project.kind}
              body={`${project.summary} ${project.stack.join(", ")}.`}
            />
          ))}
        </Section>

        <Section title="Experience">
          {experience.map((item) => (
            <Item
              key={item.title + item.dates}
              title={item.title}
              meta={[item.subtitle, item.dates].filter(Boolean).join(" · ")}
              body={item.summary}
            />
          ))}
        </Section>

        <Section title="Education">
          {education.map((item) => (
            <Item
              key={item.title}
              title={item.title}
              meta={[item.subtitle, item.dates].filter(Boolean).join(" · ")}
              body={item.summary}
            />
          ))}
        </Section>

        <Section title="Skills">
          <ul className="space-y-2 text-sm leading-relaxed">
            {skillGroups.map((group) => (
              <li key={group.label}>
                <span className="text-[#5e594f]">{group.label}. </span>
                {group.items.join(", ")}
              </li>
            ))}
          </ul>
        </Section>
      </article>
    </main>
  );
}

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="mt-10 border-t border-[#1c1b19]/15 pt-5">
      <h2 className="text-[11px] uppercase tracking-[0.2em] text-[#8a8174]">{title}</h2>
      <div className="mt-4 space-y-5">{children}</div>
    </section>
  );
}

function Item({ title, meta, body }: { title: string; meta: string; body?: string }) {
  return (
    <div>
      <h3 className="text-base tracking-[-0.02em]">{title}</h3>
      {meta ? <p className="mt-1 text-sm text-[#5e594f]">{meta}</p> : null}
      {body ? <p className="mt-2 text-sm leading-relaxed">{body}</p> : null}
    </div>
  );
}
