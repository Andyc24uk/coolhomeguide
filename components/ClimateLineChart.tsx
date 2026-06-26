import type { ClimatePoint } from "@/content/europeClimateData";

type ClimateLineChartProps = {
  data: ClimatePoint[];
  variant?: "compact" | "large";
  label?: string;
};

const xTicks = [1980, 1990, 2000, 2010, 2020, 2024];

export function ClimateLineChart({
  data,
  variant = "compact",
  label = "Average June-August temperature line chart from 1980 to 2024",
}: ClimateLineChartProps) {
  const points = data.filter((point) => typeof point.summerTemperatureC === "number");

  if (!points.length) {
    return (
      <div className="flex min-h-48 items-center justify-center rounded-[1.25rem] border border-dashed border-ink/18 bg-white/55 p-5 text-center text-sm font-bold text-ink/58">
        Data pending
      </div>
    );
  }

  const width = 640;
  const height = variant === "large" ? 330 : 230;
  const margin = variant === "large" ? { top: 24, right: 22, bottom: 46, left: 58 } : { top: 20, right: 18, bottom: 38, left: 48 };
  const chartWidth = width - margin.left - margin.right;
  const chartHeight = height - margin.top - margin.bottom;
  const firstYear = points[0].year;
  const lastYear = points[points.length - 1].year;
  const values = points.map((point) => point.summerTemperatureC);
  const minValue = Math.min(...values);
  const maxValue = Math.max(...values);
  const yMin = Math.floor(minValue - 0.5);
  const yMax = Math.ceil(maxValue + 0.5);
  const yRange = yMax - yMin || 1;
  const visibleXTicks = xTicks.filter((year) => year >= firstYear && year <= lastYear);
  const yTicks = [yMax, roundToHalf((yMin + yMax) / 2), yMin];

  const getX = (year: number) => margin.left + ((year - firstYear) / (lastYear - firstYear || 1)) * chartWidth;
  const getY = (value: number) => margin.top + (1 - (value - yMin) / yRange) * chartHeight;

  const polylinePoints = points.map((point) => `${getX(point.year).toFixed(2)},${getY(point.summerTemperatureC).toFixed(2)}`).join(" ");
  const compact = variant === "compact";
  const textColor = "rgba(23,32,42,0.58)";

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      className={`${compact ? "h-52" : "h-80"} w-full rounded-[1.25rem] border border-ink/10 bg-white/65`}
      role="img"
      aria-label={label}
    >
      <title>{label}</title>
      <desc>Line chart plotting each year&apos;s country-level June-August average temperature from World Bank CCKP / CRU TS 4.09 data.</desc>

      <rect x="0" y="0" width={width} height={height} rx="20" fill="rgba(255,255,255,0.38)" />

      {yTicks.map((tick) => {
        const y = getY(tick);
        return (
          <g key={`y-${tick}`}>
            <line
              x1={margin.left}
              x2={width - margin.right}
              y1={y}
              y2={y}
              stroke="rgba(23,32,42,0.11)"
              strokeWidth="1"
              vectorEffect="non-scaling-stroke"
            />
            <text x={margin.left - 10} y={y + 4} textAnchor="end" fontSize={compact ? 18 : 16} fontWeight="700" fill={textColor}>
              {formatTick(tick)}
            </text>
          </g>
        );
      })}

      {visibleXTicks.map((year) => {
        const x = getX(year);
        const showCompactTick = !compact || year === firstYear || year === 2000 || year === 2020 || year === lastYear;
        if (!showCompactTick) return null;
        return (
          <g key={`x-${year}`}>
            <line
              x1={x}
              x2={x}
              y1={margin.top}
              y2={height - margin.bottom}
              stroke="rgba(23,32,42,0.07)"
              strokeWidth="1"
              vectorEffect="non-scaling-stroke"
            />
            <text x={x} y={height - margin.bottom + 27} textAnchor="middle" fontSize={compact ? 18 : 16} fontWeight="700" fill={textColor}>
              {year}
            </text>
          </g>
        );
      })}

      <line
        x1={margin.left}
        x2={width - margin.right}
        y1={height - margin.bottom}
        y2={height - margin.bottom}
        stroke="rgba(23,32,42,0.16)"
        strokeWidth="1.2"
        vectorEffect="non-scaling-stroke"
      />
      <line
        x1={margin.left}
        x2={margin.left}
        y1={margin.top}
        y2={height - margin.bottom}
        stroke="rgba(23,32,42,0.13)"
        strokeWidth="1.2"
        vectorEffect="non-scaling-stroke"
      />

      <polyline
        fill="none"
        stroke="#e56f58"
        strokeWidth={compact ? 4 : 3.5}
        strokeLinecap="round"
        strokeLinejoin="round"
        vectorEffect="non-scaling-stroke"
        points={polylinePoints}
      />

      <circle cx={getX(points[0].year)} cy={getY(points[0].summerTemperatureC)} r={compact ? 4.2 : 3.8} fill="#f2a84a" stroke="#fff8ed" strokeWidth="2" />
      <circle
        cx={getX(points[points.length - 1].year)}
        cy={getY(points[points.length - 1].summerTemperatureC)}
        r={compact ? 4.6 : 4.2}
        fill="#e56f58"
        stroke="#fff8ed"
        strokeWidth="2"
      />
    </svg>
  );
}

function roundToHalf(value: number) {
  return Math.round(value * 2) / 2;
}

function formatTick(value: number) {
  return `${Number.isInteger(value) ? value.toFixed(0) : value.toFixed(1)}°C`;
}
