import { ImageResponse } from "next/og";

export const alt = "PipeOmics, the open atlas of bioinformatics tools";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", padding: 80, background: "#F6F7F9", color: "#0F172A" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 20, fontSize: 44, fontWeight: 700 }}>
          <svg width="72" height="72" viewBox="0 0 28 28" fill="none">
            <rect x="1" y="1" width="26" height="26" rx="7" stroke="#0F766E" strokeWidth="2" />
            <circle cx="8" cy="14" r="2.6" fill="#0F766E" />
            <circle cx="20" cy="8.5" r="2.6" fill="#0F766E" />
            <circle cx="20" cy="19.5" r="2.6" fill="#0F766E" />
            <path d="M10.5 13l7-3.5M10.5 15l7 3.5" stroke="#0F766E" strokeWidth="1.8" />
          </svg>
          PipeOmics
        </div>
        <div style={{ fontSize: 76, fontWeight: 700, marginTop: 40, lineHeight: 1.05 }}>Every bioinformatics tool, decoded.</div>
        <div style={{ fontSize: 32, color: "#475569", marginTop: 28 }}>Install it, check its formats, chain it into a pipeline.</div>
      </div>
    ),
    size,
  );
}
