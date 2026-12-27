import { ImageResponse } from "next/og";
import { site } from "@/config/site";

export const alt = site.seoTitle;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%", height: "100%", display: "flex", flexDirection: "column",
          justifyContent: "center", padding: "80px", background: "#000", color: "#f4f2fb",
          backgroundImage:
            "radial-gradient(ellipse 50% 70% at 78% 0%, rgba(139,92,246,0.55), transparent 70%), radial-gradient(ellipse 40% 50% at 95% 90%, rgba(34,211,238,0.25), transparent 70%)",
        }}
      >
        <div style={{ display: "flex", fontSize: 28, color: "#a5f3fc", marginBottom: 24 }}>
          {site.url.replace(/^https?:\/\//, "").replace(/\/$/, "")}
        </div>
        <div style={{ display: "flex", fontSize: 76, fontWeight: 700, lineHeight: 1.02, letterSpacing: -2, maxWidth: 900 }}>
          {site.name}
        </div>
        <div style={{ display: "flex", fontSize: 38, marginTop: 28, color: "#c4b5fd" }}>
          {site.title} · {site.location}
        </div>
        <div style={{ display: "flex", fontSize: 26, marginTop: 18, color: "#a1a1aa" }}>
          {site.availability}
        </div>
      </div>
    ),
    size
  );
}
