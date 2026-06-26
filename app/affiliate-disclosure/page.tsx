import { seo } from "@/lib/seo";
import { siteConfig } from "@/lib/site";

export const metadata = seo({
  title: "Affiliate Disclosure",
  description: "Affiliate disclosure for Cool Home Guide, including how placeholder product recommendation links are intended to work.",
  path: "/affiliate-disclosure",
});

export default function AffiliateDisclosurePage() {
  return (
    <section className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8">
      <p className="text-xs font-bold uppercase tracking-[0.16em] text-terracotta">Disclosure</p>
      <h1 className="mt-4 font-serif text-4xl font-bold leading-tight sm:text-5xl">Affiliate disclosure</h1>
      <div className="article-body mt-8 text-ink/76">
        <p>
          {siteConfig.name} may earn a commission if you click an affiliate link and buy a product or service. This should not affect the price you pay.
        </p>
        <p>
          As an Amazon Associate I earn from qualifying purchases.
        </p>
        <p>
          At launch, product cards and buttons use placeholder links only. They are included so the site structure is ready for future affiliate partnerships after products and retailers have been reviewed.
        </p>
        <p>
          Cooling advice on this site is informational. For installed systems, electrical work, building permissions, or safety-sensitive decisions, speak with a qualified installer or relevant local authority.
        </p>
      </div>
    </section>
  );
}
