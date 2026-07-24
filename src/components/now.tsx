import { nowContent } from "@/data/now";

const rows = [
  { label: "Building", node: <span>{nowContent.building}</span> },
  {
    label: "Side project",
    node: (
      <a
        href={nowContent.side.repo}
        target="_blank"
        rel="noopener noreferrer"
        className="underline decoration-line underline-offset-4 transition-colors hover:text-accent hover:decoration-accent"
      >
        {nowContent.side.text}
      </a>
    ),
  },
  { label: "Reading", node: <span>{nowContent.reading}</span> },
  { label: "Exploring", node: <span>{nowContent.exploring}</span> },
];

export function Now() {
  return (
    <section className="mb-20" id="now">
      <h2 className="mb-8 flex items-baseline gap-4 font-serif text-2xl text-ink">
        Now
        <span className="h-px flex-1 self-center bg-line" />
        <span className="font-mono text-xs font-normal text-faint">updated {nowContent.updated}</span>
      </h2>

      <dl className="space-y-3 text-[15px]">
        {rows.map(({ label, node }) => (
          <div key={label} className="flex flex-col gap-0.5 sm:flex-row sm:gap-4">
            <dt className="w-28 shrink-0 font-mono text-xs uppercase tracking-wider text-faint sm:pt-1">
              {label}
            </dt>
            <dd className="text-soft">{node}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
