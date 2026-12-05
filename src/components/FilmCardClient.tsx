"use client";

import Link from "next/link";
import type { Film } from "@/data/types";
import { Still } from "./Still";
import { imageFor } from "@/lib/images";

export function FilmCardClient({ film }: { film: Film }) {
  return (
    <article className="film-card">
      <Link href={`/filmes/${film.slug}`} className="card-link">
        <Still visual={film.visual} src={imageFor("filmes", film.slug)} ratio="2/3" label={`Cartaz de ${film.title}`} />
        <h3>{film.title}</h3>
      </Link>
      <p className="meta mono">{film.year}</p>
    </article>
  );
}
