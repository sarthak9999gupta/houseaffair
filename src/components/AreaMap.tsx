import Link from "next/link";
import Reveal from "./Reveal";

/*
 * Schematic (not to scale) map of House Affair's five neighbourhoods, the main roads,
 * the planned Gurugram Metro stations and key landmarks. Roads and the metro line
 * "draw" themselves when scrolled into view; each area is a link to its guide.
 */
const AREAS = [
  { href: "/areas/palam-vihar/", label: "Palam Vihar", d: "M250 150 L440 130 L470 250 L455 345 L270 360 L232 260 Z", lx: 300, ly: 330 },
  { href: "/areas/sector-1-gurugram/", label: "Sector 1", d: "M270 168 L355 160 L362 240 L276 248 Z", lx: 316, ly: 207 },
  { href: "/areas/sector-2-gurugram/", label: "Sector 2", d: "M372 158 L432 152 L450 240 L380 246 Z", lx: 411, ly: 200 },
  { href: "/areas/sector-22-gurugram/", label: "Sector 22", d: "M500 120 L640 108 L660 205 L520 222 Z", lx: 580, ly: 168 },
  { href: "/areas/sector-23-gurugram/", label: "Sector 23", d: "M492 250 L612 238 L628 346 L500 360 Z", lx: 560, ly: 302 },
];

