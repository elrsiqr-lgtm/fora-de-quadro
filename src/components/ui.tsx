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

export function Ornament({ kind }: { kind: "estrela" | "nos" | "moldura" | "rolo" }) {
  const common = { width: 40, height: 40, viewBox: "0 0 40 40", fill: "none", stroke: "currentColor", strokeWidth: 1.2, "aria-hidden": true } as const;
  switch (kind) {
    case "estrela":
      return <svg {...common}><path d="M20 2 L22 18 L38 20 L22 22 L20 38 L18 22 L2 20 L18 18 Z" /></svg>;
    case "nos":
      return <svg {...common}><circle cx="15" cy="15" r="9" /><circle cx="25" cy="15" r="9" /><circle cx="15" cy="25" r="9" /><circle cx="25" cy="25" r="9" /></svg>;
    case "moldura":
      return <svg {...common}><rect x="9" y="4" width="22" height="32" /><path d="M5 4v32M35 4v32" strokeDasharray="2 3" /></svg>;
    case "rolo":
      return <svg {...common}><circle cx="20" cy="20" r="16" /><circle cx="20" cy="20" r="3" />{[0, 72, 144, 216, 288].map((a) => <circle key={a} cx={20 + 9 * Math.cos((a * Math.PI) / 180)} cy={20 + 9 * Math.sin((a * Math.PI) / 180)} r="3.5" />)}</svg>;
  }
}
