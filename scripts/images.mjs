// Prepara as imagens do site antes do build.
// 1. Se houver TMDB_API_KEY (chave v3 ou token v4), baixa o cartaz de cada
//    filme para public/images/filmes/<slug>.jpg (só os que ainda não existem).
// 2. Gera src/data/images.json com a lista de imagens disponíveis. O site usa
//    essa lista para mostrar a foto quando ela existe e a arte em SVG quando não.
//
// Uso: node scripts/images.mjs   (roda sozinho antes de `npm run dev` e `npm run build`)

import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const root = new URL("..", import.meta.url).pathname;
const imgDir = join(root, "public", "images");
const key = process.env.TMDB_API_KEY?.trim();

async function tmdb(path, params = {}) {
  const url = new URL(`https://api.themoviedb.org/3${path}`);
  for (const [k, v] of Object.entries(params)) url.searchParams.set(k, String(v));
  const headers = { accept: "application/json" };
  if (key.length > 40) headers.authorization = `Bearer ${key}`;
  else url.searchParams.set("api_key", key);
  const res = await fetch(url, { headers });
  if (!res.ok) throw new Error(`TMDB ${res.status} em ${path}`);
  return res.json();
}

const yearOf = (d) => Number((d ?? "").slice(0, 4));

async function findMovie(film) {
  // 1º: o id fixado nos dados, se o ano bater; 2º: busca pelo título original + ano.
  if (film.tmdb) {
    try {
      const m = await tmdb(`/movie/${film.tmdb}`, { language: "pt-BR" });
      if (Math.abs(yearOf(m.release_date) - film.year) <= 1) return m;
      console.warn(`  id ${film.tmdb} não confere com ${film.slug} (${m.title}, ${m.release_date}); buscando`);
    } catch (e) {
      console.warn(`  ${e.message}; buscando ${film.slug}`);
    }
  }
  const r = await tmdb("/search/movie", { query: film.originalTitle, year: film.year, language: "pt-BR" });
  const hit = r.results?.find((m) => Math.abs(yearOf(m.release_date) - film.year) <= 1);
  return hit ? tmdb(`/movie/${hit.id}`, { language: "pt-BR" }) : null;
}

async function fetchPosters() {
  const src = readFileSync(join(root, "src", "data", "films.ts"), "utf8");
  // Lê slug, título original, ano e id do TMDB direto do arquivo de dados.
  const films = [...src.matchAll(/slug: "([^"]+)", title: "[^"]*", originalTitle: "([^"]+)", year: (\d{4}),(?: tmdb: (\d+),)?/g)]
    .map(([, slug, originalTitle, year, tmdbId]) => ({ slug, originalTitle, year: Number(year), tmdb: tmdbId ? Number(tmdbId) : undefined }));
  const dir = join(imgDir, "filmes");
  mkdirSync(dir, { recursive: true });
  let ok = 0;
  for (const film of films) {
    const file = join(dir, `${film.slug}.jpg`);
    if (existsSync(file)) { ok++; continue; }
    try {
      const m = await findMovie(film);
      if (!m?.poster_path) { console.warn(`  sem cartaz: ${film.slug}`); continue; }
      const res = await fetch(`https://image.tmdb.org/t/p/w500${m.poster_path}`);
      if (!res.ok) throw new Error(`imagem ${res.status}`);
      writeFileSync(file, Buffer.from(await res.arrayBuffer()));
      ok++;
      console.log(`  ✓ ${film.slug} ← ${m.title} (${yearOf(m.release_date)})`);
    } catch (e) {
      console.warn(`  falhou ${film.slug}: ${e.message}`);
    }
  }
  console.log(`Cartazes: ${ok}/${films.length}`);
}

function writeManifest() {
  const manifest = {};
  for (const kind of ["home", "trilhas", "filmes"]) {
    const dir = join(imgDir, kind);
    manifest[kind] = existsSync(dir) ? readdirSync(dir).filter((f) => f.endsWith(".jpg")).map((f) => f.slice(0, -4)).sort() : [];
  }
  writeFileSync(join(root, "src", "data", "images.json"), JSON.stringify(manifest, null, 2) + "\n");
  console.log(`Imagens: ${Object.entries(manifest).map(([k, v]) => `${k} ${v.length}`).join(", ")}`);
}

if (key) await fetchPosters();
else console.log("TMDB_API_KEY não definida: cartazes não serão baixados (o site usa a arte em SVG).");
writeManifest();
