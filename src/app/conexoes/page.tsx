import type { Metadata } from "next";
import Link from "next/link";
import { ConnectionsView } from "@/components/ConnectionsView";
import { ResourceItem } from "@/components/ResourceItem";
import { Kicker, SectionTitle } from "@/components/ui";
import { concepts, hrefOf, nameOf, people, relations, resources, typeLabel } from "@/lib/content";

export const metadata: Metadata = { title: "Conexões", description: "Relações entre filmes, autores, movimentos e ideias, cada uma com sua justificativa." };

export default function ConexoesPage() {
  const rows = relations.map((r) => ({ ...r, fromName: nameOf(r.from), toName: nameOf(r.to), fromHref: hrefOf(r.from), toHref: hrefOf(r.to), fromType: typeLabel[r.from.type], toType: typeLabel[r.to.type] }));
  const kinds = ["Movimento", "Tema", "Linguagem", "Contexto"] as const;
  return (
    <div className="wrap page">
      <header className="page-head">
        <Kicker>Conexões</Kicker>
        <h1>Nenhum filme nasce sozinho.</h1>
        <p className="lede">Cada ligação aqui tem uma justificativa curta e uma marca de natureza: <strong>fato</strong> documentado, <strong>leitura curatorial</strong> (uma interpretação defendida pela equipe) ou <strong>sugestão</strong> de percurso.</p>
      </header>
      <div className="conn-grid">
        <section aria-labelledby="todas"><h2 id="todas" className="sr-only">Todas as conexões</h2><ConnectionsView rows={rows} /></section>
        <aside className="conn-index">
          {kinds.map((k) => (
            <section key={k} aria-labelledby={`k-${k}`}>
              <h2 id={`k-${k}`} className="h-small">{k === "Movimento" ? "Movimentos" : k === "Tema" ? "Temas" : k === "Linguagem" ? "Linguagem" : "Contextos"}</h2>
              <ul>{concepts.filter((c) => c.kind === k).map((c) => <li key={c.slug}><Link href={`/conceitos/${c.slug}`}>{c.name}</Link></li>)}</ul>
            </section>
          ))}
          <section aria-labelledby="k-pessoas">
            <h2 id="k-pessoas" className="h-small">Pessoas</h2>
            <ul className="cols-2">{people.map((p) => <li key={p.slug}><Link href={`/pessoas/${p.slug}`}>{p.name}</Link></li>)}</ul>
          </section>
        </aside>
      </div>
      <section className="section" aria-labelledby="refs">
        <SectionTitle><span id="refs">Referências</span></SectionTitle>
        <ul className="resource-list grid-res">{resources.map((r) => <ResourceItem key={r.slug} slug={r.slug} />)}</ul>
      </section>
    </div>
  );
}
