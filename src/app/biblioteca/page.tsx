import type { Metadata } from "next";
import { LibraryView } from "@/components/LibraryView";
import { Kicker } from "@/components/ui";
import { SyncNote } from "@/components/AccountView";

export const metadata: Metadata = { title: "Minha biblioteca", robots: { index: false } };

export default function BibliotecaPage() {
  return (
    <div className="wrap page">
      <header className="page-head">
        <Kicker>Minha biblioteca</Kicker>
        <h1>Seu percurso até aqui</h1>
        <p className="lede">Trilhas salvas, progresso, filmes assistidos e favoritos. Sem cadastro, tudo fica neste navegador. Com uma conta, vai junto para qualquer aparelho.</p>
        <SyncNote />
      </header>
      <LibraryView />
    </div>
  );
}
