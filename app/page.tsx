import Link from "next/link";
import { ArticleCard } from "@/components/ArticleCard";
import { Signup } from "@/components/Signup";
import { articles } from "@/content/articles";
import { seo } from "@/lib/seo";
import { siteConfig } from "@/lib/site";

export const metadata = seo({
  title: "Cooling advice for European homes",
  description: "Practical cooling guides for renters, homeowners, flats, bedrooms, portable AC, split AC, heat pumps, and low-cost heatwave fixes.",
  path: "/",
});

const quickChoices = [
  { label: "I need relief this week", href: "/best-portable-air-conditioners-uk-europe", text: "Start here if one room is unbearable and you need a practical fix quickly." },
  { label: "I rent and can't install anything", href: "/cooling-options-for-renters", text: "Deposit-safe fixes for hot flats, awkward windows, and short tenancies." },
  { label: "I own my home and want a proper system", href: "/installation-guide-ac", text: "What to check before you ask installers for AC or mini-split quotes." },
  { label: "I'm comparing AC and heat pumps", href: "/heat-pumps-vs-air-conditioners-europe", text: "Work out which systems cool, which can heat, and what fits your home." },
];

const heroCards = [
  { label: "Portable AC", text: "Quick relief when one room is unbearable.", marks: ["bg-coral", "bg-terracotta", "bg-amber"] },
  { label: "Shading", text: "Block heat before it gets through the glass.", marks: ["bg-amber", "bg-coral", "bg-sage"] },
  { label: "Fans", text: "Useful when chosen and placed properly.", marks: ["bg-sage", "bg-teal", "bg-slate"] },
  { label: "Heat pumps", text: "Permanent cooling that can also heat in winter.", marks: ["bg-teal", "bg-sage", "bg-slate"] },
  { label: "Renters", text: "Reversible fixes that protect your deposit.", marks: ["bg-sage", "bg-teal", "bg-terracotta"] },
  { label: "Install quotes", text: "For when temporary fixes are no longer enough.", marks: ["bg-slate", "bg-teal", "bg-coral"] },
];

const reliefSteps = [
  "Fan",
  "Shading",
  "Portable AC",
  "Split AC",
  "Air-to-air heat pump",
  "Install quote",
];

