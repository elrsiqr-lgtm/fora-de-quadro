import type { Metadata, Viewport } from "next";
import Link from "next/link";
import "@fontsource/cormorant-garamond/400.css";
import "@fontsource/cormorant-garamond/500.css";
import "@fontsource/cormorant-garamond/600.css";
import "@fontsource/cormorant-garamond/400-italic.css";
import "@fontsource/cormorant-garamond/500-italic.css";
import "@fontsource/inter/400.css";
import "@fontsource/inter/500.css";
import "@fontsource/inter/600.css";
import "@fontsource/source-sans-3/400.css";
import "@fontsource/source-sans-3/400-italic.css";
import "@fontsource/source-sans-3/600.css";
import "@fontsource/ibm-plex-mono/400.css";
import "@fontsource/ibm-plex-mono/500.css";
import "./globals.css";
import { Header } from "@/components/Header";
import { LibraryProvider } from "@/components/library";
import { SvgDefs } from "@/components/Still";
import { Logo } from "@/components/ui";
import { categories } from "@/data/categories";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
  title: { default: "Fora de Quadro · Um universo além da tela", template: "%s · Fora de Quadro" },
  description: "Curadoria e exploração cinematográfica: trilhas, fichas de filmes e conexões entre obras, autores, movimentos e ideias.",
  openGraph: { siteName: "Fora de Quadro", locale: "pt_BR", type: "website" },
};

export const viewport: Viewport = { themeColor: "#171817" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body>
        <SvgDefs />
        <LibraryProvider>
          <Header />
          <main id="conteudo">{children}</main>
          <footer className="site-footer">
            <div className="wrap footer-grid">
              <div>
                <Logo size="md" />
                <p className="footer-tag">Um universo além da tela.</p>
              </div>
              <nav aria-label="Categorias">
                <p className="kicker">Explorar</p>
                <ul>{categories.map((c) => <li key={c.slug}><Link href={`/categorias/${c.slug}`}>{c.name}</Link></li>)}</ul>
              </nav>
              <nav aria-label="Rodapé">
                <p className="kicker">Fora de Quadro</p>
                <ul>
                  <li><Link href="/trilhas">Todas as trilhas</Link></li>
                  <li><Link href="/filmes">Fichas de filmes</Link></li>
                  <li><Link href="/conexoes">Conexões</Link></li>
                  <li><Link href="/biblioteca">Minha biblioteca</Link></li>
                  <li><Link href="/sobre">Sobre e princípios</Link></li>
                </ul>
              </nav>
            </div>
            <p className="wrap tmdb-credit">Cartazes de filmes: <a href="https://www.themoviedb.org/" rel="noopener">TMDB</a>. Este produto usa a API do TMDB, mas não é endossado nem certificado pelo TMDB.</p>
            <p className="wrap footer-quote">Fora de Quadro. <em>Porque o cinema vai além da tela.</em></p>
          </footer>
        </LibraryProvider>
      </body>
    </html>
  );
}
