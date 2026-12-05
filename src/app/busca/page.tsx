import type { Metadata } from "next";
import { Suspense } from "react";
import { SearchView } from "@/components/SearchView";
import { Kicker } from "@/components/ui";
import { buildSearchIndex } from "@/lib/content";

export const metadata: Metadata = { title: "Busca", description: "Busque filmes, pessoas, movimentos, temas, conceitos e trilhas." };

export default function BuscaPage() {
  const index = buildSearchIndex();
  return (
    <div className="wrap page">
      <header className="page-head">
        <Kicker>Busca</Kicker>
        <h1>O que você quer descobrir?</h1>
      </header>
      <Suspense><SearchView index={index} /></Suspense>
    </div>
  );
}
