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
          <path d="M14.6 6.6 7.4 14.4l7.2 7.8M17.4 9.8l7.2 7.8-7.2 7.8" fill="none" stroke="#FFFFFF" strokeWidth="4.6" />
        </svg>
      </div>
    ),
    size,
  );
}