export default function AreaMap({ className = "" }: { className?: string }) {
  return (
    <Reveal variant="fade" className={className}>
      <figure className="relative overflow-hidden rounded-2xl border border-line bg-cream">
        <svg viewBox="0 0 800 500" role="img" aria-labelledby="map-title map-desc" className="h-auto w-full">
          <title id="map-title">Schematic map of Palam Vihar, Sector 1, Sector 2, Sector 22 and Sector 23, Gurugram</title>
          <desc id="map-desc">
            Palam Vihar (including Sectors 1 and 2) sits near the Delhi border, with Sectors 22 and 23 to its east. The Dwarka Expressway runs to the west, the Old Delhi–Gurgaon Road and NH-48 to the east, and IGI Airport lies to the north-east. Planned Gurugram Metro stations include Palam Vihar Extension, Palam Vihar, Sector 23A and Sector 22.
          </desc>
          <defs>
            <pattern id="grid" width="32" height="32" patternUnits="userSpaceOnUse">
              <path d="M32 0H0V32" fill="none" stroke="#e7ded3" strokeWidth="1" />
            </pattern>
          </defs>
          <rect width="800" height="500" fill="url(#grid)" />

          {/* Delhi border */}
          <path d="M0 72 C200 60 420 86 800 58" fill="none" stroke="#8f5626" strokeWidth="2" strokeDasharray="2 8" />
          <text x="18" y="52" className="fill-copper-dark" fontSize="13" fontWeight="600" letterSpacing="2">DELHI BORDER · DWARKA · BIJWASAN</text>

          {/* Roads */}
          <g fill="none" strokeLinecap="round">
            <path className="draw-path" style={{ "--len": 520 } as React.CSSProperties} d="M168 30 C200 160 170 300 230 500" stroke="#1b1714" strokeOpacity=".75" strokeWidth="9" />
            <path className="draw-path" style={{ "--len": 520, "--d": "300ms" } as React.CSSProperties} d="M470 80 C500 220 560 360 620 500" stroke="#4a423b" strokeOpacity=".55" strokeWidth="5" />
            <path className="draw-path" style={{ "--len": 520, "--d": "500ms" } as React.CSSProperties} d="M760 30 C730 180 760 330 700 500" stroke="#1b1714" strokeOpacity=".75" strokeWidth="9" />
          </g>
          <text x="96" y="470" fontSize="12" fontWeight="600" className="fill-ink" transform="rotate(-78 96 470)">Dwarka Expressway (NH-248BB)</text>
          <text x="600" y="470" fontSize="12" fontWeight="600" className="fill-ink-soft" transform="rotate(-66 600 470)">Old Delhi–Gurgaon Rd</text>
          <text x="772" y="300" fontSize="12" fontWeight="600" className="fill-ink" transform="rotate(-88 772 300)">NH-48</text>

          {/* Areas */}
          {AREAS.map((a, i) => (
            <Link key={a.href} href={a.href} aria-label={`${a.label} area guide`} className="group">
              <path d={a.d} className={`transition-colors duration-300 ${i === 0 ? "fill-copper/10 group-hover:fill-copper/20" : "fill-white group-hover:fill-copper/25"}`} stroke="#b9773d" strokeWidth={i === 0 ? 2 : 1.5} strokeDasharray={i === 0 ? "6 5" : undefined} />
              <text x={a.lx} y={a.ly} textAnchor="middle" fontSize={i === 0 ? 17 : 14} fontWeight="700" className="fill-ink" style={{ fontFamily: "var(--font-fraunces)" }}>
                {a.label}
              </text>
            </Link>
          ))}

          {/* Planned metro */}
          <path className="dash-march" d="M150 300 L240 290 L390 280 L500 330 L580 230 L700 160" fill="none" stroke="#b9773d" strokeWidth="4" strokeDasharray="10 7" strokeLinecap="round" />
          {[
            { x: 240, y: 290, l: "Palam Vihar Ext.", dy: 26 },
            { x: 390, y: 280, l: "Palam Vihar", dy: 26 },
            { x: 500, y: 330, l: "Sector 23A", dy: 26 },
            { x: 580, y: 230, l: "Sector 22", dy: 4, dx: 12, anchor: "start" as const },
          ].map((s: { x: number; y: number; l: string; dy: number; dx?: number; anchor?: "start" | "middle" | "end" }) => (
            <g key={s.l}>
              <circle cx={s.x} cy={s.y} r="7" fill="#fff" stroke="#b9773d" strokeWidth="3" />
              <text x={s.x + (s.dx ?? 0)} y={s.y + s.dy} textAnchor={s.anchor ?? "middle"} fontSize="11" fontWeight="600" className="fill-copper-dark">{s.l}</text>
            </g>
          ))}

          {/* Landmarks */}
          {[
            { x: 282, y: 268, l: "Vyapar Kendra" },
            { x: 445, y: 120, l: "Manipal Hospital" },
            { x: 548, y: 270, l: "Ansal Plaza" },
            { x: 610, y: 135, l: "HUDA Park" },
          ].map((m) => (
            <g key={m.l}>
              <circle cx={m.x} cy={m.y} r="4" className="fill-ink" />
              <text x={m.x + 8} y={m.y + 4} fontSize="11" className="fill-ink-soft">{m.l}</text>
            </g>
          ))}

          {/* House Affair office (Sector 2) */}
          <g>
            <circle cx="410" cy="225" r="9" className="pulse-dot fill-copper" />
            <circle cx="410" cy="225" r="7" className="fill-copper" stroke="#fff" strokeWidth="2" />
            <text x="410" y="263" textAnchor="middle" fontSize="11" fontWeight="700" className="fill-ink">House Affair</text>
          </g>

          {/* Airport */}
          <g className="float-slow">
            <circle cx="690" cy="32" r="16" className="fill-night" />
            <path d="M682 34 l16 -6 l-4 4 l3 6 l-3 1 l-4 -5 l-5 2 l1 3 l-2 1 z" fill="#d9a571" />
          </g>
          <text x="660" y="36" textAnchor="end" fontSize="12" fontWeight="600" className="fill-ink">IGI Airport · ~30 min</text>
        </svg>
        <figcaption className="flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-line bg-white px-5 py-3 text-xs text-muted">
          <span className="inline-flex items-center gap-2"><span className="h-0.5 w-6 border-t-2 border-dashed border-copper" />Planned Gurugram Metro (under construction)</span>
          <span className="inline-flex items-center gap-2"><span className="h-2 w-2 rounded-full bg-copper" />House Affair office</span>
          <span>Schematic, not to scale. Tap an area to open its guide.</span>
        </figcaption>
      </figure>
    </Reveal>
  );
}
