import type { Resource } from "./types";

export const resources: Resource[] = [
  { slug: "lynch-on-lynch", title: "Lynch on Lynch", author: "Chris Rodley (org.)", year: 1997, kind: "Entrevista", note: "Longas conversas com Lynch sobre cada filme, da pintura a Twin Peaks." },
  { slug: "em-aguas-profundas", title: "Em águas profundas", author: "David Lynch", year: 2006, kind: "Livro", note: "Pequenos textos de Lynch sobre criatividade, ideias e meditação." },
  { slug: "de-caligari-a-hitler", title: "De Caligari a Hitler", author: "Siegfried Kracauer", year: 1947, kind: "Livro", note: "Leitura clássica (e discutida) do cinema de Weimar como sintoma psicológico da Alemanha pré-nazista." },
  { slug: "a-tela-demoniaca", title: "A tela demoníaca", author: "Lotte H. Eisner", year: 1952, kind: "Livro", note: "Estudo fundamental sobre a luz, os cenários e as influências do expressionismo." },
  { slug: "hitchcock-truffaut", title: "Hitchcock/Truffaut", author: "François Truffaut", year: 1966, kind: "Entrevista", note: "O jovem crítico entrevista o mestre do suspense, filme a filme. Uma aula de linguagem." },
  { slug: "certa-tendencia", title: "Uma certa tendência do cinema francês", author: "François Truffaut", year: 1954, kind: "Ensaio", note: "Ataque ao cinema de qualidade francês publicado nos Cahiers du Cinéma, base da política dos autores." },
  { slug: "esculpir-o-tempo", title: "Esculpir o tempo", author: "Andrei Tarkovsky", year: 1986, kind: "Livro", note: "Reflexões de Tarkovsky sobre o cinema como arte do tempo." },
  { slug: "solaris-lem", title: "Solaris", author: "Stanisław Lem", year: 1961, kind: "Romance", note: "O romance que inspirou Tarkovsky, mais interessado no limite do conhecimento do que no drama pessoal." },
  { slug: "2001-clarke", title: "2001: Uma odisseia no espaço", author: "Arthur C. Clarke", year: 1968, kind: "Romance", note: "Escrito em paralelo ao filme, explica o que Kubrick prefere deixar em silêncio." },
  { slug: "notes-on-film-noir", title: "Notes on Film Noir", author: "Paul Schrader", year: 1972, kind: "Ensaio", note: "Ensaio curto e influente que organiza as origens e os períodos do noir, incluindo a herança alemã." },
  { slug: "panorama-noir", title: "Panorama du film noir américain", author: "Raymond Borde e Étienne Chaumeton", year: 1955, kind: "Livro", note: "Primeiro livro dedicado ao noir, escrito por críticos franceses." },
  { slug: "indenizacao-dupla", title: "Pacto de sangue (Double Indemnity)", author: "James M. Cain", year: 1943, kind: "Romance", note: "A novela policial adaptada por Wilder e Raymond Chandler." },
  { slug: "no-matagal", title: "Dentro do bosque e Rashomon", author: "Ryūnosuke Akutagawa", year: 1922, kind: "Conto", note: "Os dois contos que Kurosawa combinou: um dá o enredo, o outro dá o portão e o título." },
  { slug: "raising-kane", title: "Raising Kane", author: "Pauline Kael", year: 1971, kind: "Ensaio", note: "Ensaio polêmico sobre a autoria do roteiro de Cidadão Kane." },
  { slug: "memento-mori", title: "Memento Mori", author: "Jonathan Nolan", year: 2001, kind: "Conto", note: "O conto do irmão do diretor que deu origem a Amnésia." },
  { slug: "still-life", title: "Still Life", author: "Noël Coward", year: 1936, kind: "Peça", note: "A peça em um ato que Coward e Lean expandiram em Desencanto (Brief Encounter)." },
  { slug: "wkw-book", title: "WKW: The Cinema of Wong Kar Wai", author: "Wong Kar Wai e John Powers", year: 2016, kind: "Livro", note: "Conversas e imagens sobre o processo intuitivo do diretor." },
  { slug: "antes-do-por-do-sol", title: "Antes do pôr do sol", author: "Richard Linklater", year: 2004, kind: "Filme", note: "O reencontro, nove anos depois, em tempo quase real por Paris." },
  { slug: "varda-par-agnes", title: "Varda por Agnès", author: "Agnès Varda", year: 2019, kind: "Filme", note: "Último filme de Varda: uma aula sobre a própria obra." },
  { slug: "red-alert", title: "Red Alert", author: "Peter George", year: 1958, kind: "Romance", note: "O thriller sério que Kubrick transformou em sátira em Dr. Fantástico." },
  { slug: "manchurian-novel", title: "The Manchurian Candidate", author: "Richard Condon", year: 1959, kind: "Romance", note: "O romance de paranoia política que originou o filme de Frankenheimer." },
  { slug: "body-snatchers-novel", title: "The Body Snatchers", author: "Jack Finney", year: 1955, kind: "Romance", note: "O romance por trás de Vampiros de Almas, publicado em folhetim e depois em livro." },
];

export const resourceBySlug = Object.fromEntries(resources.map((r) => [r.slug, r]));
