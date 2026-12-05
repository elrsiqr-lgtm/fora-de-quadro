import { resourceBySlug } from "@/lib/content";
import { ResourceSave } from "./library";

export function ResourceItem({ slug }: { slug: string }) {
  const r = resourceBySlug[slug];
  if (!r) return null;
  return (
    <li className="resource" id={`ref-${r.slug}`}>
      <div>
        <p className="mono small accent">{r.kind} · {r.year}</p>
        <p className="resource-title">{r.title}</p>
        <p className="muted small">{r.author}</p>
        <p className="small">{r.note}</p>
      </div>
      <ResourceSave slug={r.slug} />
    </li>
  );
}
