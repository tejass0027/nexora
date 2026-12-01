import { ImageResponse } from "next/og";
import { site } from "@/lib/site";

export const alt = `${site.name} — ${site.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** The preview card shown when the site is shared on WhatsApp, LinkedIn, etc. */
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
          color: "white",
          background:
            "radial-gradient(circle at 85% 10%, rgba(54,83,140,0.75) 0%, rgba(5,13,30,0) 55%), linear-gradient(160deg, #0a1833 0%, #050d1e 100%)",
          fontFamily: "sans-serif",
        }}
      >
        {/* Brand */}
        <div style={{ display: "flex", alignItems: "center", gap: 22 }}>
          <div
            style={{
              width: 76,
              height: 76,
              borderRadius: 20,
              border: "2px solid rgba(226,230,237,0.55)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <svg width="52" height="52" viewBox="0 0 64 64">
              <path d="M19 45V19l26 26V19" fill="none" stroke="#e2e6ed" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ fontSize: 34, fontWeight: 800, letterSpacing: 12 }}>NEXORA</div>
            <div style={{ fontSize: 17, letterSpacing: 9, color: "#aab4c3", marginTop: 4 }}>SKILLTECH</div>
          </div>
        </div>

        {/* Headline */}
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 88, fontWeight: 700, lineHeight: 1.02, letterSpacing: -2 }}>Bridging Students</div>
          <div style={{ fontSize: 88, fontWeight: 700, lineHeight: 1.02, letterSpacing: -2, color: "#cbd2dc" }}>
            with Industry.
          </div>
          <div style={{ fontSize: 30, color: "#aab4c3", marginTop: 28, maxWidth: 900, lineHeight: 1.4 }}>
            Genuine, industry-oriented internships for engineering and diploma students.
          </div>
        </div>

        {/* Footer */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid rgba(255,255,255,0.15)",
            paddingTop: 26,
            fontSize: 22,
            color: "#aab4c3",
          }}
        >
          <div style={{ display: "flex", letterSpacing: 4 }}>STUDENTS · COLLEGES · INDUSTRY</div>
          <div style={{ display: "flex" }}>{site.contact.email}</div>
        </div>
      </div>
    ),
    size,
  );
}
