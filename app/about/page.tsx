import Link from "next/link";
import { seo } from "@/lib/seo";
import { siteConfig } from "@/lib/site";

export const metadata = seo({
  title: "About",
  description: "About Cool Home Guide, a practical cooling advice site for European homes that were not designed for hotter summers.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <PageShell eyebrow="About" title="Practical cooling advice for homes that were built for a cooler climate.">
      <p>
        {siteConfig.name} is an independent guide to cooling UK and European homes during hotter summers. The focus is practical: what helps tonight, what helps this summer, and what might be worth installing before heat becomes routine.
      </p>
      <p>
        The site is written for renters, homeowners, flat dwellers, families, remote workers, and people in older homes where heat now lingers long after sunset.
      </p>
      <blockquote className="mt-6 rounded-[1.5rem] border border-slate/14 bg-comfort/75 p-5 font-serif text-lg italic leading-8 text-ink/78">
        Cool Home Guide exists to help people make practical, evidence-based decisions about keeping their homes comfortable as European summers become warmer. We aim to explain rather than sensationalise, compare rather than promote, and recommend products only where they genuinely solve the problem being discussed.
      </blockquote>
      <p>
        Product recommendation areas are prepared for affiliate links, but the current launch version uses placeholders. Installation quote matching may be added later for readers who want help comparing AC, mini-split, heat pump, or home cooling consultation options.
      </p>
      <Link className="mt-8 inline-flex rounded-full bg-ink px-6 py-3 font-bold text-paper hover:bg-terracotta" href="/start-here-cooling-options">
        Start with the cooling guide
      </Link>
    </PageShell>
  );
}

function PageShell({ eyebrow, title, children }: { eyebrow: string; title: string; children: React.ReactNode }) {
  return (
    <section className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8">
      <p className="text-xs font-bold uppercase tracking-[0.16em] text-terracotta">{eyebrow}</p>
      <h1 className="mt-4 font-serif text-4xl font-bold leading-tight sm:text-5xl">{title}</h1>
      <div className="article-body mt-8 text-ink/76">{children}</div>
    </section>
  );
}
