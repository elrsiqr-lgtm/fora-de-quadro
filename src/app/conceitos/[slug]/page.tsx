import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Breadcrumbs, FilmCard, Kicker, RelationList, SectionTitle, TrailCard } from "@/components/ui";
import { conceptBySlug, concepts, filmsByConcept, trailsByConcept } from "@/lib/content";

export function generateStaticParams() {
  return concepts.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const c = conceptBySlug[(await params).slug];
  return c ? { title: c.name, description: c.summary } : {};
}

export default async function ConceitoPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const c = conceptBySlug[slug];
  if (!c) notFound();
  const fs = filmsByConcept(slug);
  const ts = trailsByConcept(slug);
  return (
    <article className="wrap page">
      <Breadcrumbs items={[{ href: "/conexoes", label: "Conexões" }, { label: c.name }]} />
      <header className="page-head">
        <Kicker>{c.kind}</Kicker>
        <h1>{c.name}</h1>
        <p className="lede">{c.summary}</p>
      </header>
      <RelationList of={{ type: "concept", slug }} />
      {fs.length > 0 && (
        <section className="section" aria-labelledby="filmes-c">
          <SectionTitle><span id="filmes-c">Filmes ligados a este conceito</span></SectionTitle>
          <div className="grid-5">{fs.map((f) => <FilmCard key={f.slug} film={f} />)}</div>
        </section>
      )}
      {ts.length > 0 && (
        <section className="section" aria-labelledby="trilhas-c">
          <SectionTitle><span id="trilhas-c">Trilhas que passam por aqui</span></SectionTitle>
          <div className="grid-4">{ts.map((t) => <TrailCard key={t.slug} trail={t} />)}</div>
        </section>
      )}
    </article>
  );
}
