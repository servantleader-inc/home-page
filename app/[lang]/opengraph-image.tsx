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
          background: "#EDEEF0",
          color: "#10295A",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ fontSize: 44, fontWeight: 700 }}>Servant Leader</div>
          <div style={{ width: 56, height: 8, borderRadius: 4, background: "#B5352F" }} />
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div style={{ fontSize: 72, fontWeight: 700, lineHeight: 1.15 }}>We serve, therefore we lead.</div>
          <div style={{ fontSize: 30, color: "#3F5479" }}>In-house products · Software development · IT consulting</div>
        </div>
      </div>
    ),
    size,
  );
}
