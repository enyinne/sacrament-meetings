import { ImageResponse } from "next/og";

export const alt = "Sacrament Meeting Planner for Whitesand Ward";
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
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          flexDirection: "column",
          backgroundColor: "#f5f5e9",
          color: "#244b35",
          padding: "60px",
          textAlign: "center",
        }}
      >
        <div style={{ fontSize: 32, marginBottom: 24 }}>
          WHITESAND WARD
        </div>

        <div style={{ fontSize: 64, fontWeight: 700 }}>
          Sacrament Meeting Planner
        </div>

        <div style={{ fontSize: 28, marginTop: 24 }}>
          Plan and organize sacrament meetings.
        </div>
      </div>
    ),
    {
      ...size,
    },
  );
}