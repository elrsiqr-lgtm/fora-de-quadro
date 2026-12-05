"use client";

import Link from "next/link";
import type { Film } from "@/data/types";
import { Still } from "./Still";

export function FilmCardClient({ film }: { film: Film }) {
  return (
    <article className="film-card">
      <Link href={`/filmes/${film.slug}`} className="card-link">
        <Still visual={film.visual} ratio="3/4" label={`Composição para ${film.title}`} />
        <h3>{film.title}</h3>
      </Link>
      <p className="meta mono">{film.year}</p>
    </article>
  );
}
