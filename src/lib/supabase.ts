"use client";

import { createClient, type SupabaseClient } from "@supabase/supabase-js";

// Contas e sincronização da biblioteca. O site é estático (GitHub Pages), então
// tudo roda no navegador: a chave publicável do Supabase é pública por design e
// quem protege os dados são as políticas de RLS (ver supabase/migrations).
// Sem as variáveis abaixo o site funciona como antes, só com o localStorage.
const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const key = process.env.NEXT_PUBLIC_SUPABASE_KEY;

export const accountsEnabled = Boolean(url && key);

let client: SupabaseClient | null = null;

export function supabase(): SupabaseClient | null {
  if (!accountsEnabled || typeof window === "undefined") return null;
  if (!client) {
    client = createClient(url!, key!, {
      auth: {
        persistSession: true,
        autoRefreshToken: true,
        detectSessionInUrl: true,
        // implicit: o link mágico funciona mesmo se aberto em outro navegador.
        flowType: "implicit",
        storageKey: "fdq.sessao",
      },
    });
  }
  return client;
}

/** URL absoluta de uma página do site, com o basePath do GitHub Pages. */
export function siteUrl(path: string) {
  const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
  return `${window.location.origin}${base}${path}`;
}
