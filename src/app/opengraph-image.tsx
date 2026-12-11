import { ImageResponse } from "next/og";
import { SITE_CONFIG } from "@/data/portfolio";

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#08090c",
          color: "#f4f4f6",
          padding: "64px",
          border: "2px solid rgba(212, 175, 55, 0.35)",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "20px" }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              width: "76px",
              height: "76px",
              borderRadius: "16px",
              border: "2px solid #d4af37",
              backgroundColor: "rgba(212, 175, 55, 0.12)",
              color: "#d4af37",
              fontSize: "28px",
              fontWeight: 700,
            }}
          >
            REA
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <span style={{ color: "#d4af37", fontSize: "20px", fontWeight: 600 }}>
              {SITE_CONFIG.shortTitle}
            </span>
            <span style={{ color: "#a1a8b8", fontSize: "16px" }}>
              {SITE_CONFIG.college} • Incoming DE Intern &amp; SDE Trainee @ Sigmoid Analytics
            </span>
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div style={{ fontSize: "54px", fontWeight: 700, lineHeight: 1.15 }}>
            {SITE_CONFIG.name}
          </div>
          <div style={{ fontSize: "26px", color: "#a1a8b8", maxWidth: "960px" }}>
            {SITE_CONFIG.heroHeadline}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            gap: "32px",
            fontSize: "18px",
            color: "#38bdf8",
            borderTop: "1px solid rgba(255,255,255,0.1)",
            paddingTop: "24px",
          }}
        >
          <span>750+ LeetCode</span>
          <span>•</span>
          <span>Amazon ML Summer School (Top 3.5%)</span>
          <span>•</span>
          <span>Scopus-Indexed Publication</span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
