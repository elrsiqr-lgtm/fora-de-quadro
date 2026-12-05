import type { Metadata } from "next";
import { ExploreView } from "@/components/ExploreView";
import { Kicker } from "@/components/ui";
import { trails } from "@/lib/content";

export const metadata: Metadata = { title: "Trilhas", description: "Todas as trilhas do Fora de Quadro: percursos com começo, desenvolvimento e conclusão." };

export default function TrilhasPage() {
  return (
    <div className="wrap page">
      <header className="page-head">
        <Kicker>Trilhas cinematográficas</Kicker>
        <h1>Percursos, não listas.</h1>
        <p className="lede">Cada trilha tem uma promessa, etapas em sequência, filmes escolhidos com justificativa, perguntas abertas e caminhos para continuar.</p>
      </header>
      <ExploreView trails={trails} />
    </div>
  );
}
