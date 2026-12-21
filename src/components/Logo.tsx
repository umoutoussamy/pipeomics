export function Logo({ size = 28 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 28 28" fill="none" aria-hidden="true">
      <rect x="1" y="1" width="26" height="26" rx="7" stroke="var(--ac)" strokeWidth="2" />
      <circle cx="8" cy="14" r="2.6" fill="var(--ac)" />
      <circle cx="20" cy="8.5" r="2.6" fill="var(--ac)" />
      <circle cx="20" cy="19.5" r="2.6" fill="var(--ac)" />
      <path d="M10.5 13l7-3.5M10.5 15l7 3.5" stroke="var(--ac)" strokeWidth="1.8" />
    </svg>
  );
}
