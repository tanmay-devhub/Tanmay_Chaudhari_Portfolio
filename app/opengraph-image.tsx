import { ImageResponse } from "next/og";

export const alt = "Tanmay Chaudhari · Software Engineer · AI & Backend";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#0e0e10",
          padding: "72px 80px",
          fontFamily: "sans-serif",
        }}
      >
        {/* accent blobs */}
        <div
          style={{
            position: "absolute",
            top: -140,
            right: -120,
            width: 520,
            height: 520,
            borderRadius: "50%",
            background:
              "radial-gradient(circle at center, rgba(255,77,109,0.55), rgba(77,124,255,0.15) 60%, transparent 75%)",
          }}
        />

        {/* top: label + availability */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              color: "#ff4d6d",
              fontSize: 24,
              letterSpacing: 4,
              fontWeight: 700,
            }}
          >
            SOFTWARE ENGINEER
          </div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 12,
              color: "#a9abb2",
              fontSize: 22,
              border: "1px solid #2b2d33",
              borderRadius: 999,
              padding: "10px 22px",
            }}
          >
            <div style={{ width: 12, height: 12, borderRadius: "50%", background: "#ff4d6d", display: "flex" }} />
            Open · May 2026
          </div>
        </div>

        {/* middle: name + tagline */}
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              display: "flex",
              fontSize: 132,
              fontWeight: 800,
              color: "#f4f4f5",
              lineHeight: 1,
              letterSpacing: -4,
            }}
          >
            Tanmay<span style={{ color: "#ff4d6d" }}>.</span>
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 132,
              fontWeight: 800,
              color: "#f4f4f5",
              lineHeight: 1,
              letterSpacing: -4,
              marginTop: 4,
            }}
          >
            Chaudhari
          </div>
          <div style={{ display: "flex", color: "#a9abb2", fontSize: 34, marginTop: 34 }}>
            AI systems &amp; distributed backend infrastructure.
          </div>
        </div>

        {/* bottom: meta */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            color: "#6d6f77",
            fontSize: 24,
            borderTop: "1px solid #2b2d33",
            paddingTop: 26,
          }}
        >
          <div style={{ display: "flex" }}>MS Computer Science · CSUF &rsquo;26</div>
          <div style={{ display: "flex" }}>SWE / AI / Backend</div>
        </div>
      </div>
    ),
    { ...size }
  );
}
