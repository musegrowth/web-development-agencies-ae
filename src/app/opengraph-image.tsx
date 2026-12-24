import { ImageResponse } from "next/og";

import { rankingYear, siteConfig } from "@/lib/data/site";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = `${siteConfig.name}: ${siteConfig.tagline}`;

const BLACK = "#000000";
const RED = "#C8102E";
const GREEN = "#00843D";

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
          background: BLACK,
          color: "#FFFFFF",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 22 }}>
          <div
            style={{
              width: 72,
              height: 72,
              borderRadius: 36,
              background: GREEN,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <svg width="72" height="72" viewBox="0 0 32 32">
              <path d="M14.6 6.6 7.4 14.4l7.2 7.8M17.4 9.8l7.2 7.8-7.2 7.8" fill="none" stroke="#FFFFFF" strokeWidth="4.6" />
            </svg>
          </div>
          <div style={{ display: "flex", fontSize: 34, fontWeight: 700 }}>
            {siteConfig.name}
            <span style={{ color: RED }}>.</span>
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
            {`Top Web Development Agencies in UAE ${rankingYear}`}
          </div>
          <div style={{ width: 220, height: 10, borderRadius: 5, background: RED, marginTop: 28 }} />
          <div style={{ display: "flex", fontSize: 30, marginTop: 32, color: "rgba(255,255,255,0.88)" }}>
            Scored on design taste, process, results and team depth.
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
