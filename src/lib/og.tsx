import fs from "node:fs";
import path from "node:path";
import { ImageResponse } from "next/og";

export const OG_SIZE = { width: 1200, height: 630 };

let logo: string | null = null;
const logoSrc = () =>
  (logo ??= `data:image/png;base64,${fs.readFileSync(path.join(process.cwd(), "public/images/Logo_house_affair_light.png")).toString("base64")}`);

/** Branded 1200x630 social card used for the site, area pages and every article. */
export function ogCard({ eyebrow, title, footer = "houseaffair.in · Palam Vihar, Gurugram · Since 2004" }: { eyebrow: string; title: string; footer?: string }) {
  const size = title.length > 80 ? 52 : title.length > 55 ? 60 : 70;
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: "linear-gradient(135deg, #15110e 0%, #2a211b 100%)", padding: "64px 72px", color: "white", fontFamily: "serif" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={logoSrc()} width={62} height={56} alt="" />
          <div style={{ fontSize: 30, letterSpacing: 6, fontWeight: 700 }}>HOUSE AFFAIR</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
          <div style={{ fontSize: 24, letterSpacing: 4, textTransform: "uppercase", color: "#d9a571", fontFamily: "sans-serif" }}>{eyebrow}</div>
          <div style={{ fontSize: size, lineHeight: 1.12, maxWidth: 1050 }}>{title}</div>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: 22, color: "rgba(255,255,255,0.65)", fontFamily: "sans-serif" }}>
          <div>{footer}</div>
          <div style={{ width: 120, height: 6, background: "#b9773d", borderRadius: 3 }} />
        </div>
      </div>
    ),
    OG_SIZE,
  );
}
