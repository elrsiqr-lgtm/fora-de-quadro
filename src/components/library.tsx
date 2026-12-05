"use client";

import Link from "next/link";
import type { User } from "@supabase/supabase-js";
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import { accountsEnabled, siteUrl, supabase } from "@/lib/supabase";

// Biblioteca pessoal (UserTrail / UserFilm do PRD). Sem conta, fica no
// localStorage do navegador. Com conta (Supabase), o localStorage vira cache e
// a cópia de referência fica na tabela `bibliotecas`, sincronizada entre
// aparelhos. No primeiro login neste navegador, o que já estava salvo aqui é
// somado à conta.

export type FilmStatus = "quero" | "assistido";

export interface LibraryState {
  trails: Record<string, { savedAt: string; done: number[] }>; // done = índices de etapas concluídas
  films: Record<string, { status?: FilmStatus; favorite?: boolean }>;
  resources: string[];
}

export type SyncStatus = "local" | "carregando" | "sincronizando" | "sincronizado" | "erro";

const EMPTY: LibraryState = { trails: {}, films: {}, resources: [] };
const KEY = "fdq.biblioteca.v1";
const OWNER_KEY = "fdq.biblioteca.dono"; // id da conta dona do cache local
const PENDING_KEY = "fdq.biblioteca.pendente"; // mudanças ainda não enviadas

interface Ctx {
  state: LibraryState;
  ready: boolean;
  user: User | null;
  sync: SyncStatus;
  accounts: boolean;
  signInWithGoogle(): Promise<string | null>;
  signInWithEmail(email: string): Promise<string | null>;
  signOut(): Promise<void>;
  toggleTrail(slug: string): void;
  toggleStage(slug: string, index: number): void;
  setFilmStatus(slug: string, status: FilmStatus | undefined): void;
  toggleFavorite(slug: string): void;
  toggleResource(slug: string): void;
}

const LibraryContext = createContext<Ctx | null>(null);

function readLocal(): LibraryState {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) return normalize(JSON.parse(raw));
  } catch {}
  return EMPTY;
}

function writeLocal(s: LibraryState) {
  try { localStorage.setItem(KEY, JSON.stringify(s)); } catch {}
}

function normalize(x: unknown): LibraryState {
  const o = (x && typeof x === "object" ? x : {}) as Partial<LibraryState>;
  return {
    trails: o.trails && typeof o.trails === "object" ? o.trails : {},
    films: o.films && typeof o.films === "object" ? o.films : {},
    resources: Array.isArray(o.resources) ? o.resources : [],
  };
}

/** Soma duas bibliotecas sem perder nada: usada ao levar os dados locais para a conta. */
export function mergeLibraries(a: LibraryState, b: LibraryState): LibraryState {
  const trails = { ...a.trails };
  for (const [slug, t] of Object.entries(b.trails)) {
    const cur = trails[slug];
    trails[slug] = cur
      ? { savedAt: cur.savedAt < t.savedAt ? cur.savedAt : t.savedAt, done: [...new Set([...cur.done, ...t.done])].sort((x, y) => x - y) }
      : t;
  }
  const films = { ...a.films };
  for (const [slug, f] of Object.entries(b.films)) {
    const cur = films[slug] ?? {};
    const status = cur.status === "assistido" || f.status === "assistido" ? "assistido" : cur.status ?? f.status;
    films[slug] = { status, favorite: Boolean(cur.favorite || f.favorite) || undefined };
  }
  return { trails, films, resources: [...new Set([...a.resources, ...b.resources])] };
}

const same = (a: LibraryState, b: LibraryState) => JSON.stringify(a) === JSON.stringify(b);

