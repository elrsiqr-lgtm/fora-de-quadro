"use client";

import Link from "next/link";
import { filmBySlug } from "@/data/films";
import { trailBySlug } from "@/data/trails";
import { useLibrary } from "./library";
import { FilmCardClient } from "./FilmCardClient";
import { resourceBySlug } from "@/data/resources";

export function LibraryView() {
  const { state, ready, toggleTrail } = useLibrary();
  if (!ready) return <p className="muted">Carregando sua biblioteca…</p>;
  const trails = Object.entries(state.trails).map(([slug, v]) => ({ t: trailBySlug[slug], ...v })).filter((x) => x.t);
  const films = Object.entries(state.films).filter(([s]) => filmBySlug[s]);
  const want = films.filter(([, v]) => v.status === "quero").map(([s]) => filmBySlug[s]);
  const seen = films.filter(([, v]) => v.status === "assistido").map(([s]) => filmBySlug[s]);
  const fav = films.filter(([, v]) => v.favorite).map(([s]) => filmBySlug[s]);
  const refs = state.resources.map((r) => resourceBySlug[r]).filter(Boolean);
  const empty = !trails.length && !want.length && !seen.length && !fav.length && !refs.length;

  if (empty) {
    return (
      <div className="empty-lib paper">
        <p className="kicker">Biblioteca vazia</p>
        <h2>Comece por uma trilha.</h2>
        <p>Salve trilhas, marque filmes como assistidos e favorite referências. Tudo fica guardado neste navegador para você retomar depois, sem precisar de cadastro.</p>
        <Link href="/trilhas" className="btn btn-primary">Ver trilhas →</Link>
      </div>
    );
  }

  return (
    <div className="library">
      <section aria-labelledby="lib-trilhas" className="section">
        <div className="section-title"><h2 id="lib-trilhas">Trilhas salvas</h2><span className="rule" /></div>
        {trails.length ? (
          <ul className="lib-trails">
            {trails.map(({ t, done }) => {
              const total = t.stages.length;
              const next = t.stages.findIndex((_, i) => !done.includes(i));
              const pct = Math.round((done.length / total) * 100);
              return (
                <li key={t.slug} className="lib-trail">
                  <div>
                    <Link href={`/trilhas/${t.slug}`} className="lib-trail-title">{t.title}</Link>
                    <div className="progress"><div className="progress-bar"><span style={{ width: `${pct}%` }} /></div><span className="mono small">{done.length}/{total} etapas</span></div>
                  </div>
                  <div className="lib-trail-actions">
                    {next === -1 ? <span className="mono small accent">✓ Trilha concluída</span> : <Link className="btn btn-primary" href={`/trilhas/${t.slug}/etapas/${next + 1}`}>{done.length ? "Retomar" : "Começar"} · etapa {next + 1}</Link>}
                    <button type="button" className="link-muted small" onClick={() => toggleTrail(t.slug)}>Remover</button>
                  </div>
                </li>
              );
            })}
          </ul>
        ) : <p className="muted">Nenhuma trilha salva ainda.</p>}
      </section>
      {[["Quero assistir", want], ["Assistidos", seen], ["Filmes favoritos", fav]].map(([label, list]) => (
        (list as typeof want).length > 0 && (
          <section key={label as string} className="section" aria-label={label as string}>
            <div className="section-title"><h2>{label as string} <span className="mono small muted">({(list as typeof want).length})</span></h2><span className="rule" /></div>
            <div className="grid-6">{(list as typeof want).map((f) => <FilmCardClient key={f.slug} film={f} />)}</div>
          </section>
        )
      ))}
      {refs.length > 0 && (
        <section className="section" aria-labelledby="lib-refs">
          <div className="section-title"><h2 id="lib-refs">Referências favoritas</h2><span className="rule" /></div>
          <ul className="plain-list">{refs.map((r) => <li key={r.slug}><Link href={`/conexoes#ref-${r.slug}`}>{r.title}</Link> <span className="muted small">· {r.author}, {r.year}</span></li>)}</ul>
        </section>
      )}
    </div>
  );
}
