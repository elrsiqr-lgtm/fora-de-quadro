import type { Motif, Tone, Visual } from "@/data/types";

// Composições gráficas que fazem o papel dos stills enquanto o acervo de
// imagens licenciadas não existe (PRD §11, direitos autorais). Cada filme e
// trilha tem um tom da paleta e um motivo inspirado nos "elementos gráficos"
// do moodboard. A textura de película vem do filtro global #grain.

const palette: Record<Tone, { bg1: string; bg2: string; fg: string; line: string }> = {
  carvao: { bg1: "#0d0f0d", bg2: "#2d2c27", fg: "#E9E3D6", line: "#B79A67" },
  terracota: { bg1: "#2a0f0b", bg2: "#A64C3C", fg: "#140a08", line: "#E9E3D6" },
  ocre: { bg1: "#1d1a13", bg2: "#8c7550", fg: "#E9E3D6", line: "#171817" },
  papel: { bg1: "#cfc6b4", bg2: "#E9E3D6", fg: "#171817", line: "#A64C3C" },
};

function MotifShape({ motif, fg, line }: { motif: Motif; fg: string; line: string }) {
  switch (motif) {
    case "cortina":
      return (
        <g>
          {Array.from({ length: 14 }, (_, i) => (
            <path key={i} d={`M${i * 30 - 5} 0 Q${i * 30 + 10} 150 ${i * 30 - 5} 300`} stroke={fg} strokeOpacity={0.35} strokeWidth={8} fill="none" />
          ))}
          <rect x={170} y={60} width={60} height={240} fill={fg} opacity={0.55} />
          <ellipse cx={200} cy={150} rx={9} ry={11} fill={line} opacity={0.9} />
          <path d="M188 162 L212 162 L218 250 L182 250 Z" fill={line} opacity={0.9} />
        </g>
      );
    case "olho":
      return (
        <g>
          <path d="M40 150 Q200 40 360 150 Q200 260 40 150 Z" fill="none" stroke={fg} strokeWidth={3} opacity={0.8} />
          <circle cx={200} cy={150} r={58} fill={fg} opacity={0.18} />
          <circle cx={200} cy={150} r={58} fill="none" stroke={fg} strokeWidth={2} opacity={0.7} />
          <circle cx={200} cy={150} r={24} fill={fg} opacity={0.9} />
          <circle cx={214} cy={138} r={6} fill={line} />
        </g>
      );
    case "espiral": {
      const pts: string[] = [];
      for (let a = 0; a < Math.PI * 9; a += 0.08) {
        const r = 4 + a * 7.5;
        pts.push(`${(200 + r * Math.cos(a)).toFixed(1)},${(150 + r * Math.sin(a) * 0.82).toFixed(1)}`);
      }
      return (
        <g>
          <polyline points={pts.join(" ")} fill="none" stroke={fg} strokeWidth={2.2} opacity={0.75} />
          <circle cx={200} cy={150} r={5} fill={line} />
        </g>
      );
    }
    case "estrada":
      return (
        <g>
          <path d="M0 170 Q90 120 170 150 T400 130 L400 300 L0 300 Z" fill={fg} opacity={0.16} />
          <path d="M0 200 Q120 165 230 185 T400 175 L400 300 L0 300 Z" fill={fg} opacity={0.22} />
          <path d="M150 300 L196 175 L204 175 L250 300 Z" fill={fg} opacity={0.5} />
          {[0, 1, 2, 3].map((i) => (
            <rect key={i} x={199} y={190 + i * 26} width={2 + i} height={10 + i * 4} fill={line} opacity={0.9} />
          ))}
        </g>
      );
    case "estrelas":
      return (
        <g>
          {Array.from({ length: 70 }, (_, i) => {
            const x = (i * 97) % 400;
            const y = (i * 53) % 210;
            return <circle key={i} cx={x} cy={y} r={i % 7 === 0 ? 1.8 : 0.9} fill={fg} opacity={0.75} />;
          })}
          <circle cx={300} cy={330} r={190} fill={fg} opacity={0.14} />
          <circle cx={300} cy={330} r={190} fill="none" stroke={line} strokeWidth={2} opacity={0.7} />
          <path d="M110 80 L118 64 L126 80 L142 88 L126 96 L118 112 L110 96 L94 88 Z" fill={line} opacity={0.85} />
        </g>
      );
    case "silhueta":
      return (
        <g>
          <path d="M0 0 L150 90 L150 230 L0 300 Z" fill={fg} opacity={0.08} />
          <path d="M400 0 L250 90 L250 230 L400 300 Z" fill={fg} opacity={0.08} />
          <rect x={150} y={90} width={100} height={140} fill={line} opacity={0.35} />
          <circle cx={200} cy={150} r={8} fill={fg} opacity={0.9} />
          <path d="M190 160 Q200 156 210 160 L214 226 L186 226 Z" fill={fg} opacity={0.9} />
          <path d="M186 226 L120 300 L280 300 L214 226 Z" fill={fg} opacity={0.12} />
        </g>
      );
    case "cidade":
      return (
        <g>
          {[[20, 120, 40], [70, 70, 50], [130, 30, 36], [175, 90, 58], [240, 50, 40], [290, 110, 46], [345, 80, 40]].map(([x, y, w], i) => (
            <g key={i}>
              <rect x={x} y={y} width={w} height={300 - y} fill={fg} opacity={0.18 + (i % 3) * 0.1} />
              {Array.from({ length: Math.floor((300 - y) / 18) }, (_, j) => (
                <rect key={j} x={x + 6} y={y + 8 + j * 18} width={w - 12} height={2} fill={line} opacity={0.35} />
              ))}
            </g>
          ))}
          <line x1={0} y1={60} x2={400} y2={40} stroke={line} strokeWidth={1.5} opacity={0.5} />
        </g>
      );
    case "pelicula":
      return (
        <g>
          <rect x={60} y={-10} width={280} height={320} fill={fg} opacity={0.85} transform="rotate(-8 200 150)" />
          <g transform="rotate(-8 200 150)">
            {Array.from({ length: 12 }, (_, i) => (
              <g key={i}>
                <rect x={68} y={i * 28} width={14} height={14} rx={2} fill={line} opacity={0.6} />
                <rect x={318} y={i * 28} width={14} height={14} rx={2} fill={line} opacity={0.6} />
              </g>
            ))}
            <rect x={100} y={20} width={200} height={120} fill={line} opacity={0.25} />
            <rect x={100} y={160} width={200} height={120} fill={line} opacity={0.15} />
          </g>
        </g>
      );
    case "rosto":
      return (
        <g>
          <path d="M260 -20 L400 -20 L400 120 Z" fill={fg} opacity={0.12} />
          <path d="M300 -20 L400 -20 L400 60 Z" fill={fg} opacity={0.12} />
          <path d="M150 300 C150 230 120 210 130 160 C140 100 190 70 240 80 C280 90 300 120 296 150 L310 175 L296 182 L300 205 C296 222 270 226 255 228 L250 300 Z" fill={fg} opacity={0.82} />
          <path d="M296 150 L310 175 L296 182" fill="none" stroke={line} strokeWidth={2} opacity={0.6} />
        </g>
      );
    case "janela":
      return (
        <g>
          {Array.from({ length: 11 }, (_, i) => (
            <path key={i} d={`M-40 ${i * 34 - 40} L440 ${i * 34 + 60} L440 ${i * 34 + 76} L-40 ${i * 34 - 24} Z`} fill={fg} opacity={0.22} />
          ))}
          <circle cx={120} cy={170} r={14} fill={line} opacity={0.9} />
          <path d="M104 186 Q120 180 136 186 L146 300 L94 300 Z" fill={line} opacity={0.9} />
        </g>
      );
  }
}

