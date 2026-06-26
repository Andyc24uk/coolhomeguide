import Link from "next/link";
import { notFound } from "next/navigation";
import {
  climateMethodNote,
  climateSourceNote,
  europeClimateCountries,
  type CountryClimateData,
} from "@/content/europeClimateData";
import { ClimateLineChart } from "@/components/ClimateLineChart";
import { absoluteUrl, seo } from "@/lib/seo";
import { siteConfig } from "@/lib/site";

const countryCopy: Record<
  string,
  {
    metaDescription: string;
    homeContext: string;
    guideLinks: { href: string; label: string }[];
  }
> = {
  "united-kingdom": {
    metaDescription:
      "United Kingdom summer temperature trend from World Bank CCKP CRU TS 4.09 data, with practical cooling context for UK homes.",
    homeContext:
      "In the UK, many homes are good at holding winter warmth. During heatwaves, that can make loft rooms, bedrooms, older terraces and top-floor flats slow to cool, especially when heat builds over several days.",
    guideLinks: [
      { href: "/air-conditioning-uk-homes-worth-it", label: "Is AC worth it for UK homes?" },
      { href: "/how-to-cool-bedroom-loft-room", label: "Cool a bedroom or loft room" },
    ],
  },
  france: {
    metaDescription:
      "France summer temperature trend from World Bank CCKP CRU TS 4.09 data, with practical cooling context for French homes.",
    homeContext:
      "French homes vary widely by region and construction. Shutters, stone walls and apartments can all behave differently, but hotter summers make early shading, night ventilation and room-by-room cooling more important in many homes.",
    guideLinks: [
      { href: "/low-cost-ways-to-keep-home-cool", label: "Low-cost ways to keep a home cool" },
      { href: "/cooling-options-for-renters", label: "Cooling options for renters" },
    ],
  },
  germany: {
    metaDescription:
      "Germany summer temperature trend from World Bank CCKP CRU TS 4.09 data, with practical cooling context for German homes.",
    homeContext:
      "Well-insulated homes can reduce winter heating demand, but apartments and bedrooms may still overheat in summer. For some households, shading and ventilation are enough; others may compare portable AC, split AC or air-to-air heat pumps.",
    guideLinks: [
      { href: "/heat-pumps-vs-air-conditioners-europe", label: "Heat pumps vs air conditioners" },
      { href: "/installation-guide-ac", label: "What to know before getting quotes" },
    ],
  },
  spain: {
    metaDescription:
      "Spain summer temperature trend from World Bank CCKP CRU TS 4.09 data, with practical cooling context for Spanish homes.",
    homeContext:
      "Cooling is already part of daily life in many parts of Spain, but hotter summers can increase pressure on energy use and indoor comfort. Shade, room choice, ventilation timing and efficient installed systems all matter.",
    guideLinks: [
      { href: "/portable-ac-vs-split-ac", label: "Portable AC vs split AC" },
      { href: "/installation-guide-ac", label: "What to know before getting quotes" },
    ],
  },
  italy: {
    metaDescription:
      "Italy summer temperature trend from World Bank CCKP CRU TS 4.09 data, with practical cooling context for Italian homes.",
    homeContext:
      "Cooling is common in many Italian regions, but heat can still build in apartments, older buildings and bedrooms. The practical question is often how to reduce heat gain first, then cool the rooms that matter most.",
    guideLinks: [
      { href: "/portable-ac-vs-split-ac", label: "Portable AC vs split AC" },
      { href: "/low-cost-ways-to-keep-home-cool", label: "Low-cost ways to keep a home cool" },
    ],
  },
  netherlands: {
    metaDescription:
      "Netherlands summer temperature trend from World Bank CCKP CRU TS 4.09 data, with practical cooling context for Dutch homes.",
    homeContext:
      "Dense housing, flats and rules around external units can make low-disruption cooling choices especially relevant in the Netherlands. Renters and apartment owners may need reversible fixes before considering installed systems.",
    guideLinks: [
      { href: "/cooling-options-for-renters", label: "Cooling options for renters" },
      { href: "/best-portable-air-conditioners-uk-europe", label: "Portable AC buying guide" },
    ],
  },
  portugal: {
    metaDescription:
      "Portugal summer temperature trend from World Bank CCKP CRU TS 4.09 data, with practical cooling context for Portuguese homes.",
    homeContext:
      "Cooling is already familiar in many parts of Portugal, but hotter summers can make comfort and energy use harder to balance. Shading, night ventilation and efficient room-by-room cooling can all reduce strain.",
    guideLinks: [
      { href: "/portable-ac-vs-split-ac", label: "Portable AC vs split AC" },
      { href: "/heat-pumps-vs-air-conditioners-europe", label: "Heat pumps vs air conditioners" },
    ],
  },
  greece: {
    metaDescription:
      "Greece summer temperature trend from World Bank CCKP CRU TS 4.09 data, with practical cooling context for Greek homes.",
    homeContext:
      "In many parts of Greece, cooling is already a normal part of summer. Hotter summers may still increase pressure on bedrooms, apartments and energy bills, especially where shading or efficient systems are limited.",
    guideLinks: [
      { href: "/portable-ac-vs-split-ac", label: "Portable AC vs split AC" },
      { href: "/installation-guide-ac", label: "What to know before getting quotes" },
    ],
  },
  ireland: {
    metaDescription:
      "Ireland summer temperature trend from World Bank CCKP CRU TS 4.09 data, with practical cooling context for Irish homes.",
    homeContext:
      "Irish homes have often been built around mild, wet conditions rather than sustained summer heat. Even modest warming can make still bedrooms, compact flats and well-insulated rooms less comfortable during hot spells.",
    guideLinks: [
      { href: "/how-to-cool-bedroom-loft-room", label: "Cool a bedroom or loft room" },
      { href: "/low-cost-ways-to-keep-home-cool", label: "Low-cost ways to keep a home cool" },
    ],
  },
  poland: {
    metaDescription:
      "Poland summer temperature trend from World Bank CCKP CRU TS 4.09 data, with practical cooling context for Polish homes.",
    homeContext:
      "In Poland, urban apartments and improving household expectations can make summer overheating more noticeable. Shading, ventilation timing and efficient cooling choices may become more relevant as hot spells feel less exceptional.",
    guideLinks: [
      { href: "/cooling-options-for-renters", label: "Cooling options for renters" },
      { href: "/heat-pumps-vs-air-conditioners-europe", label: "Heat pumps vs air conditioners" },
    ],
  },
};