export default function Home() {
  const featured = articles.slice(0, 6);
  const sectionShell = "mx-auto max-w-6xl px-4 sm:px-6 lg:px-8";
  const sectionGap = "mt-8";

  return (
    <>
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 thermal-band opacity-70" />
        <div className="relative mx-auto grid max-w-6xl gap-8 px-4 pb-8 pt-12 sm:px-6 sm:pt-14 lg:grid-cols-[1.04fr_0.96fr] lg:items-start lg:gap-9 lg:px-8 lg:pt-16">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-terracotta">{siteConfig.tagline}</p>
            <h1 className="mt-5 max-w-4xl font-serif text-5xl font-bold leading-[1.02] text-ink sm:text-6xl lg:text-7xl">
              European homes are getting hotter. Here&apos;s how to cool yours.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-ink/74">
              Clear, practical cooling advice for renters, flat dwellers, families, remote workers, and owners of older homes that were built for winter rather than heatwaves.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link href="/start-here-cooling-options" className="rounded-full bg-ink px-6 py-3 text-center font-bold text-paper shadow-soft hover:bg-terracotta">
                Start with cooling options
              </Link>
              <Link href="/low-cost-ways-to-keep-home-cool" className="rounded-full border border-ink/20 bg-white/60 px-6 py-3 text-center font-bold text-ink hover:border-coral">
                Low-cost fixes
              </Link>
            </div>
          </div>
          <div className="rounded-[2rem] border border-ink/10 bg-white/58 p-4 shadow-soft backdrop-blur sm:p-5 lg:mt-7">
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {heroCards.map((item) => (
                <div key={item.label} className="flex min-h-32 flex-col justify-between rounded-[1.25rem] bg-paper p-4">
                  <div className="flex items-center justify-between gap-3">
                    <div className="h-2 flex-1 rounded-full bg-gradient-to-r from-coral via-amber to-sage" />
                    <span className="flex items-center gap-1.5">
                      {item.marks.map((mark) => (
                        <span key={mark} className={`h-2 w-2 rounded-full ${mark}`} />
                      ))}
                    </span>
                  </div>
                  <div className="pt-5">
                    <p className="font-bold leading-tight">{item.label}</p>
                    <p className="mt-2 text-sm leading-5 text-ink/64">{item.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className={`${sectionShell} ${sectionGap}`}>
        <div className="mb-5 flex items-end justify-between gap-5">
          <h2 className="font-serif text-3xl font-bold leading-tight text-ink">Quick start guides for your situation</h2>
        </div>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {quickChoices.map((choice) => (
            <Link key={choice.href} href={choice.href} className="rounded-[1.5rem] border border-ink/10 bg-white/70 p-5 shadow-soft transition hover:-translate-y-1 hover:bg-white">
              <h2 className="font-serif text-2xl font-bold leading-tight">{choice.label}</h2>
              <p className="mt-3 text-sm leading-6 text-ink/68">{choice.text}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className={`${sectionShell} ${sectionGap}`}>
        <div className="grid gap-6 rounded-[2rem] border border-slate/12 bg-white/60 p-6 shadow-soft md:grid-cols-[0.9fr_1.1fr] md:p-8">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-slate">Illustrative visual</p>
            <h2 className="mt-2 font-serif text-3xl font-bold">Europe is getting hotter</h2>
            <p className="mt-4 leading-7 text-ink/70">
              This space is reserved for a sourced editorial graphic. For now, it simply marks the shift from heat stress toward practical cooling decisions.
            </p>
          </div>
          <div className="rounded-[1.5rem] border border-ink/10 bg-[linear-gradient(135deg,rgba(229,111,88,0.16),rgba(242,168,74,0.14)_42%,rgba(111,141,120,0.16)_100%)] p-5">
            <div className="flex min-h-56 items-end gap-3" aria-label="Illustrative rising heat line placeholder">
              {[35, 46, 42, 58, 66, 74, 86].map((height, index) => (
                <div key={height + index} className="flex flex-1 flex-col justify-end">
                  <div
                    className="rounded-t-full bg-ink/75"
                    style={{ height: `${height}%`, opacity: 0.35 + index * 0.07 }}
                  />
                </div>
              ))}
            </div>
            <p className="mt-4 text-xs font-semibold uppercase tracking-[0.12em] text-ink/58">Illustrative only - replace with sourced data before publishing as a chart.</p>
          </div>
        </div>
      </section>

      <section className={`${sectionShell} ${sectionGap}`}>
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-terracotta">Featured guides</p>
            <h2 className="mt-2 font-serif text-4xl font-bold">Start with the room that&apos;s too hot tonight</h2>
          </div>
          <Link href="/start-here-cooling-options" className="hidden font-bold text-terracotta hover:text-ink sm:block">
            See all options
          </Link>
        </div>
        <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {featured.map((article) => (
            <ArticleCard key={article.slug} article={article} />
          ))}
        </div>
      </section>

      <section className={`${sectionShell} ${sectionGap}`}>
        <div className="grid gap-8 rounded-[2rem] border border-slate/14 bg-comfort/75 p-6 shadow-soft md:grid-cols-[0.95fr_1.05fr] md:p-8">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-slate">Quick relief vs permanent solution</p>
            <h2 className="mt-2 font-serif text-3xl font-bold">A portable AC can be a bridge, not the whole plan.</h2>
            <p className="mt-4 leading-8 text-ink/72">
              Use temporary fixes to get through the heatwave, then use what you learn - which rooms overheat, when they overheat, and what actually helps - to decide whether a quieter, permanent solution is worth it.
            </p>
          </div>
          <div className="rounded-[1.5rem] border border-ink/10 bg-white/65 p-5">
            <div className="grid gap-3 sm:grid-cols-3">
              {reliefSteps.map((step, index) => (
                <div key={step} className="rounded-[1rem] border border-ink/10 bg-paper/80 p-4">
                  <p className="text-xs font-bold uppercase tracking-[0.12em] text-ink/48">{index < 3 ? "Faster" : "Longer-term"}</p>
                  <p className="mt-2 font-bold leading-tight">{step}</p>
                </div>
              ))}
            </div>
            <div className="mt-5 h-2 rounded-full bg-[linear-gradient(90deg,rgba(229,111,88,0.72),rgba(242,168,74,0.58),rgba(111,141,120,0.66),rgba(88,111,124,0.72))]" />
            <p className="mt-4 text-sm leading-6 text-ink/64">A fan or portable AC can be evidence as well as relief: it shows which rooms deserve money, permission, and installer time.</p>
          </div>
        </div>
      </section>

      <section className={`${sectionShell} ${sectionGap}`}>
        <Signup />
      </section>

      <section className={`${sectionShell} ${sectionGap} pb-20`}>
        <div className="rounded-[2rem] bg-ink p-7 text-paper shadow-soft sm:p-9">
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-amber">Coming later</p>
          <h2 className="mt-2 font-serif text-3xl font-bold">Installation quote matching coming later</h2>
          <p className="mt-3 max-w-2xl leading-7 text-paper/72">
            The site is structured to support lead generation for AC installation, heat pumps, and home cooling consultations when you are ready to add partners.
          </p>
        </div>
      </section>
    </>
  );
}
