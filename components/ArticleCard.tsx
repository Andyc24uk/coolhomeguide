import Link from "next/link";
import type { Article } from "@/content/articles";

export function ArticleCard({ article }: { article: Article }) {
  return (
    <Link href={`/${article.slug}`} className="group block rounded-[1.5rem] border border-ink/10 bg-white/68 p-6 shadow-soft transition hover:-translate-y-1 hover:bg-white">
      <p className="text-xs font-bold uppercase tracking-[0.14em] text-terracotta">Guide</p>
      <h3 className="mt-3 font-serif text-2xl font-bold leading-tight text-ink group-hover:text-terracotta">{article.h1}</h3>
      <p className="mt-3 text-sm leading-6 text-ink/68">{article.metaDescription}</p>
      <p className="mt-5 text-sm font-bold text-ink">Read guide</p>
    </Link>
  );
}
