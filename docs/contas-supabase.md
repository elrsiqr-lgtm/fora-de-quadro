# Contas com Supabase

O site é estático (GitHub Pages), então o login e a sincronização rodam no
navegador com o `supabase-js`. A chave publicável do Supabase é pública por
design: quem protege os dados é a RLS da tabela `bibliotecas`, em que cada
conta só lê e grava a própria linha.

Sem os secrets abaixo o site continua funcionando como antes, só com o
localStorage, e o ícone de conta não aparece.

## Como funciona

- Sem conta: a biblioteca fica no localStorage (`fdq.biblioteca.v1`).
- Ao entrar pela primeira vez neste navegador, o que estava salvo aqui é somado
  ao que já existe na conta (trilhas e etapas concluídas se juntam, "assistido"
  vence "quero assistir", favoritos se somam).
- Com conta, o localStorage vira cache. Cada mudança é enviada à conta em menos
  de um segundo, e ao voltar para a aba o site busca a versão mais nova.
- Ao sair, a biblioteca é apagada deste navegador e continua na conta.

## Configurar (uma vez)

1. **Criar o projeto.** Em <https://supabase.com/dashboard/new>, crie um projeto
   (região sugerida: South America, São Paulo). O plano gratuito basta.
2. **Criar a tabela.** No projeto, abra **SQL Editor**, cole o conteúdo de
   [`supabase/migrations/0001_bibliotecas.sql`](../supabase/migrations/0001_bibliotecas.sql)
   e clique em **Run**.
3. **URLs de retorno.** Em **Authentication → URL Configuration**:
   - Site URL: `https://elrsiqr-lgtm.github.io/fora-de-quadro/`
   - Redirect URLs: `https://elrsiqr-lgtm.github.io/fora-de-quadro/**` e
     `http://localhost:3000/**`
4. **Login por e-mail.** Já vem ligado (**Authentication → Sign In / Providers →
   Email**). O site manda um link de acesso, sem senha. O envio de e-mails
   embutido do Supabase tem limite baixo por hora; para uso aberto ao público,
   configure um SMTP próprio em **Authentication → Emails → SMTP Settings**.
5. **Login com Google.**
   1. No Supabase, abra **Authentication → Sign In / Providers → Google** e copie
      a **Callback URL** (algo como `https://SEU-PROJETO.supabase.co/auth/v1/callback`).
   2. No Google Cloud, em <https://console.cloud.google.com/auth/clients>, crie um
      cliente OAuth do tipo **Aplicativo da Web** (se pedir, configure antes a
      tela de consentimento com o nome "Fora de Quadro").
      - Origens JavaScript autorizadas: `https://elrsiqr-lgtm.github.io`
      - URIs de redirecionamento autorizados: a Callback URL copiada acima.
   3. Copie o **Client ID** e o **Client secret** do Google, cole no provedor
      Google do Supabase e ative.
6. **Chaves no GitHub.** No Supabase, em **Project Settings → API Keys**, copie a
   **Project URL** e a **Publishable key** (`sb_publishable_...`). Em
   <https://github.com/elrsiqr-lgtm/fora-de-quadro/settings/secrets/actions>,
   crie dois secrets:
   - `SUPABASE_URL` = a Project URL
   - `SUPABASE_PUBLISHABLE_KEY` = a publishable key

   Nunca use a chave **secret** (`sb_secret_...`) nem a `service_role` no site.
7. **Publicar.** Rode de novo o workflow em **Actions → Publicar no GitHub Pages →
   Run workflow** (ou faça qualquer merge na `main`).

## Rodar localmente com contas

Crie `.env.local` na raiz:

```
NEXT_PUBLIC_SUPABASE_URL=https://SEU-PROJETO.supabase.co
NEXT_PUBLIC_SUPABASE_KEY=sb_publishable_...
```
