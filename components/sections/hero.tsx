import Link from "next/link";
import { Download } from "lucide-react";
import { hero, profile } from "@/data/site";
import { Shell } from "@/components/shell";

export function Hero() {
  return (
    <section className="border-b border-line">
      <Shell className="grid min-h-[76svh] items-center gap-12 pt-28 pb-16 md:grid-cols-12 md:gap-10 md:pt-32">
        <div className="md:col-span-7">
          <p className="inline-flex items-center gap-2 text-[12px] font-semibold uppercase tracking-[0.16em] text-accent">
            <span className="size-2 rounded-full bg-accent" />
            {profile.role}
          </p>
          <h1 className="mt-6 max-w-[12ch] text-[clamp(3.4rem,8vw,6.25rem)] font-semibold leading-[0.98] tracking-[-0.055em] text-ink">
            {profile.name}
          </h1>
          <p className="mt-7 max-w-xl text-base leading-7 text-muted md:text-lg md:leading-8">
            {hero.intro}
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-3">
            <Link
              href="/cv"
              className="inline-flex items-center gap-2 rounded-md bg-accent px-5 py-3 text-[12px] font-semibold uppercase tracking-[0.12em] text-white transition-colors hover:bg-ink"
            >
              <Download className="size-4" strokeWidth={1.8} />
              View CV
            </Link>
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-md border border-line px-5 py-3 text-[12px] font-semibold uppercase tracking-[0.12em] text-ink transition-colors hover:border-accent hover:text-accent"
            >
              Selected work
            </a>
          </div>
        </div>

        <aside className="md:col-span-5" aria-label="Profile overview">
          <div className="rounded-xl border border-line bg-paper p-6 shadow-[0_12px_36px_rgba(27,48,53,0.06)] md:p-8">
            <div className="flex items-center gap-4 border-b border-line pb-6">
              <div className="flex size-14 shrink-0 items-center justify-center rounded-lg bg-[#dcece5] text-xl font-semibold tracking-[-0.06em] text-accent">
                SH
              </div>
              <div>
                <p className="text-sm font-semibold text-ink">Based in</p>
                <p className="mt-1 text-sm text-muted">{profile.location}</p>
              </div>
            </div>
            <dl className="divide-y divide-line">
              {hero.facts.slice(1).map((fact) => (
                <div key={fact.label} className="grid grid-cols-[6.5rem_1fr] gap-4 py-4 last:pb-0">
                  <dt className="text-[11px] font-semibold uppercase tracking-[0.12em] text-faint">
                    {fact.label}
                  </dt>
                  <dd className="text-sm font-medium leading-6 text-ink">{fact.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </aside>
      </Shell>
    </section>
  );
}
