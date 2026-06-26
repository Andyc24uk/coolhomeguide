# World Bank CCKP Data Infrastructure Notes

Research date: 2026-06-26

## Summary

The public CCKP website loads country charts from REST-style JSON endpoints on `https://cckpapi.worldbank.org`. It also renders map rasters through THREDDS WMS on `https://climatedata.worldbank.org/thredds/wms/...` and uses ArcGIS/Mapbox tiles for base/vector map layers.

For historical country pages, the public website currently uses CRU TS (`cru-x0.5`), not ERA5, for the visible country climatology and time-series charts. The official download/API page documents `era5-x0.25` as a possible collection code, and the public S3 catalogue contains ERA5 NetCDF raster files. However, schema-correct country-level ERA5 API calls currently return `success` with an empty `data` array.

## Public Website Requests Observed

Example page inspected:

```text
https://climateknowledgeportal.worldbank.org/country/united-kingdom/climate-data-historical
```

The page title was:

```text
United Kingdom - Climatology (CRU) | Climate Change Knowledge Portal
```

Observed chart/data endpoints included:

```text
https://cckpapi.worldbank.org/api/v1/cru-x0.5_climatology_tas_climatology_annual_1991-2020_mean_historical_cru_ts4.09_mean/all_countries?_format=json
https://cckpapi.worldbank.org/api/v1/cru-x0.5_climatology_tas_climatology_annual_1991-2020_mean_historical_cru_ts4.09_mean/GBR@?_format=json
https://cckpapi.worldbank.org/api/v1/cru-x0.5_climatology_tasmin,tas,tasmax,pr_climatology_monthly_1991-2020_mean_historical_cru_ts4.09_mean/GBR?_format=json
https://cckpapi.worldbank.org/api/v1/cru-x0.5_timeseries_tas_timeseries_annual_1901-2024_mean_historical_cru_ts4.09_mean/GBR?_format=json
https://cckpapi.worldbank.org/palette/cckp-temperature
```

Observed raster/map services included:

```text
https://climatedata.worldbank.org/thredds/wms/CRM/cru-x0.5/tas/cru-ts4.09-historical/climatology-tas-annual-mean_cru-x0.5_cru-ts4.09-historical_climatology_mean_1991-2020.nc?REQUEST=GetMap&...
https://server.arcgisonline.com/arcgis/rest/services/World_Terrain_Base/MapServer/tile/...
https://api.mapbox.com/v4/gsdpm...vector.pbf?...
```

Observed download-page catalogue files:

```text
https://climateknowledgeportal.worldbank.org/themes/custom/cckpmodern/data/catalog/tree_all.json
https://climateknowledgeportal.worldbank.org/themes/custom/cckpmodern/data/catalog/extremes.json
https://climateknowledgeportal.worldbank.org/themes/custom/cckpmodern/data/geonames.json
https://climateknowledgeportal.worldbank.org/data/elements_list
```

Direct non-browser `curl` requests to `climateknowledgeportal.worldbank.org` were Cloudflare-challenged, but the same assets load in the public website browser session.

## Documented API

The public "Download Data" page includes an API Structure tab. Its documented template is:

```text
GET https://cckpapi.worldbank.org/cckp/v1/{collection-code}_{type-code}_{variable-code}_{product-code}_{aggregation-code}_{period-code}_{percentile-code}_{scenario-code}_{model-code}_{model-calculation-code}_{statistic-code}/{geocode}?_format=json
```

It also says `format=xlsx` / `_format=xlsx` can be used for Excel output. `_format=xlsx` was confirmed to return:

```text
content-type: application/vnd.openxmlformats-officedocument.spreadsheetml.sheet
content-disposition: attachment; filename="cru-x0.5_timeseries_tas_timeseries_annual_1901-2024_mean_historical_cru_ts4.09_mean.xlsx"
```

CSV was not confirmed for the climate API. `_format=csv` returned `text/html`.

Both prefixes work for populated CRU endpoints:

```text
https://cckpapi.worldbank.org/api/v1/...
https://cckpapi.worldbank.org/cckp/v1/...
```

The website uses `/api/v1`; the documentation shows `/cckp/v1`.

## Example Responses

Country annual time series response:

```json
{
  "metadata": { "apiVersion": "v1", "status": "success", "messages": [] },
  "data": {
    "GBR": {
      "1901-07": 8.21,
      "1902-07": 7.93,
      "2024-07": 9.88
    }
  }
}
```

