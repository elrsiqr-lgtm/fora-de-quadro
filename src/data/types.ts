// Modelo de dados da Fase 1, seguindo a seção 10 do PRD.
// Todo o conteúdo editorial vive em arquivos tipados nesta pasta;
// as relações são reutilizáveis e nunca duplicadas em textos isolados.

export type CategorySlug =
  | "autores"
  | "movimentos"
  | "temas"
  | "linguagem"
  | "contextos"
  | "conexoes";

export interface Category {
  slug: CategorySlug;
  name: string;
  short: string;
  scope: string;
  intro: string;
}

export type Level = "Introdutório" | "Intermediário" | "Aprofundado";

export type Tone = "carvao" | "terracota" | "ocre" | "papel";
export type Motif =
  | "cortina"
  | "olho"
  | "espiral"
  | "estrada"
  | "estrelas"
  | "silhueta"
  | "cidade"
  | "pelicula"
  | "rosto"
  | "janela";

export interface Visual {
  tone: Tone;
  motif: Motif;
}

export interface Person {
  slug: string;
  name: string;
  role: string;
  born?: string;
  country: string;
  bio: string;
}

export interface Concept {
  slug: string;
  name: string;
  kind: "Movimento" | "Tema" | "Linguagem" | "Contexto";
  summary: string;
}

export interface Resource {
  slug: string;
  title: string;
  author: string;
  year: number;
  kind: "Livro" | "Ensaio" | "Entrevista" | "Filme" | "Conto" | "Romance" | "Peça";
  note: string;
}

export interface Film {
  slug: string;
  title: string;
  originalTitle: string;
  year: number;
  tmdb?: number; // id no TMDB, conferido pelo ano na hora de baixar o cartaz
  directors: string[]; // slugs de Person
  countries: string[];
  runtime?: number; // minutos
  synopsis: string;
  context: string;
  language: string; // leitura de linguagem/estética
  themes: string[]; // slugs de Concept
  visual: Visual;
}

export interface Stage {
  title: string;
  films: string[]; // slugs de Film
  context: string;
  why: string; // justificativa editorial da presença dos filmes
  observe: string[];
  reflect: string[];
  resources: string[]; // slugs de Resource
  next?: string; // ponte editorial para a etapa seguinte (o "próximo passo" do PRD)
}

export interface Trail {
  slug: string;
  title: string;
  category: CategorySlug;
  secondary: CategorySlug[];
  tags: string[];
  level: Level;
  hours: number;
  dek: string; // linha fina
  intro: string;
  goal: string;
  stages: Stage[];
  conclusion: string;
  related: string[]; // slugs de Trail
  featured?: boolean;
  isNew?: boolean;
  visual: Visual;
  editorial: { author: string; reviewed: string };
}

export type EntityType = "film" | "person" | "concept" | "trail" | "resource";

export interface EntityRef {
  type: EntityType;
  slug: string;
}

export type RelationNature = "fato" | "leitura" | "sugestao";

export interface Relation {
  id: string;
  from: EntityRef;
  to: EntityRef;
  label: string; // ex.: "influenciou", "dialoga com"
  nature: RelationNature;
  why: string; // justificativa curta (≤ 280 caracteres)
  source?: string;
}
