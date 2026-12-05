import { ImageResponse } from "next/og";

export const alt = "Servant Leader";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export function generateStaticParams() {
  return [{ lang: "ja" }, { lang: "en" }];
}

// 日本語フォントを読み込まずに済むよう、画像内の文字は英語のみ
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
          background: "#0b1116",
          color: "#eef2f7",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
          <div
            style={{
              width: 88,
              height: 88,
              borderRadius: 20,
              background: "#65BBE9",
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              gap: 10,
              padding: "0 20px",
            }}
          >
            <div style={{ height: 9, width: 36, borderRadius: 5, background: "#fff" }} />
            <div style={{ height: 9, width: 36, borderRadius: 5, background: "#fff", marginLeft: 5 }} />
            <div style={{ height: 9, width: 36, borderRadius: 5, background: "#fff", marginLeft: 10 }} />
          </div>
          <div style={{ fontSize: 56, fontWeight: 700 }}>Servant Leader</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <div style={{ fontSize: 64, fontWeight: 700, lineHeight: 1.15 }}>
            We serve, therefore we lead.
          </div>
          <div style={{ fontSize: 30, color: "#a8dcf3" }}>
            In-house products · Software development · IT consulting
          </div>
        </div>
      </div>
    ),
    size,
  );
}
