import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Still } from "@/components/Still";
import { imageFor } from "@/lib/images";
import { FilmActions } from "@/components/library";
import { Breadcrumbs, RelationList, SectionTitle } from "@/components/ui";
import { conceptBySlug, filmBySlug, films, personBySlug, trailsWithFilm } from "@/lib/content";

export function generateStaticParams() {
  return films.map((f) => ({ slug: f.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const f = filmBySlug[(await params).slug];
  return f ? { title: `${f.title} (${f.year})`, description: f.synopsis } : {};
}

export default async function FilmePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const f = filmBySlug[slug];
  if (!f) notFound();
  const inTrails = trailsWithFilm(f.slug);
  return (
    <article className="wrap page film">
      <Breadcrumbs items={[{ href: "/filmes", label: "Filmes" }, { label: f.title }]} />
      <div className="film-top">
        <Still visual={f.visual} src={imageFor("filmes", f.slug)} eager ratio="2/3" className="film-poster" label={`Cartaz de ${f.title}`} />
        <div className="film-head">
          <p className="kicker">Ficha de filme</p>
          <h1>{f.title}</h1>
          {f.originalTitle !== f.title && <p className="original"><em>{f.originalTitle}</em></p>}
          <dl className="facts mono">
            <div><dt>Ano</dt><dd>{f.year}</dd></div>
            <div><dt>Direção</dt><dd>{f.directors.map((d, i) => <span key={d}>{i > 0 && ", "}<Link href={`/pessoas/${d}`}>{personBySlug[d].name}</Link></span>)}</dd></div>
            <div><dt>País</dt><dd>{f.countries.join(" / ")}</dd></div>
            {f.runtime && <div><dt>Duração</dt><dd>{f.runtime} min</dd></div>}
          </dl>
          <FilmActions slug={f.slug} />
          <p className="prose-lead">{f.synopsis}</p>
        </div>
      </div>

      <div className="film-body">
        <section aria-labelledby="ctx">
          <h2 id="ctx" className="h-chapter"><span className="mono">01</span> Contexto</h2>
          <p>{f.context}</p>
        </section>
        <section aria-labelledby="ling">
          <h2 id="ling" className="h-chapter"><span className="mono">02</span> Linguagem</h2>
          <p>{f.language}</p>
        </section>
        <section aria-labelledby="temas">
          <h2 id="temas" className="h-chapter"><span className="mono">03</span> Temas e conceitos</h2>
          <ul className="tags">{f.themes.map((c) => <li key={c}><Link className="chip" href={`/conceitos/${c}`}>{conceptBySlug[c].name}</Link></li>)}</ul>
        </section>
      </div>

      <RelationList of={{ type: "film", slug: f.slug }} />

      {inTrails.length > 0 && (
        <section aria-labelledby="nas-trilhas" className="section">
          <SectionTitle><span id="nas-trilhas">Nas trilhas</span></SectionTitle>
          <ul className="in-trails">
            {inTrails.map(({ trail, stage }) => (
              <li key={`${trail.slug}-${stage}`}>
                <Link href={`/trilhas/${trail.slug}/etapas/${stage}`}>
                  <span className="mono small accent">Etapa {stage} de {trail.stages.length}</span>
                  <span className="in-trail-title">{trail.title}</span>
                  <span className="muted small">{trail.stages[stage - 1].title}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}
      <p className="editorial mono small muted">{imageFor("filmes", f.slug) ? "Cartaz: TMDB." : "Cartaz indisponível: composição gráfica do Fora de Quadro."} Dados conferidos pela equipe editorial.</p>
    </article>
  );
}
