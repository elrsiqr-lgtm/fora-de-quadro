import Form from "next/form";
import Link from "next/link";
import { Still } from "@/components/Still";
import { imageFor } from "@/lib/images";
import { NatureBadge, Ornament, SectionTitle, TrailCard } from "@/components/ui";
import { ContinueExploring } from "@/components/ContinueExploring";
import { categories, hrefOf, nameOf, relations, trails } from "@/lib/content";

export default function Home() {
  const featured = trails.filter((t) => t.featured);
  const fresh = trails.filter((t) => t.isNew);
  const highlights = ["r1", "r12", "r16"].map((id) => relations.find((r) => r.id === id)!);
  return (
    <>
      <section className="hero" aria-labelledby="hero-title">
        <div className="hero-main">
          <Still visual={{ tone: "ocre", motif: "estrada" }} src={imageFor("home", "hero")} eager className="hero-bg" ratio="auto" label="Carro antigo numa estrada entre montanhas ao entardecer" />
          <div className="hero-copy">
            <h1 id="hero-title">O cinema é maior<br />do que a tela.</h1>
            <p>Explore histórias, movimentos, ideias e conexões que transformam um filme em uma porta para outros universos.</p>
            <Link href="/explorar" className="btn btn-primary">Começar a explorar <span aria-hidden="true">→</span></Link>
          </div>
        </div>
        <div className="hero-side" aria-hidden="true">
          <Still visual={{ tone: "terracota", motif: "silhueta" }} src={imageFor("home", "lateral-1")} />
          <Still visual={{ tone: "carvao", motif: "cidade" }} src={imageFor("home", "lateral-2")} />
        </div>
        <aside className="hero-quote">
          <blockquote>“Um atlas para navegar pelas múltiplas possibilidades do cinema.”</blockquote>
          <span className="hero-quote-mark"><Ornament kind="rolo" /></span>
        </aside>
      </section>

      <section className="wrap section" aria-labelledby="destaques">
        <SectionTitle href="/trilhas"><span id="destaques">Trilhas em destaque</span></SectionTitle>
        <div className="grid-4 home-featured">
          {featured.map((t) => <TrailCard key={t.slug} trail={t} />)}
        </div>
      </section>

      <section className="wrap section search-band" aria-labelledby="busca-home">
        <h2 id="busca-home">O que você quer descobrir?</h2>
        <Form action="/busca" role="search" className="search-form">
          <label htmlFor="q-home" className="sr-only">Buscar filmes, pessoas, movimentos, temas e trilhas</label>
          <input id="q-home" name="q" type="search" placeholder="Um filme, um diretor, um movimento, uma ideia…" />
          <button className="btn btn-primary" type="submit">Buscar</button>
        </Form>
        <p className="muted small">Experimente: <Link href="/busca?q=noir">noir</Link>, <Link href="/busca?q=memória">memória</Link>, <Link href="/busca?q=Kubrick">Kubrick</Link>, <Link href="/busca?q=Weimar">Weimar</Link></p>
      </section>

      <section className="wrap section" aria-labelledby="categorias">
        <SectionTitle href="/explorar" linkLabel="Explorar tudo"><span id="categorias">Portas de entrada</span></SectionTitle>
        <ol className="cat-grid">
          {categories.map((c, i) => {
            const n = trails.filter((t) => t.category === c.slug).length;
            return (
              <li key={c.slug}>
                <Link href={`/categorias/${c.slug}`} className="cat-tile">
                  <span className="cat-num mono">{String(i + 1).padStart(2, "0")}</span>
                  <span className="cat-name">{c.name}</span>
                  <span className="cat-scope">{c.scope}</span>
                  <span className="mono small accent">{n} {n === 1 ? "trilha" : "trilhas"}</span>
                </Link>
              </li>
            );
          })}
        </ol>
      </section>

      <section className="manifesto" aria-labelledby="manifesto">
        <div className="wrap manifesto-inner">
          <div>
            <p className="kicker">Manifesto</p>
            <h2 id="manifesto"><em>Explorar o cinema é descobrir tudo o que existe além do filme.</em></h2>
          </div>
          <ul className="principles">
            <li><Ornament kind="estrela" /><strong>Curadoria antes de volume.</strong> Poucas trilhas, bem construídas.</li>
            <li><Ornament kind="nos" /><strong>Contexto antes de recomendação.</strong> Por que uma obra importa e com o que ela conversa.</li>
            <li><Ornament kind="moldura" /><strong>Conexões verificáveis.</strong> Separamos fato, leitura curatorial e sugestão.</li>
          </ul>
        </div>
      </section>

      <ContinueExploring />

      <section className="wrap section" aria-labelledby="novidades">
        <SectionTitle href="/trilhas"><span id="novidades">Novidades</span></SectionTitle>
        <div className="grid-3">
          {fresh.map((t) => <TrailCard key={t.slug} trail={t} size="lg" />)}
        </div>
      </section>

      <section className="wrap section" aria-labelledby="pontes">
        <SectionTitle href="/conexoes" linkLabel="Ver conexões"><span id="pontes">Pontes entre filmes</span></SectionTitle>
        <ul className="bridge-list">
          {highlights.map((r) => (
            <li key={r.id} className="bridge">
              <p className="bridge-line">
                <Link href={hrefOf(r.from)}>{nameOf(r.from)}</Link>
                <span className="bridge-label mono">{r.label}</span>
                <Link href={hrefOf(r.to)}>{nameOf(r.to)}</Link>
              </p>
              <p>{r.why}</p>
              <NatureBadge nature={r.nature} />
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
