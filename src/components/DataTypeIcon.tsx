import type { DataType } from "@/lib/types";

const PATHS: Record<DataType, React.ReactNode> = {
  DNA: <path d="M7 3c0 6 10 6 10 12s-10 6-10 6M17 3c0 6-10 6-10 12s10 6 10 6M8 7h8M8 17h8" />,
  RNA: <path d="M6 3c0 5 12 5 12 10s-12 5-12 8M9 8h7M8 16h7" />,
  Proteins: (
    <>
      <circle cx="6" cy="7" r="2.5" />
      <circle cx="17" cy="6" r="2.5" />
      <circle cx="12" cy="16" r="2.5" />
      <circle cx="19" cy="18" r="2" />
      <path d="M8.3 7.6l6.4-1.2M7.5 9l3.4 5M14.4 16.5l2.8 1" />
    </>
  ),
  Metagenomics: (
    <>
      <circle cx="8" cy="8" r="3" />
      <circle cx="16" cy="9" r="2" />
      <circle cx="10" cy="16" r="2" />
      <circle cx="17" cy="17" r="3" />
    </>
  ),
  Structure: (
    <>
      <path d="M12 3l8 4.5v9L12 21l-8-4.5v-9z" />
      <path d="M12 12l8-4.5M12 12v9M12 12L4 7.5" />
    </>
  ),
};

export function DataTypeIcon({ type, size = 26 }: { type: DataType; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="var(--ac)" strokeWidth="1.7" strokeLinecap="round" aria-hidden="true">
      {PATHS[type]}
    </svg>
  );
}
