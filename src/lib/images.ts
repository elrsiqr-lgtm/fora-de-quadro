import manifest from "@/data/images.json";

// O manifesto é gerado por scripts/images.mjs a partir de public/images.
// Quando a imagem não existe, quem chama mostra a arte em SVG (Still).
const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
const sets: Record<string, Set<string>> = Object.fromEntries(Object.entries(manifest).map(([k, v]) => [k, new Set(v as string[])]));

export function imageFor(kind: "home" | "trilhas" | "filmes", slug: string): string | undefined {
  return sets[kind]?.has(slug) ? `${base}/images/${kind}/${slug}.jpg` : undefined;
}
