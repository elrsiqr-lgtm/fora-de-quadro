"use client";

import Link from "next/link";
import { useState } from "react";
import { useLibrary, type SyncStatus } from "./library";

const syncLabel: Record<SyncStatus, string> = {
  local: "Guardada só neste navegador",
  carregando: "Carregando da sua conta…",
  sincronizando: "Sincronizando…",
  sincronizado: "Sincronizada com a sua conta",
  erro: "Não foi possível sincronizar agora. Suas mudanças ficam guardadas aqui e são enviadas na próxima vez.",
};

export function SyncNote() {
  const { user, sync, accounts, ready } = useLibrary();
  if (!ready || !accounts) return null;
  if (!user) {
    return (
      <p className="sync-note">
        <span className="sync-dot" aria-hidden="true" /> Guardada só neste navegador. <Link href="/entrar">Entre</Link> para levar sua biblioteca a outros aparelhos.
      </p>
    );
  }
  return (
    <p className={`sync-note is-${sync}`} role="status">
      <span className="sync-dot" aria-hidden="true" /> {syncLabel[sync]} · <span className="mono small">{user.email}</span> · <Link href="/entrar">Conta</Link>
    </p>
  );
}

function GoogleIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 48 48" aria-hidden="true">
      <path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z" />
      <path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z" />
      <path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-8l-6.5 5C9.5 39.6 16.2 44 24 44z" />
      <path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z" />
    </svg>
  );
}

export function AccountView() {
  const { user, sync, accounts, ready, signInWithGoogle, signInWithEmail, signOut } = useLibrary();
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (!ready) return <p className="muted">Carregando…</p>;

  if (!accounts) {
    return (
      <div className="account-card paper">
        <p className="kicker">Em breve</p>
        <h2>As contas ainda não foram ativadas.</h2>
        <p>Enquanto isso, sua biblioteca continua guardada neste navegador, sem cadastro.</p>
        <Link href="/biblioteca" className="btn btn-primary">Ver minha biblioteca →</Link>
      </div>
    );
  }

  if (user) {
    return (
      <div className="account-card paper">
        <p className="kicker">Sua conta</p>
        <h2>Sua conta está ativa.</h2>
        <p className="mono small">{user.email}</p>
        <p>{syncLabel[sync]}. Trilhas salvas, progresso, filmes e favoritos aparecem em qualquer aparelho em que você entrar com esta conta.</p>
        <div className="account-actions">
          <Link href="/biblioteca" className="btn btn-primary">Abrir minha biblioteca →</Link>
          <button type="button" className="btn btn-outline-dark" disabled={busy} onClick={async () => { setBusy(true); await signOut(); setBusy(false); }}>Sair</button>
        </div>
        <p className="small muted-dark">Ao sair, a biblioteca é apagada deste navegador, mas continua guardada na sua conta.</p>
      </div>
    );
  }

  const run = async (fn: () => Promise<string | null>, onOk?: () => void) => {
    setBusy(true);
    setError(null);
    const err = await fn();
    setBusy(false);
    if (err) setError(traduz(err));
    else onOk?.();
  };

  return (
    <div className="account-card paper">
      <p className="kicker">Entrar</p>
      <h2>Leve sua biblioteca para qualquer tela.</h2>
      <p>Com uma conta, suas trilhas, o progresso em cada etapa, os filmes assistidos e os favoritos ficam sincronizados entre computador e celular. O que você já salvou neste navegador vai junto.</p>
      <button type="button" className="btn btn-google" disabled={busy} onClick={() => run(signInWithGoogle)}>
        <GoogleIcon /> Continuar com Google
      </button>
      <div className="account-or"><span>ou com seu e-mail</span></div>
      {sent ? (
        <div className="account-sent" role="status">
          <p><strong>Pronto, enviamos um link para {email}.</strong></p>
          <p className="small">Abra o e-mail e toque no link para entrar. Não precisa de senha. Se não chegar em alguns minutos, olhe a caixa de spam.</p>
          <button type="button" className="link-muted small" onClick={() => setSent(false)}>Usar outro e-mail</button>
        </div>
      ) : (
        <form className="account-form" onSubmit={(e) => { e.preventDefault(); void run(() => signInWithEmail(email.trim()), () => setSent(true)); }}>
          <label htmlFor="email" className="sr-only">E-mail</label>
          <input id="email" type="email" required autoComplete="email" placeholder="voce@exemplo.com" value={email} onChange={(e) => setEmail(e.target.value)} />
          <button type="submit" className="btn btn-primary" disabled={busy || !email.trim()}>Receber link de acesso</button>
        </form>
      )}
      {error && <p className="account-error" role="alert">{error}</p>}
      <p className="small muted-dark">Guardamos só o seu e-mail e a sua biblioteca. Nada é compartilhado nem usado para anúncios.</p>
    </div>
  );
}

function traduz(msg: string) {
  if (/rate limit|security purposes/i.test(msg)) return "Muitas tentativas seguidas. Espere um minuto e tente de novo.";
  if (/invalid.*email/i.test(msg)) return "Esse e-mail não parece válido.";
  if (/provider is not enabled/i.test(msg)) return "O login com Google ainda não foi ativado.";
  return `Não foi possível entrar agora (${msg}).`;
}
