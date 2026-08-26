/**
 * El Radar — elemento firma de la landing.
 * Un radar SVG con barrido animado y 3 "blips": los 3 sectores del lead magnet.
 * Puro CSS/SVG, sin JS, respeta prefers-reduced-motion.
 */
export function Radar({ className = "", hideLabel = false }: { className?: string; hideLabel?: boolean }) {
  const blips = [
    { cx: 138, cy: 72, label: "Sector 1", cls: "" },
    { cx: 66, cy: 128, label: "Sector 2", cls: "b2" },
    { cx: 150, cy: 148, label: "Sector 3", cls: "b3" },
  ];

  return (
    <div
      className={`relative aspect-square ${className}`}
      role="img"
      aria-label="Radar con tres señales: los tres sectores donde Javier está invirtiendo"
    >
      {/* Barrido */}
      <div className="radar-sweep absolute inset-0 rounded-full" />

      <svg viewBox="0 0 200 200" className="absolute inset-0 h-full w-full">
        <defs>
          <radialGradient id="radarFill" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#00335f" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#0d1b26" stopOpacity="0.2" />
          </radialGradient>
        </defs>

        <circle cx="100" cy="100" r="98" fill="url(#radarFill)" />

        {/* Anillos */}
        {[98, 74, 50, 26].map((r) => (
          <circle
            key={r}
            cx="100"
            cy="100"
            r={r}
            fill="none"
            stroke="#f4efe6"
            strokeOpacity={r === 98 ? 0.35 : 0.14}
            strokeWidth={r === 98 ? 1.2 : 0.8}
          />
        ))}

        {/* Cruz */}
        <line x1="100" y1="2" x2="100" y2="198" stroke="#f4efe6" strokeOpacity="0.12" strokeWidth="0.8" />
        <line x1="2" y1="100" x2="198" y2="100" stroke="#f4efe6" strokeOpacity="0.12" strokeWidth="0.8" />
        <line x1="31" y1="31" x2="169" y2="169" stroke="#f4efe6" strokeOpacity="0.07" strokeWidth="0.8" />
        <line x1="169" y1="31" x2="31" y2="169" stroke="#f4efe6" strokeOpacity="0.07" strokeWidth="0.8" />

        {/* Marcas de grados */}
        {Array.from({ length: 36 }, (_, i) => {
          const a = (i * 10 * Math.PI) / 180;
          const long = i % 9 === 0;
          const r1 = long ? 90 : 94;
          return (
            <line
              key={i}
              x1={100 + r1 * Math.cos(a)}
              y1={100 + r1 * Math.sin(a)}
              x2={100 + 98 * Math.cos(a)}
              y2={100 + 98 * Math.sin(a)}
              stroke="#f4efe6"
              strokeOpacity={long ? 0.5 : 0.22}
              strokeWidth="0.8"
            />
          );
        })}

        {/* Blips: los 3 sectores */}
        {blips.map((b) => (
          <g key={b.label} style={{ transformBox: "fill-box" }}>
            <circle
              className={`blip-ring ${b.cls}`}
              cx={b.cx}
              cy={b.cy}
              r="6"
              fill="none"
              stroke="#fec701"
              strokeWidth="1"
              style={{ transformBox: "fill-box", transformOrigin: "center" }}
            />
            <circle
              className={`blip ${b.cls}`}
              cx={b.cx}
              cy={b.cy}
              r="3.2"
              fill="#fec701"
              style={{ transformBox: "fill-box", transformOrigin: "center" }}
            />
          </g>
        ))}

        {/* Centro */}
        <circle cx="100" cy="100" r="2.2" fill="#f4efe6" />
      </svg>

      {/* Etiqueta */}
      {!hideLabel && (
      <div className="absolute inset-x-0 bottom-[8%] flex justify-center">
        <span className="eyebrow rounded-full border border-yellow/40 bg-navy/80 px-3 py-1 text-yellow backdrop-blur">
          3 señales activas
        </span>
      </div>
      )}
    </div>
  );
}
