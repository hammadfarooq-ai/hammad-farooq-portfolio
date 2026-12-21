import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const dynamic = "force-static";
export const alt = "Hammad Farooq, AI/ML Engineer: agentic AI, LLM systems and AI safety evaluation";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Share card in the "Paper" palette: name, role, availability and the arch portrait. */
export default async function OpengraphImage() {
  const photo = await readFile(join(process.cwd(), "public/brand/portrait-chest.png"));
  const src = `data:image/png;base64,${photo.toString("base64")}`;

  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: "#f2eee6", color: "#16130f", fontFamily: "sans-serif" }}>
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", padding: "64px 0 64px 72px", flex: 1 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12, fontSize: 22, color: "#38332c" }}>
            <div style={{ width: 12, height: 12, borderRadius: 9999, background: "#b53c0c" }} />
            Open to remote roles, consulting & research
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ fontSize: 112, fontWeight: 700, letterSpacing: -6, lineHeight: 0.9 }}>Hammad</div>
            <div style={{ fontSize: 112, fontWeight: 700, letterSpacing: -6, lineHeight: 0.9 }}>Farooq</div>
            <div style={{ fontSize: 32, marginTop: 28, color: "#38332c", lineHeight: 1.25, maxWidth: 560 }}>
              AI/ML Engineer. Agentic AI, LLM systems and AI safety research.
            </div>
          </div>
          <div style={{ display: "flex", gap: 28, fontSize: 21, color: "#675f55" }}>
            <span style={{ color: "#b53c0c" }}>hammadfarooq.net</span>
            <span>Kaggle silver · 32 / 2,673</span>
          </div>
        </div>
        <div style={{ display: "flex", position: "relative", width: 460, height: 630, marginRight: 56 }}>
          <div
            style={{
              position: "absolute",
              left: 20,
              right: 20,
              top: 150,
              bottom: 0,
              borderTopLeftRadius: 220,
              borderTopRightRadius: 220,
              background: "linear-gradient(170deg, #f08a4b, #c2410c)",
            }}
          />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={src} width={460} height={460} alt="" style={{ position: "absolute", bottom: 0, left: 0 }} />
        </div>
      </div>
    ),
    size,
  );
}
