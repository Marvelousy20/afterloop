import { ImageResponse } from "next/og";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "ResolvDeck — AI-powered after-sales operations";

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
          background: "#F8F7F4",
          color: "#282438",
          padding: 72,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div
            style={{
              width: 56,
              height: 56,
              borderRadius: 16,
              background: "#6554C0",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <svg width="36" height="36" viewBox="0 0 40 40" fill="none">
              <path
                d="M27.8 14.2a9.2 9.2 0 1 0 1.4 8.4"
                stroke="white"
                strokeWidth="2.4"
                strokeLinecap="round"
              />
              <path
                d="M27.6 11.6v5.4h-5.3"
                stroke="#E89B83"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M15.2 20.4 18 23.1l6.2-6.4"
                stroke="white"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
          <div style={{ display: "flex", fontSize: 28, color: "#6554C0", letterSpacing: 2 }}>
            RESOLVDECK
          </div>
        </div>
        <div style={{ display: "flex", fontSize: 68, lineHeight: 1.05, maxWidth: 920 }}>
          The sale is just the beginning.
        </div>
        <div style={{ display: "flex", color: "#625F70", fontSize: 28 }}>
          Warranty claims · returns · repairs · refunds
        </div>
      </div>
    ),
    size,
  );
}
