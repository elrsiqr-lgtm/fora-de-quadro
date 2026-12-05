"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import type { EntityType } from "@/data/types";

interface Item { type: EntityType; slug: string; title: string; meta: string; href: string; text: string }

const groups: { type: EntityType; label: string }[] = [
  { type: "trail", label: "Trilhas" },
  { type: "film", label: "Filmes" },
  { type: "person", label: "Pessoas" },
  { type: "concept", label: "Movimentos, temas e conceitos" },
];

const norm = (s: string) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().trim();

export function SearchView({ index }: { index: Item[] }) {
  const params = useSearchParams();
  const router = useRouter();
  const [q, setQ] = useState(params.get("q") ?? "");
  useEffect(() => setQ(params.get("q") ?? ""), [params]);

  const results = useMemo(() => {
    const terms = norm(q).split(/\s+/).filter(Boolean);
    if (!terms.length) return [];
    return index.filter((it) => terms.every((t) => it.text.includes(t) || norm(it.title).includes(t)));
  }, [q, index]);

  return (
    <div className="search">
      <form role="search" className="search-form" onSubmit={(e) => { e.preventDefault(); router.replace(`/busca?q=${encodeURIComponent(q)}`); }}>
        <label htmlFor="q" className="sr-only">Buscar</label>
        <input id="q" type="search" value={q} autoFocus onChange={(e) => setQ(e.target.value)} placeholder="Um filme, um diretor, um movimento, uma ideia…" />
        <button className="btn btn-primary" type="submit">Buscar</button>
      </form>
      {q.trim() && <p className="mono small muted" aria-live="polite">{results.length} {results.length === 1 ? "resultado" : "resultados"} para “{q.trim()}”</p>}
      {q.trim() && results.length === 0 && <p className="empty">Nada por aqui ainda. Tente o nome de um diretor, um movimento (noir, Nouvelle Vague) ou um tema (memória, espaço).</p>}
      {groups.map((g) => {
        const list = results.filter((r) => r.type === g.type);
        if (!list.length) return null;
        return (
          <section key={g.type} className="result-group" aria-labelledby={`g-${g.type}`}>
            <h2 id={`g-${g.type}`} className="h-small">{g.label} <span className="mono muted">({list.length})</span></h2>
            <ul>
              {list.map((r) => (
                <li key={r.href}><Link href={r.href}><span className="result-title">{r.title}</span><span className="mono small muted">{r.meta}</span></Link></li>
              ))}
            </ul>
          </section>
        );
      })}
    </div>
  );
}
