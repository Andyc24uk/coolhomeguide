import Link from "next/link";
import { ArticleCard } from "@/components/ArticleCard";
import { EuropeClimateExplorer } from "@/components/EuropeClimateExplorer";
import { Signup } from "@/components/Signup";
import { articles } from "@/content/articles";
import { seo } from "@/lib/seo";
import { siteConfig } from "@/lib/site";

export const metadata = seo({
  title: "Climate-informed cooling advice for European homes",
  description: "Climate-informed cooling guides for European homes, with country temperature data, practical heatwave fixes, portable AC advice, and longer-term cooling options.",
  path: "/",
});

const quickChoices = [
  { label: "Portable AC for one room", href: "/best-portable-air-conditioners-uk-europe", text: "When fans are no longer enough and you need a room cooled quickly." },
  { label: "Low-cost fixes", href: "/low-cost-ways-to-keep-home-cool", text: "Shading, night ventilation, fans and small habits that reduce heat gain." },
  { label: "Hot bedroom or loft room", href: "/how-to-cool-bedroom-loft-room", text: "Practical steps for the rooms where heat ruins sleep first." },
  { label: "Renter-friendly cooling", href: "/cooling-options-for-renters", text: "Reversible options for flats, awkward windows and deposit-safe changes." },
];

const heroChoices = [
  {
    label: "🧊 Cool my room tonight",
    href: "#immediate-relief",
    text: "Fast relief for bedrooms, flats and homes that are overheating.",
  },
  {
    label: "🏠 Keep my home cooler next summer",
    href: "#next-summer",
    text: "Long-term improvements, from shading and ventilation to heat pumps.",
  },
  {
    label: "📈 Help me understand what’s happening",
    href: "#climate-explorer",
    text: "Explore trusted climate data and learn why hotter summers are affecting European homes.",
  },
];

const longTermChoices = [
  { label: "Compare AC and heat pumps", href: "/heat-pumps-vs-air-conditioners-europe", text: "Work out which systems cool, which can heat, and what fits your home." },
  { label: "Portable AC vs split AC", href: "/portable-ac-vs-split-ac", text: "Decide when a temporary appliance is enough and when installation makes sense." },
  { label: "Get ready for installer quotes", href: "/installation-guide-ac", text: "Know what to check before asking for AC, mini-split or heat pump quotes." },
  { label: "Shade before you cool", href: "/low-cost-ways-to-keep-home-cool", text: "Start with glass, sun and ventilation before spending on bigger equipment." },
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
        <div className="relative mx-auto grid max-w-6xl gap-7 px-4 pb-7 pt-7 sm:px-6 sm:pt-8 lg:grid-cols-[1fr_0.95fr] lg:items-start lg:gap-8 lg:px-8 lg:pt-10">
          <div>
            <p className="max-w-xl text-[0.68rem] font-bold uppercase tracking-[0.1em] text-terracotta sm:text-xs lg:max-w-none lg:whitespace-nowrap">
              {siteConfig.tagline}
            </p>
            <h1 className="mt-5 max-w-3xl font-serif text-5xl font-bold leading-[1.02] text-ink sm:text-6xl lg:text-7xl">
              It’s too hot.{" "}
              <span className="block">Let’s fix that.</span>
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-ink/74">
              Practical cooling help for European homes, from tonight’s overheated bedroom to next summer’s better plan.
            </p>
            <p className="mt-4 max-w-2xl text-sm font-bold uppercase tracking-[0.14em] text-slate">
              European heat. Practical answers.
            </p>
          </div>
          <div className="rounded-[2rem] border border-ink/10 bg-white/68 p-5 shadow-soft backdrop-blur sm:p-6">
            <h2 className="font-serif text-3xl font-bold leading-tight text-ink">What do you need?</h2>
            <div className="mt-5 grid gap-3">
              {heroChoices.map((choice) => (
                <Link
                  key={choice.href}
                  href={choice.href}
                  className="group rounded-[1.35rem] border border-ink/10 bg-paper p-5 transition hover:-translate-y-1 hover:border-teal hover:bg-white"
                >
                  <span className="block font-serif text-2xl font-bold leading-tight text-ink">{choice.label}</span>
                  <span className="mt-2 block text-sm leading-6 text-ink/68">{choice.text}</span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="immediate-relief" className={`${sectionShell} ${sectionGap} scroll-mt-28`}>
        <div className="mb-5 max-w-3xl">
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-terracotta">Immediate relief</p>
          <h2 className="mt-2 font-serif text-3xl font-bold leading-tight text-ink">Start with the room that needs help first.</h2>
          <p className="mt-3 leading-7 text-ink/68">If one room is unbearable, aim for one useful win: block heat, move air, or cool a closed room properly.</p>
        </div>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {quickChoices.map((choice) => (
            <Link key={choice.href} href={choice.href} className="rounded-[1.5rem] border border-ink/10 bg-white/70 p-5 shadow-soft transition hover:-translate-y-1 hover:bg-white">
              <h3 className="font-serif text-2xl font-bold leading-tight">{choice.label}</h3>
              <p className="mt-3 text-sm leading-6 text-ink/68">{choice.text}</p>
            </Link>
          ))}
        </div>
      </section>

      <section id="next-summer" className={`${sectionShell} ${sectionGap} scroll-mt-28`}>
        <div className="grid gap-5 rounded-[2rem] border border-slate/14 bg-comfort/75 p-6 shadow-soft md:grid-cols-[0.78fr_1.22fr] md:p-8">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-slate">Next summer</p>
            <h2 className="mt-2 font-serif text-3xl font-bold leading-tight text-ink">Plan the fix before the next heatwave rush.</h2>
            <p className="mt-3 leading-7 text-ink/68">Use what you learn this summer to decide whether shading, window changes, split AC or a heat pump is worth it.</p>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {longTermChoices.map((choice) => (
              <Link key={choice.href} href={choice.href} className="rounded-[1.25rem] border border-ink/10 bg-white/70 p-4 transition hover:-translate-y-1 hover:border-teal">
                <h3 className="font-serif text-xl font-bold leading-tight">{choice.label}</h3>
                <p className="mt-2 text-sm leading-6 text-ink/66">{choice.text}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section id="climate-explorer" className={`${sectionShell} ${sectionGap} scroll-mt-28`}>
        <EuropeClimateExplorer />
      </section>

      <section className={`${sectionShell} ${sectionGap}`}>
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-terracotta">Featured guides</p>
            <h2 className="mt-2 font-serif text-4xl font-bold">Choose the right cooling guide</h2>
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