Country monthly climatology response:

```json
{
  "metadata": { "apiVersion": "v1", "status": "success", "messages": [] },
  "data": {
    "tas": {
      "GBR": {
        "1991-06": 13.48,
        "1991-07": 15.37,
        "1991-08": 15.22
      }
    }
  }
}
```

Country monthly time series response for CRU:

```json
{
  "metadata": { "apiVersion": "v1", "status": "success", "messages": [] },
  "data": {
    "GBR": {
      "1901-06": 12.54,
      "1901-07": 16.08,
      "1901-08": 14.49,
      "2024-06": 13.14,
      "2024-07": 14.98,
      "2024-08": 15.53
    }
  }
}
```

Schema-correct ERA5 monthly country request tested:

```text
https://cckpapi.worldbank.org/cckp/v1/era5-x0.25_timeseries_tas_timeseries_monthly_1950-2024_mean_historical_era5-x0.25-historical_mean_mean/GBR?_format=json
```

Response:

```json
{
  "metadata": { "apiVersion": "v1", "status": "success", "messages": [] },
  "data": []
}
```

The same empty response was observed for ERA5 annual, seasonal, climatology, and `all_countries` requests using the same schema.

## ERA5 Raster Files

The official World Bank CCKP AWS/S3 catalogue exposes ERA5 NetCDF rasters. Relevant files include:

```text
s3://wbg-cckp/data/era5-x0.25/tas/era5-x0.25-historical/timeseries-tas-monthly-mean_era5-x0.25_era5-x0.25-historical_timeseries_mean_1950-2024.nc
s3://wbg-cckp/data/era5-x0.25/tas/era5-x0.25-historical/timeseries-tas-annual-mean_era5-x0.25_era5-x0.25-historical_timeseries_mean_1950-2024.nc
s3://wbg-cckp/data/era5-x0.25/tas/era5-x0.25-historical/timeseries-tas-seasonal-mean_era5-x0.25_era5-x0.25-historical_timeseries_mean_1950-2024.nc
```

The monthly NetCDF is approximately 3.7 GB; the annual NetCDF is approximately 312 MB. These are gridded raster files, not ready-made country JSON.

## Answers To The Research Questions

1. The public website loads charts via REST JSON calls to `cckpapi.worldbank.org`, map rasters via THREDDS WMS, and base/vector maps via ArcGIS and Mapbox. No GraphQL endpoint was observed.
2. Country-level monthly CRU values can be downloaded directly. Country-level monthly ERA5 values are not currently populated through the tested CCKP API endpoint.
3. For populated monthly time-series endpoints, June, July and August are available separately as `YYYY-06`, `YYYY-07`, and `YYYY-08`.
4. Annual averages are precomputed for populated datasets. They are represented with `YYYY-07` keys in the JSON response.
5. JSON and XLSX endpoints are documented/confirmed for climate API output. CSV was not confirmed for climate API output.
6. The documented API uses `/cckp/v1`; the live public website uses `/api/v1`. Both work for CRU examples.
7. The visible historical country page uses CRU TS 4.09. ERA5 exists in the official AWS/S3 data collection and THREDDS-style raster infrastructure, but the country-aggregated API appears unpopulated for ERA5.

## Cool Home Guide Implementation

Cool Home Guide v1 now uses the populated World Bank CCKP CRU TS 4.09 monthly country time-series endpoint for the homepage climate explorer. The site labels this as CRU TS 4.09, calculates June-August means locally from monthly country values, and displays a readable 1980-2024 chart from the full 1901-2024 static cache.

Active v1 endpoint:

```text
https://cckpapi.worldbank.org/cckp/v1/cru-x0.5_timeseries_tas_timeseries_monthly_1901-2024_mean_historical_cru_ts4.09_mean/{geocode}?_format=json
```

## ERA5 Recommendation

Do not publish ERA5 country trend lines from the CCKP API until CCKP populates country-level ERA5 responses or provides a documented aggregation endpoint.

Best long-term options:

1. Keep the ERA5 investigation documented, but leave ERA5 out of the public module while the country API returns empty data.
2. If exact ERA5 is required before the API is populated, build an offline data-processing pipeline that downloads the official CCKP ERA5 NetCDF files, applies authoritative country masks, area-weights grid cells, computes JJA country means, and writes a reviewed static JSON file. This should be a separate data task, not a Next.js build step.
3. Continue using CRU TS 4.09 for the active v1 country explorer unless the source label and methodology are changed deliberately.
