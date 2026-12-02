export const dynamic = "force-static";

import { ImageResponse } from "next/og";
import { profile } from "@/data/site";

export const size = { width: 32, height: 32 };
export const contentType = "image/png";

function initials(name: string) {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");
}

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          background: "#167567",
          color: "#ffffff",
          fontSize: 15,
          letterSpacing: "-0.04em",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontFamily: "Georgia",
        }}
      >
        {initials(profile.name)}
      </div>
    ),
    { ...size },
  );
}
