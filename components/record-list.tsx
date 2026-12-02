export type RecordItem = {
  dates?: string;
  title: string;
  subtitle?: string;
  summary?: string;
};

export function RecordList({ items }: { items: RecordItem[] }) {
  return (
    <ol className="mt-14 border-t border-line md:mt-16">
      {items.map((item) => (
        <li
          key={`${item.title}-${item.dates}`}
          className="grid gap-4 border-b border-line py-8 md:grid-cols-12 md:gap-8 md:py-10"
        >
          {item.dates ? (
            <p className="text-[12px] uppercase tracking-[0.16em] text-faint md:col-span-3">
              {item.dates}
            </p>
          ) : null}
          <div
            className={
              item.dates
                ? "md:col-span-4"
                : item.summary
                  ? "md:col-span-6"
                  : "md:col-span-12"
            }
          >
            <h3 className="text-lg tracking-[-0.02em] text-ink">{item.title}</h3>
            {item.subtitle ? <p className="mt-1 text-muted">{item.subtitle}</p> : null}
          </div>
          {item.summary ? (
            <p
              className={`text-[15px] leading-relaxed text-muted ${item.dates ? "md:col-span-5" : "md:col-span-6"}`}
            >
              {item.summary}
            </p>
          ) : null}
        </li>
      ))}
    </ol>
  );
}
