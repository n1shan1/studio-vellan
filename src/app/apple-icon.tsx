import { ImageResponse } from "next/og";

export const size = {
  width: 180,
  height: 180,
};
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#F4F1EA",
          color: "#181816",
          border: "8px solid #5D6352",
          fontFamily: "Georgia, serif",
          fontSize: 72,
          letterSpacing: "-0.04em",
        }}
      >
        SV
      </div>
    ),
    { ...size },
  );
}
