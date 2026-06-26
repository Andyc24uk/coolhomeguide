"use client";

import Link from "next/link";
import { useState } from "react";
import {
  climateMethodNote,
  climateSourceNote,
  europeClimateCountries,
  type CountryClimateData,
} from "@/content/europeClimateData";
import { ClimateLineChart } from "@/components/ClimateLineChart";
import { europeMapPaths } from "@/content/europeMapPaths";

const activeMapCountries: Record<string, string> = {
  GB: "united-kingdom",
  IE: "ireland",
  FR: "france",
  DE: "germany",
  NL: "netherlands",
  ES: "spain",
  PT: "portugal",
  IT: "italy",
  GR: "greece",
  PL: "poland",
};

const hiddenMapCountries = new Set(["AM", "CY", "GE", "IS", "TR"]);

export function EuropeClimateExplorer() {
  const [selectedId, setSelectedId] = useState(europeClimateCountries[0].id);

  const selected = europeClimateCountries.find((country) => country.id === selectedId) ?? europeClimateCountries[0];
  const summary = getSummary(selected);

  return (
    <section className="rounded-[2rem] border border-slate/12 bg-white/66 p-5 shadow-soft md:p-6">
      <div>
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-slate">Climate data</p>
          <h2 className="mt-2 font-serif text-2xl font-bold leading-tight text-ink sm:text-3xl md:whitespace-nowrap">
            Europe is getting hotter
          </h2>
        </div>
        <p className="mt-2 max-w-4xl text-sm leading-6 text-ink/70">
          Explore how average summer temperatures have changed across selected European countries since 1980.
        </p>
      </div>

      <div className="mt-5 grid gap-5 lg:grid-cols-[0.36fr_0.64fr] lg:items-stretch">
        <div className="rounded-[1.5rem] border border-ink/10 bg-paper/85 p-4 sm:p-5">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-terracotta">Selected country</p>
            <h3 className="mt-1 font-serif text-3xl font-bold leading-tight">{selected.name}</h3>
            <p className="mt-1 text-sm font-bold text-ink/52">{selected.displayPeriodLabel}</p>
          </div>

          <div className="mt-4">
            {selected.status === "complete" && selected.series?.length ? (
              <ClimateLineChart data={selected.series} variant="compact" label={`${selected.name} average summer temperature, 1980 to 2024`} />
            ) : (
              <PendingChart countryName={selected.name} />
            )}
          </div>

          <div className="mt-4 grid gap-3 sm:grid-cols-3">
            <Metric label="First displayed year" value={summary.start} />
            <Metric label="Latest year" value={summary.latest} />
            <Metric label="Change" value={summary.change} />
          </div>

          <div className="mt-4">
            <Link
              href={`/climate/${selected.id}`}
              className="inline-flex justify-center rounded-full bg-ink px-5 py-3 text-sm font-bold text-paper transition hover:bg-terracotta"
            >
              Explore the data
            </Link>
          </div>
        </div>

        <EuropeMap selectedId={selected.id} onSelect={setSelectedId} />
      </div>

      <div className="mt-5 rounded-[1.5rem] border border-ink/10 bg-paper/85 p-4 sm:p-5">
        <p className="text-xs font-bold uppercase tracking-[0.14em] text-terracotta">Choose a country</p>
        <div className="mt-4 grid gap-2 sm:grid-cols-2 lg:grid-cols-5">
          {europeClimateCountries.map((country) => (
            <button
              key={country.id}
              type="button"
              onClick={() => setSelectedId(country.id)}
              className={`rounded-full border px-4 py-2 text-center text-sm font-bold transition ${
                country.id === selected.id
                  ? "border-slate bg-slate text-paper"
                  : "border-ink/10 bg-white/64 text-ink hover:border-teal"
              }`}
              aria-pressed={country.id === selected.id}
            >
              {country.name}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-4 space-y-1 text-xs leading-5 text-ink/58">
        <p>{climateSourceNote}</p>
        <p>{climateMethodNote}</p>
        <p>Europe map based on SimpleMaps.com.</p>
        {selected.pendingMessage ? <p>{selected.pendingMessage}</p> : null}
      </div>
    </section>
  );
}

function EuropeMap({ selectedId, onSelect }: { selectedId: string; onSelect: (id: string) => void }) {
  return (
    <div className="overflow-hidden rounded-[1.5rem] border border-slate/18 bg-[linear-gradient(135deg,rgba(229,111,88,0.12),rgba(242,168,74,0.1)_42%,rgba(111,150,146,0.18)_100%)] p-3 sm:p-4">
      <div className="flex min-h-[21rem] items-center justify-center overflow-hidden rounded-[1.15rem] bg-paper/56 p-3 sm:min-h-[23rem] sm:p-4">
        <svg
          viewBox="238 250 552 398"
          role="img"
          aria-label="Europe map with selected Cool Home Guide climate countries"
          preserveAspectRatio="xMidYMid meet"
          className="h-full w-full"
        >
          {europeMapPaths.map((country) => {
            if (hiddenMapCountries.has(country.id)) return null;

            const countryId = activeMapCountries[country.id];
            const active = countryId === selectedId;
            const clickable = Boolean(countryId);

            return (
              <path
                key={country.id}
                d={country.d}
                role={clickable ? "button" : undefined}
                tabIndex={clickable ? 0 : undefined}
                aria-label={clickable ? `Select ${country.name}` : country.name}
                onClick={clickable ? () => onSelect(countryId) : undefined}
                onKeyDown={
                  clickable
                    ? (event) => {
                        if (event.key === "Enter" || event.key === " ") {
                          event.preventDefault();
                          onSelect(countryId);
                        }
                      }
                    : undefined
                }
                className={`outline-none transition ${
                  active
                    ? "fill-coral stroke-ink"
                    : clickable
                      ? "cursor-pointer fill-teal/70 stroke-paper hover:fill-terracotta focus:fill-terracotta"
                      : "fill-slate/16 stroke-white/55"
                }`}
                strokeWidth={active ? 1.6 : clickable ? 1.1 : 0.7}
              >
                <title>{country.name}</title>
              </path>
            );
          })}
        </svg>
      </div>
    </div>
  );
}

function PendingChart({ countryName }: { countryName: string }) {
  return (
    <div className="flex min-h-48 items-center justify-center rounded-[1.25rem] border border-dashed border-ink/18 bg-white/55 p-5 text-center">
      <div>
        <p className="font-serif text-2xl font-bold text-ink">Data pending</p>
        <p className="mt-3 max-w-md text-sm leading-6 text-ink/64">
          No summer temperature trend line is drawn for {countryName} until verified CRU TS 4.09 country averages are added.
        </p>
      </div>
    </div>
  );
}

function Metric({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-[1rem] border border-ink/10 bg-white/65 p-4">
      <p className="text-xs font-bold uppercase tracking-[0.12em] text-ink/48">{label}</p>
      <p className="mt-2 font-serif text-xl font-bold text-ink">{value}</p>
    </div>
  );
}

function getSummary(country: CountryClimateData) {
  const series = country.series ?? [];
  if (country.status !== "complete" || !series.length) {
    return { start: "Pending", latest: "Pending", change: "Pending" };
  }

  const first = series[0];
  const latest = series[series.length - 1];
  const change = latest.summerTemperatureC - first.summerTemperatureC;

  return {
    start: `${first.year}: ${formatTemperature(first.summerTemperatureC)}`,
    latest: `${latest.year}: ${formatTemperature(latest.summerTemperatureC)}`,
    change: `${change >= 0 ? "+" : ""}${change.toFixed(1)}C`,
  };
}

function formatTemperature(value: number) {
  return `${value.toFixed(1)}C`;
}
