import type { Product } from "@/content/products";

export function ProductCard({ product }: { product: Product }) {
  return (
    <article className="flex h-full flex-col rounded-[1.5rem] border border-ink/10 bg-white/72 p-5 shadow-soft">
      <div>
        <p className="text-xs font-bold uppercase tracking-[0.14em] text-terracotta">{product.category}</p>
        <h3 className="mt-2 font-serif text-2xl font-bold text-ink">{product.name}</h3>
        <p className="mt-2 text-sm leading-6 text-ink/68">
          <strong>Best for:</strong> {product.bestFor}
        </p>
      </div>
      <div className="mt-5 grid gap-4 text-sm sm:grid-cols-2">
        <div>
          <p className="font-bold">Key features</p>
          <ul className="mt-2 list-disc space-y-1 pl-4 text-ink/72">
            {product.features.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
        <div>
          <p className="font-bold">Approx price</p>
          <p className="mt-2 text-ink/72">{product.priceRange}</p>
        </div>
      </div>
      <div className="mt-5 grid gap-4 text-sm sm:grid-cols-2">
        <div>
          <p className="font-bold text-sage">Pros</p>
          <ul className="mt-2 list-disc space-y-1 pl-4 text-ink/72">
            {product.pros.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
        <div>
          <p className="font-bold text-terracotta">Cons</p>
          <ul className="mt-2 list-disc space-y-1 pl-4 text-ink/72">
            {product.cons.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </div>
      <div className="mt-auto pt-6">
        <a
          href={product.href}
          className="inline-flex w-full items-center justify-center rounded-full bg-ink px-5 py-3 text-sm font-bold text-paper transition hover:bg-terracotta"
        >
          Check price
        </a>
        <p className="mt-2 text-center text-xs text-ink/56">Affiliate link placeholder</p>
      </div>
    </article>
  );
}
