import { ImageResponse } from "next/og";
import { site } from "@/data/site";

export const alt = `${site.name} — ${site.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#08080d",
          padding: "80px",
          fontFamily: "sans-serif",
          position: "relative",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: -140,
            right: -90,
            width: 540,
            height: 540,
            borderRadius: 540,
            background:
              "radial-gradient(circle at 38% 32%, #ff9ad5, #b96cff 45%, #6b4cff 70%, #241266)",
            display: "flex",
          }}
        />
        <div
          style={{
            display: "flex",
            color: "#9a7cff",
            fontSize: 30,
            letterSpacing: 3,
          }}
        >
          {site.role.toUpperCase()} — PORTFOLIO 2026
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              fontSize: 128,
              fontWeight: 700,
              color: "#f4f4f8",
              lineHeight: 1,
            }}
          >
            Designing
          </div>
          <div
            style={{
              fontSize: 128,
              fontWeight: 700,
              lineHeight: 1,
              backgroundImage: "linear-gradient(90deg,#7a5cff,#c46cff)",
              backgroundClip: "text",
              color: "transparent",
            }}
          >
            immersive experiences
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-end",
            color: "#a2a2b2",
            fontSize: 30,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <div
              style={{
                width: 26,
                height: 26,
                borderRadius: 8,
                backgroundImage: "linear-gradient(135deg,#7a5cff,#c46cff)",
                display: "flex",
              }}
            />
            <div style={{ display: "flex", color: "#f4f4f8", fontWeight: 600 }}>
              {site.name}
            </div>
          </div>
          <div style={{ display: "flex" }}>
            {site.url.replace("https://", "")}
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
