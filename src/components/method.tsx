import type { MethodKey } from "@/data/method";

/* Symbols carry meaning — see site-narrative-brief.md §5. Not swapped for an icon library. */
const paths: Record<MethodKey, () => React.ReactElement> = {
  rules: () => <path d="M0 -7 L7 0 L0 7 L-7 0 Z" />,
  patterns: () => (
    <>
      <path d="M-8 5 L8 -5" strokeWidth="1.2" strokeLinecap="round" opacity=".6" />
      <circle cx="-6" cy="4.5" r="1.7" fill="currentColor" stroke="none" />
      <circle cx="-2" cy=".5" r="1.7" fill="currentColor" stroke="none" />
      <circle cx="2.5" cy="2" r="1.7" fill="currentColor" stroke="none" />
      <circle cx="6.5" cy="-4.5" r="1.7" fill="currentColor" stroke="none" />
    </>
  ),
  language: () => (
    <path d="M-7 -6 H7 A3 3 0 0 1 10 -3 V3 A3 3 0 0 1 7 6 H0 L-4 10 V6 H-7 A3 3 0 0 1 -10 3 V-3 A3 3 0 0 1 -7 -6 Z" />
  ),
  vision: () => (
    <>
      <path d="M-10 -4 V-8.5 H-5.5" strokeLinecap="round" />
      <path d="M5.5 -8.5 H10 V-4" strokeLinecap="round" />
      <path d="M-10 4 V8.5 H-5.5" strokeLinecap="round" />
      <path d="M5.5 8.5 H10 V4" strokeLinecap="round" />
      <circle cx="0" cy="0" r="2.8" fill="currentColor" stroke="none" />
    </>
  ),
};

/** Decorative by default — pair with a visible text label rather than an aria-label. */
export function MethodIcon({ node, className }: { node: MethodKey; className?: string }) {
  const Path = paths[node];
  return (
    <svg
      viewBox="-16 -16 32 32"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <Path />
    </svg>
  );
}

const tileRadius = (size: number) => size * 0.234;

export function MethodTile({ node, size = 32 }: { node: MethodKey; size?: number }) {
  return (
    <div
      className="flex shrink-0 items-center justify-center border border-line bg-card text-accent"
      style={{ width: size, height: size, borderRadius: tileRadius(size) }}
    >
      <MethodIcon node={node} className="h-[62%] w-[62%]" />
    </div>
  );
}

function HubTile({ size = 32 }: { size?: number }) {
  return (
    <div
      className="flex shrink-0 items-center justify-center bg-accent font-serif text-paper"
      style={{ width: size, height: size, borderRadius: tileRadius(size), fontSize: size * 0.5 }}
      aria-hidden="true"
    >
      अ
    </div>
  );
}

/** The mark and its four peers, no order implied. */
export function MethodMotif() {
  const left: MethodKey[] = ["rules", "patterns"];
  const right: MethodKey[] = ["language", "vision"];
  const connector = <span aria-hidden="true" className="h-px w-3 shrink-0 bg-line sm:w-5" />;

  return (
    <div
      role="img"
      aria-label="Four ways to reach an answer: rules, patterns, language, vision"
      className="flex items-center"
    >
      {left.map((key, i) => (
        <div key={key} className="flex items-center">
          {i > 0 && connector}
          <MethodTile node={key} size={32} />
        </div>
      ))}
      {connector}
      <HubTile size={32} />
      {right.map((key) => (
        <div key={key} className="flex items-center">
          {connector}
          <MethodTile node={key} size={32} />
        </div>
      ))}
    </div>
  );
}
