import { ImageResponse } from "next/og";

export const alt = "Institute of Translational Health Science — health science courses and campuses";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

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
          padding: "72px 84px",
          color: "#fff",
          background: "linear-gradient(120deg, #07152d 0%, #102c50 62%, #183d68 100%)",
          fontFamily: "Arial, sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16, fontSize: 28, fontWeight: 700 }}>
          <span style={{ width: 14, height: 14, borderRadius: 99, background: "#ed2342" }} />
          ITHS · Institute of Translational Health Science
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 18, maxWidth: 1000 }}>
          <div style={{ color: "#ff657b", fontSize: 22, fontWeight: 700, letterSpacing: 5 }}>LEARN · DISCOVER · TRANSFORM</div>
          <div style={{ fontSize: 64, lineHeight: 1.08, fontWeight: 700 }}>Health science courses from B.Sc to PhD</div>
          <div style={{ color: "#d4e2f4", fontSize: 28 }}>Six specialist departments · Partner campuses across India</div>
        </div>
        <div style={{ display: "flex", alignItems: "center", color: "#d4e2f4", fontSize: 22 }}>ithsedu.in</div>
      </div>
    ),
    size,
  );
}
