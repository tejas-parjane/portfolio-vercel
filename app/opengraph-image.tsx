import { ImageResponse } from "next/og";

export const alt = "Tejas Parjane — Applied AI Engineer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const dynamic = "force-static";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px",
          background: "#f5f3ef",
          color: "#1b1b1d",
          fontFamily: "Arial, sans-serif",
        }}
      >
        <div style={{ display: "flex", color: "#9a4607", fontSize: 24, letterSpacing: 5, textTransform: "uppercase" }}>
          Applied AI · Product Engineering
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <div style={{ display: "flex", flexDirection: "column", fontSize: 68, fontWeight: 700, lineHeight: 1.08, letterSpacing: -2 }}>
            Intelligent products,
            <br />
            engineered end to end.
          </div>
          <div style={{ display: "flex", color: "#625e57", fontSize: 30 }}>
            Tejas Parjane · Pune, India
          </div>
        </div>
        <div style={{ display: "flex", color: "#777168", fontSize: 22 }}>
          AI agents · RAG · Machine learning · Decision systems
        </div>
      </div>
    ),
    size,
  );
}
