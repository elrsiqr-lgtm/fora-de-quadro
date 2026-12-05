import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Breadcrumbs, FilmCard, Kicker, RelationList, SectionTitle } from "@/components/ui";
import { filmsByPerson, people, personBySlug } from "@/lib/content";

export function generateStaticParams() {
  return people.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const p = personBySlug[(await params).slug];
  return p ? { title: p.name, description: p.bio } : {};
}

export default async function PessoaPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = personBySlug[slug];
  if (!p) notFound();
  const fs = filmsByPerson(slug);
  return (
    <article className="wrap page">
      <Breadcrumbs items={[{ href: "/conexoes", label: "Conexões" }, { label: p.name }]} />
      <header className="page-head">
        <Kicker>{p.role}</Kicker>
        <h1>{p.name}</h1>
        <p className="mono small muted">{[p.born, p.country].filter(Boolean).join(" · ")}</p>
        <p className="lede">{p.bio}</p>
      </header>
      {fs.length > 0 && (
        <section className="section" aria-labelledby="filmografia">
          <SectionTitle><span id="filmografia">No arquivo</span></SectionTitle>
          <div className="grid-5">{fs.map((f) => <FilmCard key={f.slug} film={f} />)}</div>
        </section>
      )}
      <RelationList of={{ type: "person", slug }} />
    </article>
  );
}
