"use client";

import Link from "next/link";
import { useState } from "react";
import type { Relation } from "@/data/types";
import { NatureBadge } from "./ui";

type Row = Relation & { fromName: string; toName: string; fromHref: string; toHref: string; fromType: string; toType: string };

const natures = [
  { id: "", label: "Todas" },
  { id: "fato", label: "Fatos" },
  { id: "leitura", label: "Leituras curatoriais" },
  { id: "sugestao", label: "Sugestões" },
];

export function ConnectionsView({ rows }: { rows: Row[] }) {
  const [nature, setNature] = useState("");
  const list = rows.filter((r) => !nature || r.nature === nature);
  return (
    <div>
      <div className="seg" role="group" aria-label="Filtrar por natureza da relação">
        {natures.map((n) => (
          <button key={n.id} type="button" className={`chip ${nature === n.id ? "is-on" : ""}`} aria-pressed={nature === n.id} onClick={() => setNature(n.id)}>{n.label}</button>
        ))}
      </div>
      <p className="mono small muted" aria-live="polite">{list.length} conexões</p>
      <ul className="bridge-list">
        {list.map((r) => (
          <li key={r.id} className="bridge">
            <p className="bridge-line">
              <Link href={r.fromHref}><span className="mono small type">{r.fromType}</span>{r.fromName}</Link>
              <span className="bridge-label mono">{r.label}</span>
              <Link href={r.toHref}><span className="mono small type">{r.toType}</span>{r.toName}</Link>
            </p>
            <p>{r.why}</p>
            <p className="relation-foot"><NatureBadge nature={r.nature} />{r.source && <span className="mono small muted">Fonte: {r.source}</span>}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
