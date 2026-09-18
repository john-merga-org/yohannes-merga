import { ImageResponse } from "next/og";
import { profile } from "@/content/profile";

/**
 * Open Graph / Twitter card, generated at build time. Drawn like the title
 * block of the site so a shared link looks like the page it points at.
 */
export const alt = `${profile.name}, ${profile.role}`;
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
          padding: "56px 64px",
          background: "#f6f5f1",
          backgroundImage:
            "linear-gradient(to right, rgba(20,22,26,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(20,22,26,0.06) 1px, transparent 1px)",
          backgroundSize: "40px 40px",
          color: "#14161a",
          fontFamily: "monospace",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 22, letterSpacing: 3, color: "#c2410c" }}>
          <span>SHEET {profile.sheet.number} / {profile.sheet.of} · {profile.sheet.title.toUpperCase()}</span>
          <span style={{ color: "#6c7178" }}>{profile.revision} · {profile.revisionDate}</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 96, fontWeight: 700, letterSpacing: -4, lineHeight: 1 }}>{profile.name}</div>
          <div style={{ marginTop: 28, fontSize: 32, color: "#4a5058" }}>{profile.role}</div>
          <div style={{ marginTop: 14, fontSize: 28, color: "#1d4ed8" }}>{profile.stackLine}</div>
        </div>

        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 24, color: "#4a5058", borderTop: "2px solid #14161a", paddingTop: 20 }}>
          <span>{profile.githubLabel}</span>
          <span>{profile.location} · {profile.timezone}</span>
        </div>
      </div>
    ),
    size,
  );
}
