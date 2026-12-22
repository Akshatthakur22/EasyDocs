import { ImageResponse } from "next/og";

export const alt = "EasyDocs: your design and your spreadsheet become one PDF per person";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const names = ["Ananya Rao", "Kabir Mehta", "Sara Thomas"];

export default function Image() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: "#f5f5f7", padding: 72, fontFamily: "sans-serif" }}>
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", width: 560 }}>
          <div style={{ fontSize: 30, color: "#1d1d1f", fontWeight: 600 }}>EasyDocs</div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ fontSize: 62, lineHeight: 1.08, color: "#1d1d1f", fontWeight: 600, letterSpacing: -1.5 }}>
              Your design and your spreadsheet. One PDF per person.
            </div>
            <div style={{ marginTop: 28, fontSize: 26, color: "#6e6e73" }}>Free and open source. Nothing leaves your browser.</div>
          </div>
        </div>
        <div style={{ display: "flex", position: "relative", flex: 1, marginLeft: 48 }}>
          {names.map((name, index) => (
            <div
              key={name}
              style={{
                position: "absolute",
                left: 40 + index * 36,
                top: 30 + index * 44,
                width: 380,
                height: 270,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                background: "#ffffff",
                border: "1px solid #d2d2d7",
                borderRadius: 6,
                boxShadow: "0 8px 24px rgba(0,0,0,0.08)",
              }}
            >
              <div style={{ fontSize: 13, color: "#86868b", letterSpacing: 2 }}>CERTIFICATE OF PARTICIPATION</div>
              <div style={{ marginTop: 22, fontSize: 34, color: "#1d1d1f", fontFamily: "serif" }}>{name}</div>
              <div style={{ marginTop: 14, width: 200, height: 1, background: "#d2d2d7" }} />
              <div style={{ marginTop: 14, fontSize: 14, color: "#6e6e73" }}>Tech Fest 2026</div>
            </div>
          ))}
        </div>
      </div>
    ),
    size,
  );
}
