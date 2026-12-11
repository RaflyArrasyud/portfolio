import { ImageResponse } from "next/og";

export const alt = "Rafly Arrasyid — Web Developer, Database & Data Analyst";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#090A0F",
          backgroundImage:
            "radial-gradient(circle at 80% 20%, rgba(59,130,246,0.22), transparent 52%), radial-gradient(circle at 18% 85%, rgba(16,185,129,0.14), transparent 48%)",
          padding: "64px 72px",
          color: "#FFFFFF",
          fontFamily: "sans-serif",
        }}
      >
        {/* Top Row: Brand & Status */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            width: "100%",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "18px" }}>
            <div
              style={{
                width: "56px",
                height: "56px",
                borderRadius: "14px",
                backgroundColor: "#FFFFFF",
                color: "#090A0F",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "24px",
                fontWeight: 800,
              }}
            >
              RA
            </div>
            <div style={{ display: "flex", flexDirection: "column" }}>
              <span
                style={{
                  fontSize: "14px",
                  letterSpacing: "0.28em",
                  color: "#94A3B8",
                  fontWeight: 700,
                }}
              >
                PORTFOLIO PASS
              </span>
              <span
                style={{
                  fontSize: "18px",
                  color: "#E2E8F0",
                  fontWeight: 600,
                }}
              >
                Universitas Gunadarma · S1 Sistem Informasi
              </span>
            </div>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "10px",
              border: "1px solid rgba(16,185,129,0.35)",
              backgroundColor: "rgba(16,185,129,0.12)",
              padding: "10px 20px",
              borderRadius: "999px",
              fontSize: "16px",
              fontWeight: 700,
              color: "#34D399",
            }}
          >
            OPEN TO WORK
          </div>
        </div>

        {/* Center Headline */}
        <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
          <div
            style={{
              fontSize: "76px",
              fontWeight: 800,
              letterSpacing: "-0.03em",
              lineHeight: 1.04,
            }}
          >
            RAFLY ARRASYID
          </div>
          <div
            style={{
              fontSize: "28px",
              color: "#CBD5E1",
              fontWeight: 500,
            }}
          >
            Web Developer · Database Specialist · Data Analyst · Administration
          </div>
        </div>

        {/* Bottom Tech Chips & Handle */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            width: "100%",
            borderTop: "1px solid rgba(255,255,255,0.12)",
            paddingTop: "28px",
          }}
        >
          <div style={{ display: "flex", gap: "12px" }}>
            {["Laravel", "React / Next.js", "MySQL", "Oracle SQL", "Excel Analytics"].map(
              (chip) => (
                <div
                  key={chip}
                  style={{
                    border: "1px solid rgba(255,255,255,0.16)",
                    backgroundColor: "rgba(255,255,255,0.06)",
                    borderRadius: "10px",
                    padding: "8px 16px",
                    fontSize: "16px",
                    fontWeight: 600,
                    color: "#E2E8F0",
                  }}
                >
                  {chip}
                </div>
              )
            )}
          </div>
          <div
            style={{
              fontSize: "18px",
              color: "#60A5FA",
              fontWeight: 600,
            }}
          >
            github.com/RaflyArrasyud
          </div>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
