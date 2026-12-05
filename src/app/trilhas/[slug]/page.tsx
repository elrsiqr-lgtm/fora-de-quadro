import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Still } from "@/components/Still";
import { imageFor } from "@/lib/images";
import { SaveTrailButton, StageCheck, StartTrailLink, TrailProgress } from "@/components/library";
import { Breadcrumbs, FilmCard, SectionTitle, TrailCard } from "@/components/ui";
import { ResourceItem } from "@/components/ResourceItem";
import { categoryBySlug, directorNames, filmBySlug, trailBySlug, trails } from "@/lib/content";

export function generateStaticParams() {
  return trails.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const t = trailBySlug[(await params).slug];
  return t ? { title: t.title, description: t.dek } : {};
}

export default async function TrilhaPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const t = trailBySlug[slug];
  if (!t) notFound();
  const cat = categoryBySlug[t.category];
  const resSlugs = Array.from(new Set(t.stages.flatMap((s) => s.resources)));
  const filmsInTrail = t.stages.flatMap((s, i) => s.films.map((f) => ({ film: filmBySlug[f], why: s.why, stage: i + 1 })));

  return (
    <article className="trail">
      <header className="trail-hero">
        <Still visual={t.visual} src={imageFor("trilhas", t.slug)} eager className="trail-hero-bg" ratio="auto" label={`Capa da trilha ${t.title}`} />
        <div className="wrap trail-hero-inner">
          <Breadcrumbs items={[{ href: "/trilhas", label: "Trilhas" }, { href: `/categorias/${cat.slug}`, label: cat.name }, { label: t.title }]} />
          <p className="kicker"><Link href={`/categorias/${cat.slug}`}>{cat.name}</Link></p>
          <h1>{t.title}</h1>
          <p className="trail-dek">{t.dek}</p>
          <dl className="facts mono">
            <div><dt>Nível</dt><dd>{t.level}</dd></div>
            <div><dt>Duração estimada</dt><dd>{t.hours} h</dd></div>
            <div><dt>Etapas</dt><dd>{t.stages.length}</dd></div>
            <div><dt>Filmes</dt><dd>{new Set(t.stages.flatMap((s) => s.films)).size}</dd></div>
          </dl>
          <div className="actions">
            <StartTrailLink slug={t.slug} total={t.stages.length} />
            <SaveTrailButton slug={t.slug} />
          </div>
          <TrailProgress slug={t.slug} total={t.stages.length} compact />
        </div>
      </header>

      <div className="wrap trail-body">
        <section className="trail-intro" aria-labelledby="intro">
          <h2 id="intro" className="h-chapter"><span className="mono">00</span> Introdução</h2>
          <p className="prose-lead">{t.intro}</p>
          <div className="goal">
            <p className="kicker">O que você vai compreender</p>
            <p>{t.goal}</p>
          </div>
          <ul className="tags" aria-label="Tags">{t.tags.map((x) => <li key={x}><Link className="chip" href={`/busca?q=${encodeURIComponent(x)}`}>{x}</Link></li>)}</ul>
        </section>

        <section aria-labelledby="etapas">
          <SectionTitle><span id="etapas">Etapas</span></SectionTitle>
          <ol className="stage-list">
            {t.stages.map((s, i) => (
              <li key={i}>
                <Link href={`/trilhas/${t.slug}/etapas/${i + 1}`} className="stage-row">
                  <StageCheck slug={t.slug} index={i} />
                  <span className="stage-row-main">
                    <span className="stage-row-title">{s.title}</span>
                    <span className="mono small muted">{s.films.map((f) => `${filmBySlug[f].title} (${filmBySlug[f].year})`).join(" · ")}</span>
                  </span>
                  <span aria-hidden="true" className="accent">→</span>
                </Link>
              </li>
            ))}
          </ol>
        </section>

        <section aria-labelledby="filmes">
          <SectionTitle><span id="filmes">Os filmes e por que estão aqui</span></SectionTitle>
          <div className="grid-4">
            {filmsInTrail.map(({ film, why, stage }) => (
              <FilmCard key={`${film.slug}-${stage}`} film={film} note={`Etapa ${stage}. ${why}`} />
            ))}
          </div>
        </section>

        {resSlugs.length > 0 && (
          <section aria-labelledby="aprofundamento">
            <SectionTitle><span id="aprofundamento">Aprofundamento</span></SectionTitle>
            <ul className="resource-list">{resSlugs.map((r) => <ResourceItem key={r} slug={r} />)}</ul>
          </section>
        )}

        <section className="conclusion paper" aria-labelledby="conclusao">
          <p className="kicker">Conclusão</p>
          <h2 id="conclusao">Para onde ir depois</h2>
          <p>{t.conclusion}</p>
        </section>

        <section aria-labelledby="relacionadas">
          <SectionTitle><span id="relacionadas">Trilhas relacionadas</span></SectionTitle>
          <div className="grid-3">{t.related.map((r) => trailBySlug[r]).filter(Boolean).map((r) => <TrailCard key={r.slug} trail={r} />)}</div>
        </section>

        <p className="editorial mono small muted">Curadoria: {t.editorial.author} · Capa: ilustração criada para o Fora de Quadro · Revisado em {new Date(t.editorial.reviewed + "T12:00:00").toLocaleDateString("pt-BR")} · Diretores: {Array.from(new Set(t.stages.flatMap((s) => s.films).map((f) => directorNames(filmBySlug[f])))).join(", ")}</p>
      </div>
    </article>
  );
}
