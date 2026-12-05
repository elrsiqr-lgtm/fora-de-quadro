"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { categories } from "@/data/categories";
import { BookmarkIcon, useLibrary } from "./library";
import { Logo } from "./ui";

const nav = [
  { href: "/trilhas", label: "Trilhas" },
  { href: "/filmes", label: "Filmes" },
  { href: "/conexoes", label: "Conexões" },
  { href: "/sobre", label: "Sobre" },
];

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const { state, user, accounts } = useLibrary();
  const saved = Object.keys(state.trails).length;
  useEffect(() => setOpen(false), [pathname]);

  return (
    <header className="site-header">
      <a href="#conteudo" className="skip">Pular para o conteúdo</a>
      <div className="header-inner">
        <Link href="/" aria-label="Fora de Quadro, página inicial" className="header-logo"><Logo size="sm" /></Link>
        <nav aria-label="Principal" className={`main-nav ${open ? "is-open" : ""}`} id="menu">
          <div className="nav-explore">
            <Link href="/explorar" className={pathname.startsWith("/explorar") || pathname.startsWith("/categorias") ? "is-active" : ""}>Explorar <span aria-hidden="true" className="caret">⌄</span></Link>
            <ul className="nav-sub">
              {categories.map((c) => (
                <li key={c.slug}><Link href={`/categorias/${c.slug}`}>{c.short}</Link></li>
              ))}
            </ul>
          </div>
          {nav.map((n) => (
            <Link key={n.href} href={n.href} className={pathname.startsWith(n.href) ? "is-active" : ""}>{n.label}</Link>
          ))}
        </nav>
        <div className="header-tools">
          <Link href="/busca" className="icon-btn" aria-label="Buscar">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true"><circle cx="11" cy="11" r="7" /><path d="M20 20l-4-4" /></svg>
          </Link>
          <Link href="/biblioteca" className="icon-btn" aria-label={`Minha biblioteca${saved ? `, ${saved} trilhas salvas` : ""}`}>
            <BookmarkIcon />
            {saved > 0 && <span className="count" aria-hidden="true">{saved}</span>}
          </Link>
          {accounts && (
            <Link href="/entrar" className={`icon-btn ${user ? "is-on" : ""}`} aria-label={user ? `Sua conta (${user.email})` : "Entrar"} title={user ? user.email : "Entrar"}>
              {user ? <span className="avatar" aria-hidden="true">{(user.email ?? "?")[0].toUpperCase()}</span> : (
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true"><circle cx="12" cy="8" r="4" /><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6" /></svg>
              )}
            </Link>
          )}
          <button type="button" className="icon-btn menu-btn" aria-expanded={open} aria-controls="menu" onClick={() => setOpen((o) => !o)}>
            <span className="sr-only">Menu</span>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">{open ? <path d="M5 5l14 14M19 5L5 19" /> : <path d="M3 7h18M3 12h18M3 17h18" />}</svg>
          </button>
        </div>
      </div>
    </header>
  );
}
