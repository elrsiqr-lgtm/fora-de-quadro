import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { StageDoneButton, TrailProgress } from "@/components/library";
import { Breadcrumbs, FilmCard } from "@/components/ui";
import { ResourceItem } from "@/components/ResourceItem";
import { filmBySlug, trailBySlug, trails } from "@/lib/content";

export function generateStaticParams() {
  return trails.flatMap((t) => t.stages.map((_, i) => ({ slug: t.slug, n: String(i + 1) })));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string; n: string }> }): Promise<Metadata> {
  const { slug, n } = await params;
  const t = trailBySlug[slug];
  const s = t?.stages[Number(n) - 1];
  return s ? { title: `${s.title} · ${t.title}`, description: s.context } : {};
}

export default async function EtapaPage({ params }: { params: Promise<{ slug: string; n: string }> }) {
  const { slug, n } = await params;
  const t = trailBySlug[slug];
  const i = Number(n) - 1;
  const s = t?.stages[i];
  if (!t || !s) notFound();
  const total = t.stages.length;
  const pad = (x: number) => String(x).padStart(2, "0");

  return (
    <article className="wrap page stage">
      <Breadcrumbs items={[{ href: "/trilhas", label: "Trilhas" }, { href: `/trilhas/${t.slug}`, label: t.title }, { label: `Etapa ${i + 1}` }]} />
      <header className="stage-head">
        <p className="stage-num mono"><span className="accent">{pad(i + 1)}</span> / {pad(total)}</p>
        <div>
          <p className="kicker"><Link href={`/trilhas/${t.slug}`}>{t.title}</Link></p>
          <h1>{s.title}</h1>
          <TrailProgress slug={t.slug} total={total} compact />
        </div>
      </header>

      <div className="stage-grid">
        <div className="stage-main">
          <section aria-labelledby="contexto">
            <h2 id="contexto" className="h-small">Contexto</h2>
            <p className="prose-lead">{s.context}</p>
          </section>

          <section aria-labelledby="obra">
            <h2 id="obra" className="h-small">{s.films.length > 1 ? "As obras" : "A obra"}</h2>
            <div className={s.films.length > 1 ? "stage-films multi" : "stage-films"}>
              {s.films.map((f) => <FilmCard key={f} film={filmBySlug[f]} />)}
              <div className="why">
                <p className="kicker">{s.films.length > 1 ? "Por que estes filmes" : "Por que este filme"}</p>
                <p>{s.why}</p>
                <p className="small">{s.films.map((f) => <Link key={f} className="link-accent" style={{ display: "block" }} href={`/filmes/${f}`}>{s.films.length > 1 ? `Ficha de ${filmBySlug[f].title} →` : "Abrir ficha completa →"}</Link>)}</p>
              </div>
            </div>
          </section>

          <section aria-labelledby="observe">
            <h2 id="observe" className="h-small">Para observar</h2>
            <ul className="observe">{s.observe.map((o) => <li key={o}>{o}</li>)}</ul>
          </section>

          <section className="paper reflect" aria-labelledby="reflita">
            <p className="kicker">Reflexão</p>
            <h2 id="reflita">Perguntas para levar</h2>
            <ul>{s.reflect.map((r) => <li key={r}>{r}</li>)}</ul>
            <p className="small muted-dark">Sem respostas certas. Volte a elas depois da sessão, ou depois da trilha inteira.</p>
          </section>
        </div>

        <aside className="stage-aside">
          {s.resources.length > 0 && (
            <section aria-labelledby="aprofunde">
              <h2 id="aprofunde" className="h-small">Aprofunde</h2>
              <ul className="resource-list compact">{s.resources.map((r) => <ResourceItem key={r} slug={r} />)}</ul>
            </section>
          )}
          <div className="stage-done">
            <StageDoneButton slug={t.slug} index={i} />
          </div>
        </aside>
      </div>

      {s.next && (
        <section className="stage-bridge" aria-labelledby="proximo">
          <p id="proximo" className="kicker">Próximo passo</p>
          <p>{s.next}</p>
        </section>
      )}

      <nav className="stage-nav" aria-label="Navegação entre etapas">
        {i > 0 ? <Link href={`/trilhas/${t.slug}/etapas/${i}`} className="stage-nav-prev"><span className="mono small muted">← Etapa {i}</span><span>{t.stages[i - 1].title}</span></Link> : <span />}
        {i < total - 1 ? (
          <Link href={`/trilhas/${t.slug}/etapas/${i + 2}`} className="stage-nav-next"><span className="mono small accent">Próximo passo · Etapa {i + 2} →</span><span>{t.stages[i + 1].title}</span></Link>
        ) : (
          <Link href={`/trilhas/${t.slug}#conclusao`} className="stage-nav-next"><span className="mono small accent">Próximo passo →</span><span>Conclusão da trilha</span></Link>
        )}
      </nav>
    </article>
  );
}
