import fs from "node:fs/promises";
import path from "node:path";

const outputPath = path.join(process.cwd(), "content/climate/europe-cru-cache.json");
const baselineYears = { start: 1991, end: 2020 };
const source = {
  name: "World Bank Climate Change Knowledge Portal / CRU TS 4.09",
  dataset: "cru-x0.5 / tas / historical / cru_ts4.09",
  apiTemplate:
    "https://cckpapi.worldbank.org/cckp/v1/cru-x0.5_timeseries_tas_timeseries_monthly_1901-2024_mean_historical_cru_ts4.09_mean/{iso3}?_format=json",
  period: "1901-2024",
  displayPeriod: "1980-2024",
  baseline: "1991-2020",
  updateNote: "This module uses the latest country-level CRU TS 4.09 monthly values currently available through the World Bank CCKP API.",
};

const countries = [
  ["united-kingdom", "GBR"],
  ["france", "FRA"],
  ["germany", "DEU"],
  ["spain", "ESP"],
  ["italy", "ITA"],
  ["netherlands", "NLD"],
  ["portugal", "PRT"],
  ["greece", "GRC"],
  ["ireland", "IRL"],
  ["poland", "POL"],
];

const pendingMessage =
  "World Bank CCKP API returned no usable monthly CRU TS 4.09 country-level temperature values for this country.";

const result = { source, countries: {} };

for (const [id, iso3] of countries) {
  const url = source.apiTemplate.replace("{iso3}", iso3);
  result.countries[id] = await fetchCountrySeries(iso3, url);
}

const nextContent = `${JSON.stringify(result, null, 2)}\n`;
let existing = "";
try {
  existing = await fs.readFile(outputPath, "utf8");
} catch {
  // File will be created below.
}

if (existing !== nextContent) {
  await fs.mkdir(path.dirname(outputPath), { recursive: true });
  await fs.writeFile(outputPath, nextContent);
  console.log(`Updated ${outputPath}`);
} else {
  console.log("Climate cache already up to date.");
}

async function fetchCountrySeries(iso3, url) {
  try {
    const response = await fetch(url, { headers: { accept: "application/json", "user-agent": "CoolHomeGuide/1.0" } });
    if (!response.ok) {
      return pending(iso3, `World Bank CCKP API returned HTTP ${response.status} for ${url}.`);
    }

    const payload = await response.json();
    const monthly = payload?.data?.[iso3] ?? payload?.data?.tas?.[iso3];
    if (!monthly || !Object.keys(monthly).length) {
      return pending(iso3, pendingMessage, url);
    }

    const series = buildSummerSeries(monthly);
    if (!series.length) {
      return pending(iso3, "World Bank CCKP API returned data, but no complete June-July-August country-year groups could be computed.", url);
    }

    return { iso3, status: "complete", sourceUrl: url, series };
  } catch (error) {
    return pending(iso3, `World Bank CCKP API fetch failed: ${error instanceof Error ? error.message : String(error)}.`, url);
  }
}

function buildSummerSeries(monthly) {
  const years = new Map();
  for (const [date, rawValue] of Object.entries(monthly)) {
    const match = /^(\d{4})-(\d{2})$/.exec(date);
    if (!match) continue;
    const year = Number(match[1]);
    const month = Number(match[2]);
    if (![6, 7, 8].includes(month)) continue;
    const value = Number(rawValue);
    if (!Number.isFinite(value)) continue;
    const values = years.get(year) ?? [];
    values.push(value);
    years.set(year, values);
  }

  const summer = [...years.entries()]
    .filter(([, values]) => values.length === 3)
    .map(([year, values]) => ({
      year,
      summerTemperatureC: round1(values.reduce((sum, value) => sum + value, 0) / values.length),
    }))
    .sort((a, b) => a.year - b.year);

  const baselineValues = summer.filter((point) => point.year >= baselineYears.start && point.year <= baselineYears.end);
  if (baselineValues.length) {
    const baseline =
      baselineValues.reduce((sum, point) => sum + point.summerTemperatureC, 0) / baselineValues.length;
    return summer.map((point) => ({
      ...point,
      anomalyC: round1(point.summerTemperatureC - baseline),
    }));
  }

  return summer;
}

function pending(iso3, message, sourceUrl = source.apiTemplate.replace("{iso3}", iso3)) {
  return { iso3, status: "pending", sourceUrl, series: [], message };
}

function round1(value) {
  return Math.round(value * 10) / 10;
}
