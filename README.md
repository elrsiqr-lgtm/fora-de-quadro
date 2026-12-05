# Fora de Quadro

Plataforma de curadoria e exploração cinematográfica: trilhas editoriais, fichas de filmes e conexões entre obras, pessoas, movimentos e ideias. Esta é a **Fase 1** do PRD v1.0 (Dez/2026), com a identidade visual do moodboard.

## Rodar localmente

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # gera o site estático em out/
npm run lint     # checagem de tipos
```

## Publicação (GitHub Pages)

Cada push na `main` dispara `.github/workflows/pages.yml`, que exporta o site estático com o caminho base `/fora-de-quadro` e publica em https://elrsiqr-lgtm.github.io/fora-de-quadro/.

Configuração única no GitHub: **Settings → Pages → Build and deployment → Source: GitHub Actions**. No plano gratuito, o Pages exige repositório público.

## O que existe

| Tela | Rota |
| --- | --- |
| Home editorial (manifesto, busca, categorias, destaques, novidades, continuar) | `/` |
| Explorar e catálogo de trilhas com filtros (categoria, nível, duração, tag, ordenação) | `/explorar`, `/trilhas` |
| Página de categoria | `/categorias/[slug]` |
| Página de trilha (introdução, objetivo, etapas, filmes com justificativa, aprofundamento, conclusão, relacionadas) | `/trilhas/[slug]` |
| Página de etapa (contexto, obra, observação, reflexão, referências, próximo passo) | `/trilhas/[slug]/etapas/[n]` |
| Ficha de filme (dados, contexto, linguagem, temas, conexões, trilhas em que aparece) | `/filmes/[slug]` |
| Pessoas e conceitos (páginas de conexão) | `/pessoas/[slug]`, `/conceitos/[slug]` |
| Conexões (todas as relações, filtráveis por fato / leitura curatorial / sugestão) | `/conexoes` |
| Busca agrupada por tipo | `/busca?q=` |
| Minha biblioteca (trilhas salvas, progresso, quero assistir, assistidos, favoritos, referências) | `/biblioteca` |

## Contas (Supabase)

Login com Google ou link por e-mail sincroniza a biblioteca entre aparelhos. Passo a passo e funcionamento em [docs/contas-supabase.md](docs/contas-supabase.md). Sem os secrets `SUPABASE_URL` e `SUPABASE_PUBLISHABLE_KEY`, o site publica sem login.

## Conteúdo

Todo o conteúdo editorial fica em `src/data/`, tipado segundo o modelo de dados do PRD (Category, Trail, Stage, Film, Person, Concept, Resource, Relation). São 8 trilhas nas 6 categorias, 34 fichas de filmes, 26 pessoas, 16 conceitos, 33 referências e 49 relações. A mesma ficha de filme é reutilizada em várias trilhas (ex.: Caligari, M e Hiroshima, Meu Amor aparecem em duas). Cada etapa pode ter um campo `next`, a ponte editorial para a etapa seguinte. Cada relação tem justificativa curta e a marca de natureza: fato, leitura curatorial ou sugestão.

## Decisões da Fase 1

- **Next.js estático, sem banco.** Tudo é pré-renderizado e publica na Vercel sem configuração. A administração editorial (Payload CMS + Postgres, como no plano técnico) entra quando o modelo de conteúdo estiver validado; os tipos em `src/data/types.ts` já são o esquema.
- **Biblioteca no navegador.** Salvar trilhas, progresso e status de filmes fica no `localStorage`: sem conta e sem coleta de dados. O progresso continua no próximo acesso pelo mesmo aparelho; sincronizar entre aparelhos exige contas.
- **Imagens.** Sem acervo licenciado de stills, cada filme e trilha usa uma composição gráfica própria (SVG com textura de película) na paleta do moodboard, seguindo a regra de direitos autorais do PRD.
- **Paleta.** Carvão `#171817`, Papel `#E9E3D6`, Terracota `#A64C3C`, Ocre `#B79A67`. Texto pequeno em terracota sobre carvão usa um tom clareado (`#C9735F`) para manter contraste AA.
- **Fontes** auto-hospedadas via Fontsource: Cormorant Garamond, Inter, Source Sans 3 e IBM Plex Mono.

Screenshots em `docs/screenshots/`.

## Imagens

- `public/images/home/` e `public/images/trilhas/`: hero, imagens laterais e capas das trilhas, recortadas das folhas geradas no Gemini.
- `public/images/filmes/`: cartazes baixados do [TMDB](https://www.themoviedb.org/) na hora da publicação (não ficam no repositório). Precisa do secret `TMDB_API_KEY` no GitHub. Sem a chave, ou quando falta um cartaz, o site mostra a arte em SVG.
- `scripts/images.mjs` baixa os cartazes e gera `src/data/images.json`, a lista de imagens disponíveis. Roda sozinho antes de `npm run dev` e `npm run build`.
- O TMDB é gratuito só para uso não comercial; se o site tiver receita, é preciso uma licença comercial.
