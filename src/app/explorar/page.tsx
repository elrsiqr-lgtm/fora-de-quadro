import type { Metadata } from "next";
import Link from "next/link";
import { ExploreView } from "@/components/ExploreView";
import { Kicker } from "@/components/ui";
import { categories, trails } from "@/lib/content";

export const metadata: Metadata = { title: "Explorar", description: "Catálogo de trilhas cinematográficas com filtros por categoria, nível, duração e tags." };

export default function ExplorarPage() {
  return (
    <div className="wrap page">
      <header className="page-head">
        <Kicker>Explorar</Kicker>
        <h1>Por onde você quer entrar?</h1>
        <p className="lede">As categorias são portas de entrada, não gavetas: uma trilha sobre um diretor também fala de linguagem, de época e de ideias.</p>
      </header>
      <ul className="cat-pills" aria-label="Categorias">
        {categories.map((c) => <li key={c.slug}><Link href={`/categorias/${c.slug}`} className="chip">{c.name}</Link></li>)}
      </ul>
      <ExploreView trails={trails} />
    </div>
  );
}
