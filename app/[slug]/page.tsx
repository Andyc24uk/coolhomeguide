import Link from "next/link";
import { notFound } from "next/navigation";
import { ProductCard } from "@/components/ProductCard";
import { RecommendationBox } from "@/components/RecommendationBox";
import { articles, getArticle } from "@/content/articles";
import { getProduct } from "@/content/products";
import { absoluteUrl, seo } from "@/lib/seo";
import { siteConfig } from "@/lib/site";

export function generateStaticParams() {
  return articles.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) return {};

  return seo({
    title: article.title,
    description: article.metaDescription,
    path: `/${article.slug}`,
    type: "article",
  });
}

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) notFound();

  const related = article.related.map(getArticle).filter(isDefined);
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.metaDescription,
    dateModified: article.lastUpdated,
    datePublished: article.lastUpdated,
    author: { "@type": "Organization", name: siteConfig.name },
    publisher: { "@type": "Organization", name: siteConfig.name },
    mainEntityOfPage: absoluteUrl(`/${article.slug}`),
  };
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: article.faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  };

  return (
    <article>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

      <header className="thermal-band border-b border-ink/10">
        <div className="mx-auto max-w-4xl px-4 py-14 sm:px-6 lg:px-8">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-terracotta">Cooling guide</p>
          <h1 className="mt-4 font-serif text-4xl font-bold leading-tight text-ink sm:text-6xl">{article.h1}</h1>
          <p className="mt-5 text-sm font-semibold text-ink/62">Last updated: {formatDate(article.lastUpdated)}</p>
          <div className="mt-7 space-y-4 text-lg leading-8 text-ink/76">
            {article.intro.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <EditorsNote />
        </div>
      </header>

      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:px-6 lg:grid-cols-[minmax(0,1fr)_18rem] lg:px-8">
        <div className="min-w-0">
          <nav className="rounded-[1.5rem] border border-ink/10 bg-white/70 p-5 shadow-soft" aria-label="Table of contents">
            <p className="font-bold">Table of contents</p>
            <ol className="mt-3 grid gap-2 text-sm text-ink/72 sm:grid-cols-2">
              {article.sections.map((section) => (
                <li key={section.id}>
                  <a className="hover:text-terracotta" href={`#${section.id}`}>
                    {section.title}
                  </a>
                </li>
              ))}
              <li>
                <a className="hover:text-terracotta" href="#faq">
                  FAQ
                </a>
              </li>
            </ol>
          </nav>

          <div className="article-body mt-10">
            {article.sections.map((section) => {
              const products = section.productIds?.map(getProduct).filter(isDefined) ?? [];
              return (
                <section key={section.id} id={section.id} className="scroll-mt-28 border-b border-ink/10 py-10 first:pt-0">
                  <h2 className="font-serif text-3xl font-bold text-ink">{section.title}</h2>
                  {section.body.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                  {section.bullets ? (
                    <ul>
                      {section.bullets.map((bullet) => (
                        <li key={bullet}>{bullet}</li>
                      ))}
                    </ul>
                  ) : null}
                  {section.recommendation ? <RecommendationBox>{section.recommendation}</RecommendationBox> : null}
                  {(section.goodFor || section.notGoodFor) ? (
                    <div className="mt-6 grid gap-4 sm:grid-cols-2">
                      {section.goodFor ? <FitList title="Good for" items={section.goodFor} tone="good" /> : null}
                      {section.notGoodFor ? <FitList title="Not good for" items={section.notGoodFor} tone="caution" /> : null}
                    </div>
                  ) : null}
                  {products.length ? (
                    <div className="mt-8">
                      <p className="mb-4 rounded-full bg-amber/16 px-4 py-2 text-sm font-semibold text-ink/72">
                        Affiliate disclosure: product cards use placeholder affiliate links until real retailer links are added.
                      </p>
                      <div className="grid gap-5 lg:grid-cols-2">
                        {products.map((product) => (
                          <ProductCard key={product.id} product={product} />
                        ))}
                      </div>
                    </div>
                  ) : null}
                </section>
              );
            })}
          </div>

          <section id="faq" className="scroll-mt-28 py-10">
            <h2 className="font-serif text-3xl font-bold text-ink">FAQ</h2>
            <div className="mt-5 divide-y divide-ink/10 rounded-[1.5rem] border border-ink/10 bg-white/70 shadow-soft">
              {article.faqs.map((faq) => (
                <details key={faq.question} className="group p-5">
                  <summary className="cursor-pointer list-none font-bold marker:hidden">
                    <span className="flex items-center justify-between gap-4">
                      {faq.question}
                      <span className="text-terracotta group-open:rotate-45">+</span>
                    </span>
                  </summary>
                  <p className="mt-3 text-ink/72">{faq.answer}</p>
                </details>
              ))}
            </div>
          </section>
        </div>

        <aside className="lg:sticky lg:top-28 lg:self-start">
          <div className="rounded-[1.5rem] border border-ink/10 bg-white/70 p-5 shadow-soft">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-terracotta">Related guides</p>
            <ul className="mt-4 space-y-4 text-sm font-semibold">
              {related.map((item) =>
                item ? (
                  <li key={item.slug}>
                    <Link className="text-ink/78 hover:text-terracotta" href={`/${item.slug}`}>
                      {item.h1}
                    </Link>
                  </li>
                ) : null,
              )}
            </ul>
          </div>
        </aside>
      </div>
    </article>
  );
}

function EditorsNote() {
  return (
    <aside className="mt-8 rounded-[1.5rem] border border-ink/10 bg-white/62 p-5 shadow-soft">
      <p className="text-xs font-bold uppercase tracking-[0.14em] text-terracotta">Editor&apos;s Note</p>
      <p className="mt-3 font-serif text-lg italic leading-8 text-ink/74">
        We live in an era where many European homes experience summer temperatures they were never designed for. This guide focuses on practical, realistic solutions for renters and homeowners, not simply recommending expensive equipment.
      </p>
    </aside>
  );
}

function FitList({ title, items, tone }: { title: string; items: string[]; tone: "good" | "caution" }) {
  return (
    <div className={`rounded-[1.25rem] border p-5 ${tone === "good" ? "border-sage/30 bg-sage/10" : "border-terracotta/25 bg-terracotta/10"}`}>
      <p className="font-bold">{title}</p>
      <ul className="mt-2 list-disc space-y-1 pl-4 text-sm text-ink/72">
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </div>
  );
}

function formatDate(date: string) {
  return new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "long", year: "numeric" }).format(new Date(date));
}

function isDefined<T>(value: T | undefined): value is T {
  return value !== undefined;
}
