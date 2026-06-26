import climateCache from "@/content/climate/europe-cru-cache.json";

export type ClimatePoint = {
  year: number;
  summerTemperatureC: number;
  anomalyC?: number;
};

export type CountryClimateData = {
  id: string;
  name: string;
  shortName: string;
  mapPosition: { x: number; y: number };
  status: "complete" | "pending";
  periodLabel: string;
  displayPeriodLabel: string;
  baselineLabel: string;
  updateNote: string;
  pendingMessage?: string;
  takeaway: string;
  series?: ClimatePoint[];
};

export const climateSourceNote =
  "Data source: World Bank Climate Change Knowledge Portal, CRU TS 4.09 historical monthly mean surface air temperature.";

export const climateMethodNote =
  "Values are country-level June-August averages calculated from monthly data. They should not be read as city-specific heatwave forecasts.";

const cachedCountries = climateCache.countries as Record<
  string,
  { status: "complete" | "pending"; series?: ClimatePoint[]; message?: string }
>;

const sourceMeta = climateCache.source;
const displayStartYear = 1980;

const countryDefinitions = [
  {
    id: "united-kingdom",
    name: "United Kingdom",
    shortName: "UK",
    mapPosition: { x: 28, y: 30 },
    status: "pending",
    periodLabel: "1980-2024 target",
    displayPeriodLabel: "1980-2024",
    baselineLabel: "1991-2020 baseline target",
    takeaway:
      "UK homes often retain heat well in winter, but that can make bedrooms and loft rooms uncomfortable during warmer summers.",
  },
  {
    id: "france",
    name: "France",
    shortName: "FR",
    mapPosition: { x: 38, y: 50 },
    status: "pending",
    periodLabel: "1980-2024 target",
    displayPeriodLabel: "1980-2024",
    baselineLabel: "1991-2020 baseline target",
    takeaway:
      "French homes vary widely by region, but hotter summers make shading, night ventilation and room-by-room cooling more important.",
  },
  {
    id: "germany",
    name: "Germany",
    shortName: "DE",
    mapPosition: { x: 50, y: 42 },
    status: "pending",
    periodLabel: "1980-2024 target",
    displayPeriodLabel: "1980-2024",
    baselineLabel: "1991-2020 baseline target",
    takeaway:
      "Well-insulated homes can reduce winter heating demand, but summer overheating is becoming a bigger concern.",
  },
  {
    id: "spain",
    name: "Spain",
    shortName: "ES",
    mapPosition: { x: 30, y: 72 },
    status: "pending",
    periodLabel: "1980-2024 target",
    displayPeriodLabel: "1980-2024",
    baselineLabel: "1991-2020 baseline target",
    takeaway:
      "Cooling is already part of daily life in many regions, but hotter summers increase pressure on energy use and indoor comfort.",
  },
  {
    id: "italy",
    name: "Italy",
    shortName: "IT",
    mapPosition: { x: 55, y: 68 },
    status: "pending",
    periodLabel: "1980-2024 target",
    displayPeriodLabel: "1980-2024",
    baselineLabel: "1991-2020 baseline target",
    takeaway:
      "Cooling is already part of daily life in many regions, but hotter summers increase pressure on energy use and indoor comfort.",
  },
  {
    id: "netherlands",
    name: "Netherlands",
    shortName: "NL",
    mapPosition: { x: 45, y: 34 },
    status: "pending",
    periodLabel: "1980-2024 target",
    displayPeriodLabel: "1980-2024",
    baselineLabel: "1991-2020 baseline target",
    takeaway:
      "Dense housing, flats and limited external AC options make low-disruption cooling choices especially relevant.",
  },
  {
    id: "portugal",
    name: "Portugal",
    shortName: "PT",
    mapPosition: { x: 20, y: 72 },
    status: "pending",
    periodLabel: "1980-2024 target",
    displayPeriodLabel: "1980-2024",
    baselineLabel: "1991-2020 baseline target",
    takeaway:
      "Cooling is already part of daily life in many regions, but hotter summers increase pressure on energy use and indoor comfort.",
  },
  {
    id: "greece",
    name: "Greece",
    shortName: "GR",
    mapPosition: { x: 70, y: 78 },
    status: "pending",
    periodLabel: "1980-2024 target",
    displayPeriodLabel: "1980-2024",
    baselineLabel: "1991-2020 baseline target",
    takeaway:
      "Cooling is already part of daily life in many regions, but hotter summers increase pressure on energy use and indoor comfort.",
  },
  {
    id: "ireland",
    name: "Ireland",
    shortName: "IE",
    mapPosition: { x: 21, y: 33 },
    status: "pending",
    periodLabel: "1980-2024 target",
    displayPeriodLabel: "1980-2024",
    baselineLabel: "1991-2020 baseline target",
    takeaway:
      "Milder summers can still strain homes that trap heat overnight, especially bedrooms, loft rooms and compact flats.",
  },
  {
    id: "poland",
    name: "Poland",
    shortName: "PL",
    mapPosition: { x: 64, y: 42 },
    status: "pending",
    periodLabel: "1980-2024 target",
    displayPeriodLabel: "1980-2024",
    baselineLabel: "1991-2020 baseline target",
    takeaway:
      "Warmer summers make shading, ventilation timing and room-by-room cooling more relevant for homes built around winter comfort.",
  },
];

export const europeClimateCountries: CountryClimateData[] = countryDefinitions.map((country) => {
  const cached = cachedCountries[country.id];
  return {
    ...country,
    status: cached?.status ?? "pending",
    periodLabel: sourceMeta.period,
    displayPeriodLabel: sourceMeta.displayPeriod,
    baselineLabel: sourceMeta.baseline,
    updateNote: sourceMeta.updateNote,
    pendingMessage: cached?.message,
    series: cached?.series?.filter((point) => point.year >= displayStartYear) ?? [],
  };
});
