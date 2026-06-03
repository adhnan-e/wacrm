import { ImageResponse } from "next/og";

// Replaces the default Next.js favicon with the brand mark — Iqrah green.
// Next.js renders this at build time and auto-injects <link rel="icon"> into <head>.

export const runtime = "edge";
export const size = { width: 32, height: 32 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#008248", // Iqrah green
          borderRadius: 6,
        }}
      >
        <span style={{ color: 'white', fontSize: 20, fontWeight: 'bold' }}>I</span>
      </div>
    ),
    { ...size },
  );
}
