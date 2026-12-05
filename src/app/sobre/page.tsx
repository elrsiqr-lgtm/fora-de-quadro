import type { Metadata } from "next";
import Link from "next/link";
import { Kicker, Ornament } from "@/components/ui";

export const metadata: Metadata = { title: "Sobre", description: "O que é o Fora de Quadro e como fazemos curadoria." };

export default function SobrePage() {
  return (
    <div className="wrap page narrow">
      <header className="page-head">
        <Kicker>Sobre</Kicker>
        <h1>Um universo além da tela.</h1>
        <p className="lede">Fora de Quadro é uma publicação cultural interativa de curadoria cinematográfica. Queremos revelar o que existe por trás e ao redor de um filme, e transformar cada obra em ponto de partida para novas descobertas.</p>
      </header>
      <section className="prose">
        <h2>Como pensamos</h2>
        <ul className="principles light">
          <li><Ornament kind="estrela" /><strong>Curadoria antes de volume.</strong> Poucas trilhas bem construídas valem mais que um catálogo superficial.</li>
          <li><Ornament kind="nos" /><strong>Contexto antes de recomendação.</strong> Explicamos por que uma obra importa e com o que ela se relaciona.</li>
          <li><Ornament kind="rolo" /><strong>Exploração progressiva.</strong> Acolher quem está começando sem limitar quem já tem repertório.</li>
          <li><Ornament kind="moldura" /><strong>Conexões verificáveis.</strong> Toda relação diz se é fato, leitura curatorial ou sugestão.</li>
        </ul>
        <h2>Como uma trilha funciona</h2>
        <p>Toda trilha tem uma promessa clara e um percurso com começo, desenvolvimento e conclusão. Cada etapa traz contexto, o filme e o motivo de sua presença, pontos de observação, perguntas de reflexão (nunca uma prova), materiais para aprofundar e o próximo passo.</p>
        <h2>Imagens e direitos</h2>
        <p>Enquanto não temos um acervo de stills licenciados, usamos composições gráficas próprias inspiradas na linguagem de cada filme. Preferimos links e metadados a reproduzir conteúdo protegido.</p>
        <h2>O que vem depois</h2>
        <p><strong>Fase 1</strong>: base editorial e experiência de exploração, que você está vendo agora. <strong>Fase 2</strong>: exploração assistida por IA, trilhas personalizadas e mapa visual de conexões.</p>
        <p><Link href="/explorar" className="btn btn-primary">Começar a explorar →</Link></p>
      </section>
    </div>
  );
}
