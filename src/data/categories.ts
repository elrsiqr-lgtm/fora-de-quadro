import type { Category } from "./types";

export const categories: Category[] = [
  {
    slug: "autores",
    name: "Autores e criadores",
    short: "Autores",
    scope: "Diretores, roteiristas e outros criadores",
    intro:
      "Obras inteiras como um único gesto. Aqui seguimos uma assinatura de filme em filme: as obsessões que voltam, as formas que se transformam e o que uma filmografia diz quando lida de uma vez.",
  },
  {
    slug: "movimentos",
    name: "Movimentos e escolas",
    short: "Movimentos",
    scope: "Correntes, escolas e períodos",
    intro:
      "Às vezes o cinema muda em grupo. Movimentos nascem de uma geração, de um país, de uma crise ou de uma revista, e deixam regras que o resto do cinema passa décadas aprendendo e quebrando.",
  },
  {
    slug: "temas",
    name: "Temas e ideias",
    short: "Temas",
    scope: "Questões filosóficas, psicológicas e sociais",
    intro:
      "Memória, solidão, controle, desejo. Trilhas que atravessam épocas e países perseguindo uma pergunta, e mostram como cada filme responde a ela com as ferramentas do seu tempo.",
  },
  {
    slug: "linguagem",
    name: "Linguagem e estética",
    short: "Linguagem",
    scope: "Forma, narrativa e recursos audiovisuais",
    intro:
      "Como um filme diz o que diz. Montagem, tempo, ponto de vista, luz: trilhas para perceber as escolhas de forma que costumam passar despercebidas na primeira sessão.",
  },
  {
    slug: "contextos",
    name: "História e contextos",
    short: "Contextos",
    scope: "Relações entre cinema, época e sociedade",
    intro:
      "Filmes respiram o ar do seu tempo. Estas trilhas leem obras ao lado da história que as cercava: medos, guerras, censura, tecnologia e mudanças de costume.",
  },
  {
    slug: "conexoes",
    name: "Conexões e influências",
    short: "Conexões",
    scope: "Diálogos, heranças e transformações",
    intro:
      "Nenhum filme nasce sozinho. Aqui o foco são as pontes: heranças visuais, citações, respostas, exílios e reencontros entre obras separadas por décadas ou oceanos.",
  },
];

export const categoryBySlug = Object.fromEntries(categories.map((c) => [c.slug, c]));
