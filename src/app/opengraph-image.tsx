import { ImageResponse } from "next/og";

import { siteConfig } from "@/lib/data/site";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = `${siteConfig.name}: ${siteConfig.tagline}`;

const GREEN = "#07382F";
const GOLD = "#D4A03A";

/** Share image for LinkedIn, X, Slack and the rest: brand mark, headline, domain. */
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
          padding: "72px 80px",
          background: GREEN,
          color: "#FFFFFF",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 22 }}>
          <div
            style={{
              width: 72,
              height: 72,
              borderRadius: 18,
              background: "#FFFFFF",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <svg width="50" height="50" viewBox="0 0 32 32">
              <rect x="7" y="7" width="18" height="18" fill={GOLD} />
              <rect x="7" y="7" width="18" height="18" fill={GOLD} transform="rotate(45 16 16)" />
              <circle cx="16" cy="16" r="4.5" fill={GREEN} />
            </svg>
          </div>
          <div style={{ display: "flex", fontSize: 34, fontWeight: 700 }}>
            {siteConfig.name}
            <span style={{ color: GOLD }}>.</span>
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              fontSize: 76,
              fontWeight: 700,
              lineHeight: 1.08,
              letterSpacing: -2,
              maxWidth: 980,
            }}
          >
            Top web development agencies in the UAE
          </div>
          <div style={{ width: 220, height: 10, borderRadius: 5, background: GOLD, marginTop: 28 }} />
          <div style={{ display: "flex", fontSize: 30, marginTop: 32, color: "rgba(255,255,255,0.88)" }}>
            Compared on Clutch reviews, hourly rates and minimum project.
          </div>
        </div>

        <div style={{ display: "flex", fontSize: 26, color: "rgba(255,255,255,0.75)" }}>
          {siteConfig.url.replace(/^https?:\/\//, "")}
        </div>
      </div>
    ),
    size,
  );
}