export function LibraryProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<LibraryState>(EMPTY);
  const [ready, setReady] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [sync, setSync] = useState<SyncStatus>("local");
  const userRef = useRef<User | null>(null);
  const saveTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const latest = useRef<LibraryState>(EMPTY);

  const push = useCallback(async (s: LibraryState) => {
    const sb = supabase();
    const u = userRef.current;
    if (!sb || !u) return;
    setSync("sincronizando");
    const { error } = await sb.from("bibliotecas").upsert({ user_id: u.id, dados: s, atualizado_em: new Date().toISOString() });
    if (error) { setSync("erro"); return; }
    if (same(s, latest.current)) { try { localStorage.removeItem(PENDING_KEY); } catch {} }
    setSync("sincronizado");
  }, []);

  const flush = useCallback(async () => {
    if (saveTimer.current) { clearTimeout(saveTimer.current); saveTimer.current = null; }
    if (userRef.current && localStorage.getItem(PENDING_KEY)) await push(latest.current);
  }, [push]);

  const apply = useCallback((s: LibraryState) => {
    latest.current = s;
    writeLocal(s);
    setState(s);
  }, []);

  // Busca a biblioteca da conta e combina com o que está neste navegador.
  const pull = useCallback(async (u: User, firstLoad: boolean) => {
    const sb = supabase();
    if (!sb) return;
    if (firstLoad) setSync("carregando");
    const { data, error } = await sb.from("bibliotecas").select("dados").eq("user_id", u.id).maybeSingle();
    if (userRef.current?.id !== u.id) return;
    if (error) { setSync("erro"); return; }
    const remote = data ? normalize(data.dados) : null;
    const local = readLocal();
    const owner = localStorage.getItem(OWNER_KEY);
    const pending = Boolean(localStorage.getItem(PENDING_KEY));
    let result: LibraryState;
    if (owner === u.id) result = pending || !remote ? local : remote; // cache desta conta
    else if (owner) result = remote ?? EMPTY; // cache de outra conta: descarta
    else result = mergeLibraries(remote ?? EMPTY, local); // dados sem conta: leva para a conta
    try { localStorage.setItem(OWNER_KEY, u.id); } catch {}
    apply(result);
    if (!remote || !same(result, remote)) {
      try { localStorage.setItem(PENDING_KEY, "1"); } catch {}
      await push(result);
    } else setSync("sincronizado");
  }, [apply, push]);

  const clearLocal = useCallback(() => {
    try { [KEY, OWNER_KEY, PENDING_KEY].forEach((k) => localStorage.removeItem(k)); } catch {}
    apply(EMPTY);
  }, [apply]);

  useEffect(() => {
    const local = readLocal();
    latest.current = local;
    setState(local);
    setReady(true);
    const sb = supabase();
    if (!sb) return;
    const onUser = (u: User | null) => {
      const prev = userRef.current;
      userRef.current = u;
      setUser(u);
      if (u && prev?.id !== u.id) void pull(u, true);
      if (!u && prev) { clearLocal(); setSync("local"); }
      if (!u && !prev && localStorage.getItem(OWNER_KEY)) clearLocal(); // sessão expirou fora daqui
    };
    // Os callbacks do Supabase não podem aguardar outras chamadas dele: adia.
    const { data: sub } = sb.auth.onAuthStateChange((_e, session) => { setTimeout(() => onUser(session?.user ?? null), 0); });
    const onVisible = () => {
      if (document.visibilityState === "visible" && userRef.current && !localStorage.getItem(PENDING_KEY)) void pull(userRef.current, false);
      if (document.visibilityState === "hidden") void flush();
    };
    document.addEventListener("visibilitychange", onVisible);
    return () => { sub.subscription.unsubscribe(); document.removeEventListener("visibilitychange", onVisible); };
  }, [pull, clearLocal, flush]);

  const update = useCallback((fn: (s: LibraryState) => LibraryState) => {
    const next = fn(latest.current);
    apply(next);
    if (!userRef.current) return;
    try { localStorage.setItem(PENDING_KEY, "1"); } catch {}
    setSync("sincronizando");
    if (saveTimer.current) clearTimeout(saveTimer.current);
    saveTimer.current = setTimeout(() => { saveTimer.current = null; void push(latest.current); }, 800);
  }, [apply, push]);

  const value = useMemo<Ctx>(() => ({
    state,
    ready,
    user,
    sync,
    accounts: accountsEnabled,
    signInWithGoogle: async () => {
      const sb = supabase();
      if (!sb) return "Contas indisponíveis.";
      const { error } = await sb.auth.signInWithOAuth({ provider: "google", options: { redirectTo: siteUrl("/biblioteca/") } });
      return error ? error.message : null;
    },
    signInWithEmail: async (email) => {
      const sb = supabase();
      if (!sb) return "Contas indisponíveis.";
      const { error } = await sb.auth.signInWithOtp({ email, options: { emailRedirectTo: siteUrl("/biblioteca/") } });
      return error ? error.message : null;
    },
    signOut: async () => {
      const sb = supabase();
      if (!sb) return;
      await flush();
      await sb.auth.signOut({ scope: "local" });
    },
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
  }), [state, ready, user, sync, update, flush]);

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
