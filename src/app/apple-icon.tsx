import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

/** Home-screen icon for iPhone/iPad, drawn from the NEXORA mark. */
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
          background: "linear-gradient(135deg, #0f2247 0%, #050d1e 100%)",
        }}
      >
        <svg width="112" height="112" viewBox="0 0 64 64">
          <path
            d="M19 45V19l26 26V19"
            fill="none"
            stroke="#e2e6ed"
            strokeWidth="5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
    ),
    size,
  );
}
