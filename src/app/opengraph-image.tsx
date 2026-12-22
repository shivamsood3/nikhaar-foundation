import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const alt =
  "Nikhaar Foundation. Water should come to her. A stencil on a yellow wall of a girl carrying a bucket.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpengraphImage() {
  const [font, wall] = await Promise.all([
    readFile(join(process.cwd(), "assets/AnekLatin-Bold.ttf")),
    readFile(join(process.cwd(), "assets/og-wall.jpg"), "base64"),
  ]);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          background: "#f6c42c",
          color: "#14231b",
          fontFamily: "Anek",
        }}
      >
        <img
          alt=""
          src={`data:image/jpeg;base64,${wall}`}
          height={630}
          style={{ position: "absolute", right: 0, top: 0 }}
        />
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            padding: "56px 60px",
            width: 640,
          }}
        >
          <div style={{ fontSize: 36, letterSpacing: -1 }}>Nikhaar Foundation</div>
          <div style={{ fontSize: 104, lineHeight: 0.95, letterSpacing: -4 }}>
            Water should come to her.
          </div>
          <div style={{ fontSize: 28, lineHeight: 1.3 }}>
            Delhi. 80G and CSR-1 registered.
          </div>
        </div>
      </div>
    ),
    { ...size, fonts: [{ name: "Anek", data: font, weight: 700, style: "normal" }] },
  );
}
