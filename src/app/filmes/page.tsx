import type { Metadata } from "next";
import { FilmCard, Kicker } from "@/components/ui";
import { films } from "@/lib/content";

export const metadata: Metadata = { title: "Filmes", description: "Fichas de filmes com contexto, linguagem e relações." };

export default function FilmesPage() {
  const byDecade = new Map<number, typeof films>();
  for (const f of [...films].sort((a, b) => a.year - b.year)) {
    const d = Math.floor(f.year / 10) * 10;
    byDecade.set(d, [...(byDecade.get(d) ?? []), f]);
  }
  return (
    <div className="wrap page">
      <header className="page-head">
        <Kicker>Fichas de filmes</Kicker>
        <h1>O arquivo</h1>
        <p className="lede">Cada ficha reúne dados, contexto, leitura de linguagem e as relações que ligam o filme a outras obras, pessoas e ideias. Uma mesma ficha aparece em quantas trilhas fizer sentido.</p>
      </header>
      {Array.from(byDecade).map(([d, list]) => (
        <section key={d} className="decade" aria-labelledby={`d-${d}`}>
          <h2 id={`d-${d}`} className="decade-title mono">{d}s</h2>
          <div className="grid-5">{list.map((f) => <FilmCard key={f.slug} film={f} />)}</div>
        </section>
      ))}
    </div>
  );
}
