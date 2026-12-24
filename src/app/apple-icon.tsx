import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

/** iOS home-screen icon: the logo mark, matching `app/icon1.svg`. */
export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#00843D",
        }}
      >
        <svg width="150" height="150" viewBox="0 0 32 32">
          <rect x="8.5" y="8.5" width="15" height="15" fill="#FFFFFF" />
          <rect x="8.5" y="8.5" width="15" height="15" fill="#FFFFFF" transform="rotate(45 16 16)" />
          <circle cx="16" cy="16" r="4" fill="#C8102E" />
        </svg>
      </div>
    ),
    size,
  );
}
