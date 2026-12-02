import { contact, profile } from "@/data/site";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { Shell } from "@/components/shell";

export function Contact() {
  return (
    <section id="contact" className="border-t border-line py-24 md:py-32">
      <Shell>
        <div className="grid gap-10 md:grid-cols-12 md:gap-10">
          <Reveal className="md:col-span-5">
            <SectionHeading index="06" label="Contact" title={contact.title} />
            <p className="mt-6 max-w-sm text-[15px] leading-relaxed text-muted">
              {contact.body}
            </p>
            <p className="mt-5 text-sm text-faint">{profile.location}</p>
            <div className="mt-8 flex flex-wrap gap-6">
              <a
                href={profile.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 text-[12px] uppercase tracking-[0.16em] text-muted transition-colors hover:text-accent"
              >
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  className="size-4 shrink-0 text-accent"
                  fill="currentColor"
                >
                  <path d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.55.1.75-.24.75-.53v-2.05c-3.06.67-3.71-1.3-3.71-1.3-.5-1.28-1.22-1.62-1.22-1.62-.99-.68.08-.67.08-.67 1.1.08 1.67 1.14 1.67 1.14.98 1.68 2.57 1.2 3.2.92.1-.71.39-1.2.7-1.47-2.45-.28-5.03-1.23-5.03-5.47 0-1.21.43-2.2 1.14-2.98-.11-.28-.49-1.41.11-2.94 0 0 .93-.3 3.05 1.14a10.6 10.6 0 0 1 5.55 0c2.12-1.44 3.05-1.14 3.05-1.14.6 1.53.22 2.66.11 2.94.71.78 1.14 1.77 1.14 2.98 0 4.25-2.59 5.18-5.05 5.46.4.35.75 1.02.75 2.06V22c0 .29.2.63.76.52A11.1 11.1 0 0 0 12 .9Z" />
                </svg>
                GitHub
              </a>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 text-[12px] uppercase tracking-[0.16em] text-muted transition-colors hover:text-accent"
              >
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  className="size-4 shrink-0 text-accent"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <rect x="3" y="3" width="18" height="18" rx="4" />
                  <path d="M8 10v7M8 7.2h.01M12 17v-4a2 2 0 0 1 4 0v4M12 10v7" />
                </svg>
                LinkedIn
              </a>
            </div>
          </Reveal>
        </div>
      </Shell>
    </section>
  );
}