export function generateStaticParams() {
  return europeClimateCountries.map((country) => ({ country: country.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ country: string }> }) {
  const { country: countryId } = await params;
  const country = getCountry(countryId);
  if (!country) return {};

  const copy = countryCopy[country.id];
  return seo({
    title: `${country.name} summer temperature trend`,
    description: copy.metaDescription,
    path: `/climate/${country.id}`,
  });
}

export default async function ClimateCountryPage({ params }: { params: Promise<{ country: string }> }) {
  const { country: countryId } = await params;
  const country = getCountry(countryId);
  if (!country) notFound();

  const copy = countryCopy[country.id];
  const summary = getSummary(country);
  const pageUrl = absoluteUrl(`/climate/${country.id}`);
  const schema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: `${country.name} summer temperature trend`,
    description: copy.metaDescription,
    url: pageUrl,
    publisher: { "@type": "Organization", name: siteConfig.name },
    about: {
      "@type": "Dataset",
      name: "CRU TS 4.09 historical monthly mean surface air temperature",
      creator: "World Bank Climate Change Knowledge Portal",
    },
  };

  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <section className="thermal-band border-b border-ink/10">
        <div className="mx-auto max-w-5xl px-4 py-14 sm:px-6 lg:px-8">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-terracotta">Country climate guide</p>
          <h1 className="mt-4 font-serif text-4xl font-bold leading-tight text-ink sm:text-6xl">
            {country.name} summer temperature trend
          </h1>
          <p className="mt-5 max-w-3xl text-lg leading-8 text-ink/74">
            A country-level view of average June-August temperature from 1980 to 2024, using World Bank CCKP / CRU TS 4.09 monthly data.
          </p>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-8 px-4 py-10 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:px-8">
        <div className="rounded-[2rem] border border-slate/12 bg-white/70 p-5 shadow-soft md:p-7">
          <div>
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-slate">Displayed period</p>
              <h2 className="mt-2 font-serif text-3xl font-bold">1980-2024</h2>
            </div>
          </div>
          <div className="mt-6">
            <ClimateLineChart data={country.series ?? []} variant="large" label={`${country.name} average summer temperature, 1980 to 2024`} />
          </div>
          <div className="mt-5 grid gap-3 sm:grid-cols-3">
            <Metric label="1980 value" value={summary.start} />
            <Metric label="Latest value" value={summary.latest} />
            <Metric label="Change" value={summary.change} />
          </div>
        </div>

        <aside className="space-y-5">
          <div className="rounded-[1.5rem] border border-ink/10 bg-paper/85 p-5 shadow-soft">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-terracotta">What this means for homes</p>
            <p className="mt-3 leading-7 text-ink/74">{copy.homeContext}</p>
            <p className="mt-3 leading-7 text-ink/74">{country.takeaway}</p>
          </div>

          <div className="rounded-[1.5rem] border border-teal/20 bg-white/68 p-5 shadow-soft">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-slate">Source and limits</p>
            <div className="mt-3 space-y-2 text-sm leading-6 text-ink/66">
              <p>{climateSourceNote}</p>
              <p>{climateMethodNote}</p>
              <p>These values can help set context, but they do not prove how any individual building will perform during a heatwave.</p>
            </div>
          </div>
        </aside>
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-16 sm:px-6 lg:px-8">
        <div className="rounded-[2rem] border border-ink/10 bg-comfort/75 p-6 shadow-soft md:p-8">
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-slate">Next steps</p>
          <h2 className="mt-2 font-serif text-3xl font-bold">Turn the climate context into a cooling plan</h2>
          <div className="mt-6 grid gap-3 md:grid-cols-2 lg:grid-cols-4">
            <GuideLink href="/#climate-explorer" label="Back to the homepage climate explorer" />
            <GuideLink href="/start-here-cooling-options" label="Start Here / Cooling Options" />
            {copy.guideLinks.map((link) => (
              <GuideLink key={link.href} href={link.href} label={link.label} />
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}

function Metric({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-[1rem] border border-ink/10 bg-white/70 p-4">
      <p className="text-xs font-bold uppercase tracking-[0.12em] text-ink/48">{label}</p>
      <p className="mt-2 font-serif text-2xl font-bold text-ink">{value}</p>
    </div>
  );
}

function GuideLink({ href, label }: { href: string; label: string }) {
  return (
    <Link href={href} className="rounded-[1.25rem] border border-ink/10 bg-white/70 p-4 font-bold leading-tight text-ink transition hover:-translate-y-1 hover:border-teal">
      {label}
    </Link>
  );
}

function getCountry(countryId: string) {
  return europeClimateCountries.find((country) => country.id === countryId);
}

function getSummary(country: CountryClimateData) {
  const series = country.series ?? [];
  if (!series.length) return { start: "Pending", latest: "Pending", change: "Pending" };

  const first = series[0];
  const latest = series[series.length - 1];
  const change = latest.summerTemperatureC - first.summerTemperatureC;

  return {
    start: `${formatTemperature(first.summerTemperatureC)}`,
    latest: `${latest.year}: ${formatTemperature(latest.summerTemperatureC)}`,
    change: `${change >= 0 ? "+" : ""}${change.toFixed(1)}C`,
  };
}

function formatTemperature(value: number) {
  return `${value.toFixed(1)}C`;
}
