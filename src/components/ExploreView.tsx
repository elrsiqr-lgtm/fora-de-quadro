"use client";

import { useMemo, useState } from "react";
import { categories } from "@/data/categories";
import type { CategorySlug, Level, Trail } from "@/data/types";
import { TrailCard } from "./ui";

const levels: Level[] = ["Introdutório", "Intermediário", "Aprofundado"];
const durations = [
  { id: "curta", label: "Até 5 h", test: (h: number) => h <= 5 },
  { id: "media", label: "6 a 9 h", test: (h: number) => h > 5 && h <= 9 },
  { id: "longa", label: "Mais de 9 h", test: (h: number) => h > 9 },
];

function norm(s: string) {
  return s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
}

export function ExploreView({ trails, initialCategory, lockCategory = false }: { trails: Trail[]; initialCategory?: CategorySlug; lockCategory?: boolean }) {
  const [cat, setCat] = useState<CategorySlug | "">(initialCategory ?? "");
  const [level, setLevel] = useState<Level | "">("");
  const [dur, setDur] = useState("");
  const [tag, setTag] = useState("");
  const [sort, setSort] = useState("destaque");

  const allTags = useMemo(() => Array.from(new Set(trails.flatMap((t) => t.tags))).sort((a, b) => a.localeCompare(b, "pt")), [trails]);

  const list = useMemo(() => {
    let l = trails.filter((t) =>
      (!cat || t.category === cat || t.secondary.includes(cat)) &&
      (!level || t.level === level) &&
      (!dur || durations.find((d) => d.id === dur)!.test(t.hours)) &&
      (!tag || t.tags.some((x) => norm(x) === norm(tag)))
    );
    if (sort === "az") l = [...l].sort((a, b) => a.title.localeCompare(b.title, "pt"));
    else if (sort === "curtas") l = [...l].sort((a, b) => a.hours - b.hours);
    else l = [...l].sort((a, b) => Number(!!b.featured) - Number(!!a.featured) || Number(!!b.isNew) - Number(!!a.isNew));
    return l;
  }, [trails, cat, level, dur, tag, sort]);

  const active = [cat, level, dur, tag].filter(Boolean).length;

  return (
    <div className="explore">
      <form className="filters" aria-label="Filtrar trilhas" onSubmit={(e) => e.preventDefault()}>
        {!lockCategory && (
          <label>
            <span>Categoria</span>
            <select value={cat} onChange={(e) => setCat(e.target.value as CategorySlug | "")}>
              <option value="">Todas</option>
              {categories.map((c) => <option key={c.slug} value={c.slug}>{c.name}</option>)}
            </select>
          </label>
        )}
        <label>
          <span>Nível</span>
          <select value={level} onChange={(e) => setLevel(e.target.value as Level | "")}>
            <option value="">Todos</option>
            {levels.map((l) => <option key={l}>{l}</option>)}
          </select>
        </label>
        <label>
          <span>Duração</span>
          <select value={dur} onChange={(e) => setDur(e.target.value)}>
            <option value="">Qualquer</option>
            {durations.map((d) => <option key={d.id} value={d.id}>{d.label}</option>)}
          </select>
        </label>
        <label>
          <span>Tag</span>
          <select value={tag} onChange={(e) => setTag(e.target.value)}>
            <option value="">Todas</option>
            {allTags.map((t) => <option key={t}>{t}</option>)}
          </select>
        </label>
        <label>
          <span>Ordenar</span>
          <select value={sort} onChange={(e) => setSort(e.target.value)}>
            <option value="destaque">Destaques primeiro</option>
            <option value="az">A–Z</option>
            <option value="curtas">Mais curtas</option>
          </select>
        </label>
        {active > 0 && (
          <button type="button" className="link-accent clear" onClick={() => { if (!lockCategory) setCat(""); setLevel(""); setDur(""); setTag(""); }}>Limpar filtros</button>
        )}
      </form>
      <p className="mono small muted" aria-live="polite">{list.length} {list.length === 1 ? "trilha" : "trilhas"}</p>
      {list.length ? (
        <div className="grid-3">{list.map((t) => <TrailCard key={t.slug} trail={t} size="lg" />)}</div>
      ) : (
        <p className="empty">Nenhuma trilha com esses filtros ainda. Tente outra combinação.</p>
      )}
    </div>
  );
}
