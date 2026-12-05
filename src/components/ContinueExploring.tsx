"use client";

import Link from "next/link";
import { trailBySlug } from "@/data/trails";
import { useLibrary } from "./library";

export function ContinueExploring() {
  const { state, ready } = useLibrary();
  const entries = Object.entries(state.trails)
    .map(([slug, v]) => ({ trail: trailBySlug[slug], ...v }))
    .filter((e) => e.trail && e.done.length < e.trail.stages.length);
  if (!ready || !entries.length) return null;
  return (
    <section className="wrap section continue" aria-labelledby="continuar">
      <div className="section-title"><h2 id="continuar">Continue de onde parou</h2><span className="rule" /><Link href="/biblioteca" className="link-accent">Minha biblioteca →</Link></div>
      <ul className="continue-list">
        {entries.slice(0, 3).map(({ trail, done }) => {
          const next = trail.stages.findIndex((_, i) => !done.includes(i));
          return (
            <li key={trail.slug}>
              <Link href={`/trilhas/${trail.slug}/etapas/${next + 1}`}>
                <span className="mono small accent">Etapa {next + 1} de {trail.stages.length}</span>
                <span className="continue-title">{trail.title}</span>
                <span className="muted">{trail.stages[next].title} →</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
