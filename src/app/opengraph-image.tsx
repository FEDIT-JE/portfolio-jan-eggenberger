import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const alt = "Jan Eggenberger – Software Engineer & Gründer aus der Schweiz";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  const avatar = await readFile(join(process.cwd(), "public/images/avatar.jpg"));
  const src = `data:image/jpeg;base64,${avatar.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          background: "#252525",
          color: "#f2eee6",
          padding: 64,
          position: "relative",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: -30,
            left: 40,
            fontSize: 250,
            fontWeight: 900,
            letterSpacing: -14,
            color: "#ff7a30",
            opacity: 0.22,
            display: "flex",
          }}
        >
          PORTFOLIO
        </div>
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "flex-end", flex: 1 }}>
          <div style={{ fontSize: 28, letterSpacing: 6, color: "#ff7a30", display: "flex" }}>SOFTWARE ENGINEER · GRÜNDER</div>
          <div style={{ fontSize: 104, fontWeight: 800, letterSpacing: -5, lineHeight: 1, marginTop: 18, display: "flex", flexDirection: "column" }}>
            <span>JAN</span>
            <span>EGGENBERGER</span>
          </div>
          <div style={{ fontSize: 28, color: "rgba(242,238,230,0.6)", marginTop: 26, display: "flex" }}>
            HA MEIRA · CVolution · HelvetiBill · Offload Studios · Morrow · Keeps
          </div>
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={src}
          alt=""
          width={330}
          height={400}
          style={{ position: "absolute", right: 64, top: 64, borderRadius: 44, objectFit: "cover", border: "2px solid rgba(242,238,230,0.2)" }}
        />
      </div>
    ),
    size
  );
}
