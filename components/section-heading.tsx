export function SectionHeading({
  index,
  label,
  title,
}: {
  index: string;
  label: string;
  title: string;
}) {
  return (
    <div className="max-w-xl">
      <p className="text-[11px] uppercase tracking-[0.22em] text-faint">
        {index}
        <span className="px-2 text-line">/</span>
        {label}
      </p>
      <h2 className="mt-4 font-sans text-[2.1rem] font-semibold leading-[1.08] tracking-[-0.045em] text-ink md:text-4xl">
        {title}
      </h2>
    </div>
  );
}
