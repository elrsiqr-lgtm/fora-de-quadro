import type { Concept } from "./types";

export const concepts: Concept[] = [
  { slug: "expressionismo-alemao", name: "Expressionismo alemão", kind: "Movimento", summary: "Cinema da Alemanha de Weimar (c. 1919–1931) que deformava cenários, luz e atuação para exteriorizar estados interiores: medo, loucura, culpa." },
  { slug: "film-noir", name: "Film noir", kind: "Movimento", summary: "Nome dado por críticos franceses aos policiais americanos dos anos 1940 e 50: sombras duras, narradores fatalistas, cidades noturnas e personagens moralmente ambíguos." },
  { slug: "nouvelle-vague", name: "Nouvelle Vague", kind: "Movimento", summary: "Geração de cineastas franceses do fim dos anos 1950, muitos vindos da crítica, que filmou nas ruas, com equipes leves e liberdade diante das regras clássicas." },
  { slug: "surrealismo", name: "Surrealismo", kind: "Movimento", summary: "Movimento artístico que buscava a lógica do sonho e do inconsciente. No cinema, sua herança aparece em imagens que fazem sentido antes de serem explicadas." },
  { slug: "sonho", name: "Sonho e inconsciente", kind: "Tema", summary: "Filmes que adotam a lógica do sonho: tempo elástico, identidades trocadas, espaços impossíveis." },
  { slug: "duplo", name: "O duplo e a identidade", kind: "Tema", summary: "Personagens que se dividem, se espelham ou trocam de lugar. Uma forma de perguntar o que, afinal, nos torna quem somos." },
  { slug: "memoria", name: "Memória", kind: "Tema", summary: "Como o cinema representa lembrar e esquecer, e como a própria montagem se parece com o funcionamento da memória." },
  { slug: "solidao", name: "Solidão e vastidão", kind: "Tema", summary: "O indivíduo diante do imenso, seja o espaço sideral, a cidade ou o silêncio de outra pessoa." },
  { slug: "amor-contido", name: "Amor contido", kind: "Tema", summary: "Romances feitos do que não se diz: gestos interrompidos, encontros com hora marcada para acabar." },
  { slug: "controle-social", name: "Controle e paranoia", kind: "Tema", summary: "Medo de ser vigiado, manipulado ou substituído, um tema que floresce em épocas de tensão política." },
  { slug: "narrativa-nao-linear", name: "Narrativa não linear", kind: "Linguagem", summary: "Histórias contadas fora da ordem cronológica, por vários pontos de vista ou em fragmentos que o espectador precisa montar." },
  { slug: "plano-sequencia", name: "Plano-sequência", kind: "Linguagem", summary: "Cena filmada em um único plano contínuo, sem cortes, que faz o espectador sentir o tempo real da ação." },
  { slug: "claro-escuro", name: "Claro-escuro", kind: "Linguagem", summary: "Iluminação de alto contraste, com sombras profundas, herdada da pintura e radicalizada pelo expressionismo e pelo noir." },
  { slug: "ficcao-cientifica", name: "Ficção científica", kind: "Linguagem", summary: "Gênero que usa ciência e futuro para falar do presente: medos, desejos e limites humanos." },
  { slug: "guerra-fria", name: "Guerra Fria", kind: "Contexto", summary: "Disputa entre Estados Unidos e União Soviética (1947–1991) que alimentou no cinema a paranoia nuclear, a espionagem e o medo do inimigo interno." },
  { slug: "republica-de-weimar", name: "República de Weimar", kind: "Contexto", summary: "A Alemanha entre 1918 e 1933: derrota na guerra, crise econômica e uma explosão de experimentação artística, antes da chegada do nazismo." },
];

export const conceptBySlug = Object.fromEntries(concepts.map((c) => [c.slug, c]));
