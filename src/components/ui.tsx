import Link from "next/link";
import type { Film, Trail } from "@/data/types";
import { categoryBySlug, directorNames, hrefOf, nameOf, natureLabel, relationsOf, typeLabel } from "@/lib/content";
import type { EntityRef } from "@/data/types";
import { Still } from "./Still";
import { TrailProgress } from "./library";
import { imageFor } from "@/lib/images";

export function Logo({ size = "md" }: { size?: "sm" | "md" | "lg" }) {
  return (
    <span className={`logo logo-${size}`}>
      <span className="logo-frame" aria-hidden="true" />
      <span className="logo-l1">Fora de</span>
      <span className="logo-l2">Quadro</span>
    </span>
  );
}

export function SectionTitle({ children, href, linkLabel = "Ver todas", as: As = "h2" }: { children: React.ReactNode; href?: string; linkLabel?: string; as?: "h2" | "h3" }) {
  return (
    <div className="section-title">
      <As>{children}</As>
      <span className="rule" aria-hidden="true" />
      {href && <Link href={href} className="link-accent">{linkLabel} <span aria-hidden="true">→</span></Link>}
    </div>
  );
}

export function Kicker({ children }: { children: React.ReactNode }) {
  return <p className="kicker">{children}</p>;
}

export function TrailCard({ trail, size = "md" }: { trail: Trail; size?: "md" | "lg" }) {
  const cat = categoryBySlug[trail.category];
  return (
    <article className={`trail-card trail-card-${size}`}>
      <Link href={`/trilhas/${trail.slug}`} className="card-link">
        <Still visual={trail.visual} src={imageFor("trilhas", trail.slug)} label={`Capa da trilha ${trail.title}`} ratio={size === "lg" ? "16/10" : "4/3"} />
        <h3>{trail.title}</h3>
      </Link>
      <p className="meta"><span className="accent">{cat.short}</span> · {trail.stages.length} etapas · {trail.hours} h</p>
      {size === "lg" && <p className="dek">{trail.dek}</p>}
      <TrailProgress slug={trail.slug} total={trail.stages.length} compact />
    </article>
  );
}

export function FilmCard({ film, note }: { film: Film; note?: string }) {
  return (
    <article className="film-card">
      <Link href={`/filmes/${film.slug}`} className="card-link">
        <Still visual={film.visual} src={imageFor("filmes", film.slug)} label={`Cartaz de ${film.title}`} ratio="2/3" />
        <h3>{film.title}</h3>
      </Link>
      <p className="meta mono">{film.year} · {directorNames(film)}</p>
      {note && <p className="note">{note}</p>}
    </article>
  );
}

export function NatureBadge({ nature }: { nature: keyof typeof natureLabel }) {
  return <span className={`badge badge-${nature}`}>{natureLabel[nature]}</span>;
}

