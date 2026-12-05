import { categories, categoryBySlug } from "@/data/categories";
import { concepts, conceptBySlug } from "@/data/concepts";
import { films, filmBySlug } from "@/data/films";
import { people, personBySlug } from "@/data/people";
import { relations } from "@/data/relations";
import { resources, resourceBySlug } from "@/data/resources";
import { trails, trailBySlug } from "@/data/trails";
import type { EntityRef, EntityType, Film, Relation, Trail } from "@/data/types";

export { categories, categoryBySlug, concepts, conceptBySlug, films, filmBySlug, people, personBySlug, relations, resources, resourceBySlug, trails, trailBySlug };

export const typeLabel: Record<EntityType, string> = {
  film: "Filme",
  person: "Pessoa",
  concept: "Conceito",
  trail: "Trilha",
  resource: "Referência",
};

export const natureLabel = { fato: "Fato", leitura: "Leitura curatorial", sugestao: "Sugestão" } as const;

export function hrefOf(ref: EntityRef): string {
  switch (ref.type) {
    case "film": return `/filmes/${ref.slug}`;
    case "person": return `/pessoas/${ref.slug}`;
    case "concept": return `/conceitos/${ref.slug}`;
    case "trail": return `/trilhas/${ref.slug}`;
    case "resource": return `/conexoes#ref-${ref.slug}`;
  }
}

export function nameOf(ref: EntityRef): string {
  switch (ref.type) {
    case "film": return filmBySlug[ref.slug]?.title ?? ref.slug;
    case "person": return personBySlug[ref.slug]?.name ?? ref.slug;
    case "concept": return conceptBySlug[ref.slug]?.name ?? ref.slug;
    case "trail": return trailBySlug[ref.slug]?.title ?? ref.slug;
    case "resource": return resourceBySlug[ref.slug]?.title ?? ref.slug;
  }
}

const same = (a: EntityRef, b: EntityRef) => a.type === b.type && a.slug === b.slug;

/** Relações explícitas em que a entidade aparece, de qualquer lado. */
export function relationsOf(ref: EntityRef): { rel: Relation; other: EntityRef; outgoing: boolean }[] {
  return relations
    .filter((r) => same(r.from, ref) || same(r.to, ref))
    .map((r) => ({ rel: r, other: same(r.from, ref) ? r.to : r.from, outgoing: same(r.from, ref) }));
}

export function trailsWithFilm(slug: string): { trail: Trail; stage: number }[] {
  const out: { trail: Trail; stage: number }[] = [];
  for (const t of trails) {
    t.stages.forEach((s, i) => {
      if (s.films.includes(slug)) out.push({ trail: t, stage: i + 1 });
    });
  }
  return out;
}

export function filmsByPerson(slug: string): Film[] {
  return films.filter((f) => f.directors.includes(slug)).sort((a, b) => a.year - b.year);
}

export function filmsByConcept(slug: string): Film[] {
  return films.filter((f) => f.themes.includes(slug)).sort((a, b) => a.year - b.year);
}

export function trailsByConcept(slug: string): Trail[] {
  const fs = new Set(filmsByConcept(slug).map((f) => f.slug));
  return trails.filter((t) => t.stages.some((s) => s.films.some((x) => fs.has(x))));
}

export function trailFilms(t: Trail): Film[] {
  const seen = new Set<string>();
  const out: Film[] = [];
  for (const s of t.stages) for (const x of s.films) if (!seen.has(x)) { seen.add(x); out.push(filmBySlug[x]); }
  return out;
}

export const directorNames = (f: Film) => f.directors.map((d) => personBySlug[d]?.name ?? d).join(", ");

export function fmtHours(h: number) {
  return `${h} h`;
}

export function normalize(s: string) {
  return s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
}

export interface SearchHit { type: EntityType; slug: string; title: string; meta: string; href: string }

/** Índice de busca serializável, montado no servidor e enviado ao cliente. */
export function buildSearchIndex(): (SearchHit & { text: string })[] {
  const idx: (SearchHit & { text: string })[] = [];
  for (const t of trails) idx.push({ type: "trail", slug: t.slug, title: t.title, meta: `${categoryBySlug[t.category].short} · ${t.stages.length} etapas`, href: `/trilhas/${t.slug}`, text: normalize([t.title, t.dek, t.tags.join(" "), categoryBySlug[t.category].name].join(" ")) });
  for (const f of films) idx.push({ type: "film", slug: f.slug, title: f.title, meta: `${f.year} · ${directorNames(f)}`, href: `/filmes/${f.slug}`, text: normalize([f.title, f.originalTitle, f.year, directorNames(f), f.countries.join(" "), f.themes.map((x) => conceptBySlug[x]?.name).join(" ")].join(" ")) });
  for (const p of people) idx.push({ type: "person", slug: p.slug, title: p.name, meta: p.role, href: `/pessoas/${p.slug}`, text: normalize([p.name, p.role, p.country].join(" ")) });
  for (const c of concepts) idx.push({ type: "concept", slug: c.slug, title: c.name, meta: c.kind, href: `/conceitos/${c.slug}`, text: normalize([c.name, c.kind, c.summary].join(" ")) });
  return idx;
}

export const allCategories = categories;
