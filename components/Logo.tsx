// Monogram: an "A" whose crossbar is the violet dot from the hero wordmark.
export function Mark({ size = 32 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden="true">
      <path d="M7 33 L20 6 L33 33" fill="none" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="20" cy="25" r="3.4" fill="var(--violet)" />
    </svg>
  );
}

export default function Logo({ wordmark = true }: { wordmark?: boolean }) {
  return (
    <span className="logo">
      <Mark />
      {wordmark && <span className="logo-word">Aditya K</span>}
    </span>
  );
}