export function Still({ visual, label, className = "", ratio = "4/3", src, eager = false }: { visual: Visual; label?: string; className?: string; ratio?: string; src?: string; eager?: boolean }) {
  const c = palette[visual.tone];
  if (src) {
    return (
      <div className={`still has-img ${className}`} style={{ aspectRatio: ratio }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={src} alt={label ?? ""} loading={eager ? "eager" : "lazy"} decoding="async" />
      </div>
    );
  }
  return (
    <div className={`still ${className}`} style={{ aspectRatio: ratio }} role="img" aria-label={label ?? "Composição gráfica"}>
      <svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <defs>
          <radialGradient id={`g-${visual.tone}`} cx="55%" cy="35%" r="85%">
            <stop offset="0%" stopColor={c.bg2} />
            <stop offset="100%" stopColor={c.bg1} />
          </radialGradient>
        </defs>
        <rect width="400" height="300" fill={`url(#g-${visual.tone})`} />
        <MotifShape motif={visual.motif} fg={c.fg} line={c.line} />
        <rect width="400" height="300" filter="url(#grain)" opacity="0.5" />
        <rect width="400" height="300" fill="url(#vignette)" />
      </svg>
    </div>
  );
}

export function SvgDefs() {
  return (
    <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true" focusable="false">
      <defs>
        <filter id="grain" x="0" y="0" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" stitchTiles="stitch" />
          <feColorMatrix type="matrix" values="0 0 0 0 0.5  0 0 0 0 0.5  0 0 0 0 0.5  0 0 0 0.55 0" />
        </filter>
        <radialGradient id="vignette" cx="50%" cy="50%" r="75%">
          <stop offset="60%" stopColor="#000" stopOpacity="0" />
          <stop offset="100%" stopColor="#000" stopOpacity="0.55" />
        </radialGradient>
      </defs>
    </svg>
  );
}
