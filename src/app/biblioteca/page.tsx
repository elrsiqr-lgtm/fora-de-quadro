import type { Metadata } from "next";
import { LibraryView } from "@/components/LibraryView";
import { Kicker } from "@/components/ui";

export const metadata: Metadata = { title: "Minha biblioteca", robots: { index: false } };

export default function BibliotecaPage() {
  return (
    <div className="wrap page">
      <header className="page-head">
        <Kicker>Minha biblioteca</Kicker>
        <h1>Seu percurso até aqui</h1>
        <p className="lede">Trilhas salvas, progresso, filmes assistidos e favoritos. Nesta versão, tudo fica guardado só neste navegador: sem cadastro e sem coleta de dados.</p>
      </header>
      <LibraryView />
    </div>
  );
}
