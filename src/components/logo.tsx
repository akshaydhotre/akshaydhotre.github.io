/**
 * The अ mark: dark strokes write अ; two slanted accent lines close its open
 * side into a damaru, an angular upright infinity — akshay, "the imperishable".
 * Master files and usage guidelines live in the separate akshay-logo repo.
 * src/app/icon.svg is a deliberately heavier cut so it holds up at 16px.
 */
export function Logo({ className }: { className?: string }) {
  return (
    <svg viewBox="-1.5 4 56 56" fill="none" className={className} aria-hidden="true">
      <path d="M7 10.1L20 32L7 53.9" stroke="var(--color-accent)" strokeWidth="4.2" />
      <path d="M3.31 8H36.69L23.69 29.9H42.49V12.2H39.49V8H49.69V12.2H46.69V56H42.49V34.1H23.69L36.69 56H3.31L5.8 51.8H29.31L17.56 32L29.31 12.2H5.8Z" fill="currentColor" />
    </svg>
  );
}