export function RelationList({ of, title = "Conexões" }: { of: EntityRef; title?: string }) {
  const rels = relationsOf(of);
  if (!rels.length) return null;
  return (
    <section className="relations" aria-labelledby={`rel-${of.slug}`}>
      <SectionTitle as="h2"><span id={`rel-${of.slug}`}>{title}</span></SectionTitle>
      <ul className="relation-list">
        {rels.map(({ rel, other, outgoing }) => (
          <li key={rel.id} className="relation">
            <div className="relation-head">
              <span className="mono small muted">{outgoing ? rel.label : `← ${rel.label}`}</span>
              <Link href={hrefOf(other)} className="relation-target">
                <span className="mono small type">{typeLabel[other.type]}</span>
                {nameOf(other)}
              </Link>
            </div>
            <p>{rel.why}</p>
            <p className="relation-foot"><NatureBadge nature={rel.nature} />{rel.source && <span className="mono small muted">Fonte: {rel.source}</span>}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function Breadcrumbs({ items }: { items: { href?: string; label: string }[] }) {
  return (
    <nav aria-label="Você está em" className="crumbs">
      <ol>
        {items.map((it, i) => (
          <li key={i}>{it.href ? <Link href={it.href}>{it.label}</Link> : <span aria-current="page">{it.label}</span>}</li>
        ))}
      </ol>
    </nav>
  );
}

// Ícones da seção "Como pensamos", redesenhados em vetor a partir da folha do
// Gemini (estrela com fotograma, três rolos, rolo com fita, fotograma com lupa).
export function Ornament({ kind }: { kind: "estrela" | "nos" | "moldura" | "rolo" }) {
  const common = { width: 44, height: 44, viewBox: "0 0 48 48", fill: "none", stroke: "currentColor", strokeWidth: 1.1, strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": true } as const;
  const reel = (cx: number, cy: number, r: number, holes: number, hr: number) => (
    <g key={`${cx}-${cy}`}>
      <circle cx={cx} cy={cy} r={r} />
      <circle cx={cx} cy={cy} r={r - 1.2} strokeWidth={0.6} strokeDasharray="0.6 1.1" />
      <circle cx={cx} cy={cy} r={hr * 0.7} />
      {Array.from({ length: holes }, (_, i) => {
        const a = (i / holes) * Math.PI * 2 - Math.PI / 2;
        return <circle key={i} cx={cx + Math.cos(a) * r * 0.55} cy={cy + Math.sin(a) * r * 0.55} r={hr} />;
      })}
    </g>
  );
  switch (kind) {
    case "estrela":
      return (
        <svg {...common}>
          <path d="M24 3 C24.8 16 27 21.2 45 24 C27 26.8 24.8 32 24 45 C23.2 32 21 26.8 3 24 C21 21.2 23.2 16 24 3 Z" />
          <rect x="21" y="21" width="6" height="6" />
          <rect x="22.4" y="22.4" width="3.2" height="3.2" strokeWidth={0.6} />
          <path d="M11 11 L14 14 M37 11 L34 14 M11 37 L14 34 M37 37 L34 34 M16 7.5 L17.2 10.5 M32 7.5 L30.8 10.5 M7.5 16 L10.5 17.2 M40.5 16 L37.5 17.2 M7.5 32 L10.5 30.8 M40.5 32 L37.5 30.8 M16 40.5 L17.2 37.5 M32 40.5 L30.8 37.5" strokeWidth={0.8} />
        </svg>
      );
    case "nos":
      return <svg {...common}>{reel(24, 15, 10.5, 5, 2)}{reel(16.5, 30, 10.5, 5, 2)}{reel(31.5, 30, 10.5, 5, 2)}</svg>;
    case "rolo":
      return (
        <svg {...common}>
          {reel(15, 26, 12, 7, 2.3)}
          <path d="M20 37.2 C27 39 30 31 35 28.5 S43 25 46.5 17" />
          <path d="M18.5 33.4 C25 34.8 28 27.5 33 25 S41 21.5 43.5 14" />
          <path d="M22.5 37.3 L21.8 33.9 M27 35.2 L25.8 32 M31.2 31.2 L29.6 28.4 M35.6 28.1 L33.6 25.4 M40 25.6 L37.8 23 M43.6 22 L41.6 19.2" strokeWidth={0.7} />
        </svg>
      );
    case "moldura":
      return (
        <svg {...common}>
          <rect x="5" y="7" width="27" height="31" rx="1" />
          <rect x="10.5" y="11" width="16" height="23" rx="1.2" />
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <g key={i} strokeWidth={0.7}>
              <rect x="6.6" y={9.4 + i * 4.6} width="2.4" height="2.6" rx="0.5" />
              <rect x="28" y={9.4 + i * 4.6} width="2.4" height="2.6" rx="0.5" />
            </g>
          ))}
          <circle cx="33" cy="31" r="7.5" fill="currentColor" fillOpacity={0.1} />
          <circle cx="33" cy="31" r="5.8" strokeWidth={0.6} />
          <path d="M38.4 36.4 L44.5 42.5" strokeWidth={2.4} />
        </svg>
      );
  }
}
