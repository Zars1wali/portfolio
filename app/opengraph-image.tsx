import { ImageResponse } from "next/og";
import { profile } from "@/lib/profile";

export const alt = `${profile.name}, ${profile.title}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** The card shown when the site is shared on LinkedIn, Slack or a chat app. */
export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          background: "#0a0b0d",
          color: "#eef0f2",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          width: "100%",
          height: "100%",
          padding: 72,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", fontSize: 26, color: "#a9afba" }}>
          <div style={{ width: 14, height: 14, borderRadius: 14, background: "#b4f14a", marginRight: 18 }} />
          {profile.title} at {profile.employer}
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", fontSize: 96, fontWeight: 700, letterSpacing: -4, lineHeight: 1 }}>
            {profile.name}
          </div>
          <div style={{ display: "flex", fontSize: 40, color: "#a9afba", marginTop: 28, maxWidth: 900, lineHeight: 1.25 }}>
            AI agents that answer from data, not from guesses.
          </div>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 24, color: "#7f8694" }}>
          <div style={{ display: "flex" }}>{profile.location}</div>
          <div style={{ display: "flex", color: "#b4f14a" }}>github.com/Zars1wali</div>
        </div>
      </div>
    ),
    size
  );
}
