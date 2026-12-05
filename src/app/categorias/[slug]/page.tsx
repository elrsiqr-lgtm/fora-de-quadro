import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ExploreView } from "@/components/ExploreView";
import { Breadcrumbs, Kicker } from "@/components/ui";
import { categories, categoryBySlug, trails } from "@/lib/content";
import type { CategorySlug } from "@/data/types";

export function generateStaticParams() {
  return categories.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const c = categoryBySlug[(await params).slug];
  return c ? { title: c.name, description: c.intro } : {};
}

export default async function CategoriaPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const c = categoryBySlug[slug];
  if (!c) notFound();
  const idx = categories.findIndex((x) => x.slug === slug);
  const list = trails.filter((t) => t.category === slug || t.secondary.includes(slug as CategorySlug));
  return (
    <div className="wrap page">
      <Breadcrumbs items={[{ href: "/explorar", label: "Explorar" }, { label: c.name }]} />
      <header className="page-head cat-head">
        <span className="cat-big-num mono" aria-hidden="true">{String(idx + 1).padStart(2, "0")}</span>
        <div>
          <Kicker>{c.scope}</Kicker>
          <h1>{c.name}</h1>
          <p className="lede">{c.intro}</p>
        </div>
      </header>
      <ExploreView trails={list} initialCategory={c.slug} lockCategory />
    </div>
  );
}
