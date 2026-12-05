"use client";

import Link from "next/link";
import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";

// Biblioteca pessoal (UserTrail / UserFilm do PRD). Por enquanto fica no
// localStorage do navegador: sem conta, sem coleta de dados, e o progresso
// continua lá no próximo acesso pelo mesmo aparelho.

export type FilmStatus = "quero" | "assistido";

export interface LibraryState {
  trails: Record<string, { savedAt: string; done: number[] }>; // done = índices de etapas concluídas
  films: Record<string, { status?: FilmStatus; favorite?: boolean }>;
  resources: string[];
}

const EMPTY: LibraryState = { trails: {}, films: {}, resources: [] };
const KEY = "fdq.biblioteca.v1";

interface Ctx {
  state: LibraryState;
  ready: boolean;
  toggleTrail(slug: string): void;
  toggleStage(slug: string, index: number): void;
  setFilmStatus(slug: string, status: FilmStatus | undefined): void;
  toggleFavorite(slug: string): void;
  toggleResource(slug: string): void;
}

const LibraryContext = createContext<Ctx | null>(null);

export function LibraryProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<LibraryState>(EMPTY);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) setState({ ...EMPTY, ...JSON.parse(raw) });
    } catch {}
    setReady(true);
  }, []);

  const update = useCallback((fn: (s: LibraryState) => LibraryState) => {
    setState((prev) => {
      const next = fn(prev);
      try { localStorage.setItem(KEY, JSON.stringify(next)); } catch {}
      return next;
    });
  }, []);

  const value = useMemo<Ctx>(() => ({
    state,
    ready,
    toggleTrail: (slug) => update((s) => {
      const trails = { ...s.trails };
      if (trails[slug]) delete trails[slug];
      else trails[slug] = { savedAt: new Date().toISOString(), done: [] };
      return { ...s, trails };
    }),
    toggleStage: (slug, index) => update((s) => {
      const cur = s.trails[slug] ?? { savedAt: new Date().toISOString(), done: [] };
      const done = cur.done.includes(index) ? cur.done.filter((i) => i !== index) : [...cur.done, index].sort((a, b) => a - b);
      return { ...s, trails: { ...s.trails, [slug]: { ...cur, done } } };
    }),
    setFilmStatus: (slug, status) => update((s) => ({ ...s, films: { ...s.films, [slug]: { ...s.films[slug], status } } })),
    toggleFavorite: (slug) => update((s) => ({ ...s, films: { ...s.films, [slug]: { ...s.films[slug], favorite: !s.films[slug]?.favorite } } })),
    toggleResource: (slug) => update((s) => ({ ...s, resources: s.resources.includes(slug) ? s.resources.filter((r) => r !== slug) : [...s.resources, slug] })),
  }), [state, ready, update]);

  return <LibraryContext.Provider value={value}>{children}</LibraryContext.Provider>;
}

export function useLibrary() {
  const ctx = useContext(LibraryContext);
  if (!ctx) throw new Error("useLibrary fora do LibraryProvider");
  return ctx;
}

export function SaveTrailButton({ slug, className = "" }: { slug: string; className?: string }) {
  const { state, toggleTrail, ready } = useLibrary();
  const saved = !!state.trails[slug];
  return (
    <button type="button" className={`btn ${saved ? "btn-ghost is-on" : "btn-ghost"} ${className}`} onClick={() => toggleTrail(slug)} aria-pressed={saved} disabled={!ready}>
      <BookmarkIcon filled={saved} /> {saved ? "Salva na biblioteca" : "Salvar trilha"}
    </button>
  );
}

export function StageDoneButton({ slug, index }: { slug: string; index: number }) {
  const { state, toggleStage, ready } = useLibrary();
  const done = !!state.trails[slug]?.done.includes(index);
  return (
    <button type="button" className={`btn ${done ? "btn-ghost is-on" : "btn-primary"}`} onClick={() => toggleStage(slug, index)} aria-pressed={done} disabled={!ready}>
      {done ? "✓ Etapa concluída" : "Marcar etapa como concluída"}
    </button>
  );
}

export function TrailProgress({ slug, total, compact = false }: { slug: string; total: number; compact?: boolean }) {
  const { state } = useLibrary();
  const done = state.trails[slug]?.done.length ?? 0;
  if (!state.trails[slug] && compact) return null;
  const pct = Math.round((done / total) * 100);
  return (
    <div className="progress" aria-label={`Progresso: ${done} de ${total} etapas`}>
      <div className="progress-bar"><span style={{ width: `${pct}%` }} /></div>
      <span className="mono small">{done}/{total} etapas</span>
    </div>
  );
}

export function StageCheck({ slug, index }: { slug: string; index: number }) {
  const { state } = useLibrary();
  const done = !!state.trails[slug]?.done.includes(index);
  return <span className={`stage-dot ${done ? "is-done" : ""}`} aria-label={done ? "concluída" : undefined}>{done ? "✓" : String(index + 1).padStart(2, "0")}</span>;
}

export function FilmActions({ slug }: { slug: string }) {
  const { state, setFilmStatus, toggleFavorite, ready } = useLibrary();
  const cur = state.films[slug] ?? {};
  return (
    <div className="film-actions" role="group" aria-label="Minha relação com o filme">
      <button type="button" className={`chip ${cur.status === "quero" ? "is-on" : ""}`} aria-pressed={cur.status === "quero"} disabled={!ready} onClick={() => setFilmStatus(slug, cur.status === "quero" ? undefined : "quero")}>Quero assistir</button>
      <button type="button" className={`chip ${cur.status === "assistido" ? "is-on" : ""}`} aria-pressed={cur.status === "assistido"} disabled={!ready} onClick={() => setFilmStatus(slug, cur.status === "assistido" ? undefined : "assistido")}>{cur.status === "assistido" ? "✓ Assistido" : "Marcar como assistido"}</button>
      <button type="button" className={`chip ${cur.favorite ? "is-on" : ""}`} aria-pressed={!!cur.favorite} disabled={!ready} onClick={() => toggleFavorite(slug)}>{cur.favorite ? "♥ Favorito" : "♡ Favoritar"}</button>
    </div>
  );
}

export function ResourceSave({ slug }: { slug: string }) {
  const { state, toggleResource, ready } = useLibrary();
  const on = state.resources.includes(slug);
  return (
    <button type="button" className={`icon-btn ${on ? "is-on" : ""}`} onClick={() => toggleResource(slug)} aria-pressed={on} disabled={!ready} title={on ? "Remover dos favoritos" : "Favoritar referência"}>
      <BookmarkIcon filled={on} />
      <span className="sr-only">{on ? "Remover referência dos favoritos" : "Favoritar referência"}</span>
    </button>
  );
}

export function BookmarkIcon({ filled = false }: { filled?: boolean }) {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true" fill={filled ? "currentColor" : "none"} stroke="currentColor" strokeWidth="1.6">
      <path d="M6 3h12v18l-6-4.5L6 21z" />
    </svg>
  );
}

export function StartTrailLink({ slug, total }: { slug: string; total: number }) {
  const { state } = useLibrary();
  const done = state.trails[slug]?.done ?? [];
  const next = Array.from({ length: total }, (_, i) => i).find((i) => !done.includes(i));
  const label = !done.length ? "Iniciar trilha" : next === undefined ? "Rever a trilha" : `Retomar · etapa ${next + 1}`;
  return (
    <Link href={`/trilhas/${slug}/etapas/${(next ?? 0) + 1}`} className="btn btn-primary">{label} <span aria-hidden="true">→</span></Link>
  );
}
