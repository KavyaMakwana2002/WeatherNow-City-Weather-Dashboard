# WeatherNow-City-Weather-Dashboard

A responsive city weather dashboard built using HTML, CSS, and JavaScript with the free Open-Meteo API. Search any city to view current weather conditions, temperature, humidity, wind speed, air quality, and a 5-day weather forecast. Includes saved favourite cities, interactive keyboard/swipe switching, and a mobile-friendly design.

## Project Structure

```text
WeatherNow/
│
├── index.html
├── style.css
├── script.js
│
├── images/
│   ├── sunny.png
│   ├── cloudy.png
│   └── rainy.png
│
└── README.md
```

## Dashboard Facilities

- **Top Command Bar**: Live Open-Meteo Geocoding search autocomplete, manual refresh (`↻`), GPS live location with reverse geocoding, saved-city `+` toggle, and section navigation pills with active scrollspy.
- **Hero Overview**: City-local date & clock display, live/cached source badge, weather icon, temperature, Real Feel, Day/Night range, clickable **AQI badge**, and interactive saved-city dots (click/tap, `←` / `→` arrow keys, or mobile swipe).
- **Hourly Forecast & Wind Curve**: Dynamically generated SVG temperature trend curve paired with hourly wind speeds, rain probabilities, and mobile horizontal snap scrolling.
- **6 Dynamic SVG Telemetry Gauges**:
  - **UV Index** spectrum arc, dot position, and daily peak UV
  - **Humidity** dynamic arc & live Open-Meteo dew point
  - **Real Feel** dial needle rotation
  - **Wind Direction & Speed** rotating compass rose (`N / E / S / W`)
  - **Sunrise & Sunset** horizon solar progress marker synced to city-local time
  - **Atmospheric Pressure** barometer arc & trend arrow
- **5-Day Forecast**: Dynamic low/high temperature range bars with a current-temperature marker on Today's bar.
- **Air Quality (AQI) Panel**: Live US AQI indicator bar plus `PM2.5`, `PM10`, and `O₃` values.
- **Saved Locations & Live Preferences**: Interactive pinned cities updated in batch via Open-Meteo (`localStorage` persisted, with Reset support), remembered last city, and live unit/clock/advisory controls (`°C`/`°F`, `km/h`/`mph`/`m/s`, `12h`/`24h`).

## Deployment Guide

All paths are relative (`images/...`, `style.css`, `script.js`) with zero build steps or API keys required, so WeatherNow deploys directly to any static host:

### Option 1: GitHub Pages
1. Push your files (`index.html`, `style.css`, `script.js`, `images/`, `README.md`) to the `main` branch on GitHub.
2. Open your repository on GitHub → **Settings** → **Pages**.
3. Under **Build and deployment**, set **Source** to **Deploy from a branch**, select **`main`** and **`/ (root)`**, and click **Save**.
4. Your live site will be available at `https://<username>.github.io/WeatherNow-City-Weather-Dashboard/`.

### Option 2: Netlify / Vercel / Local Preview
- **Netlify / Vercel**: Drag and drop or connect the repository root (`/`), with no build command and publish directory `.`.
- **Local Preview**: Open `index.html` directly or run `npx serve .` / VS Code Live Server (`http://localhost:...` enables browser GPS live location).

## Progress

### Week 1
- [x] Create project folder and files
- [x] Build HTML structure (`index.html`)
- [x] Design dashboard with CSS (`style.css`)

### Week 2
- [x] Rendering weather data with JavaScript (`script.js`)
- [x] Dynamic SVG telemetry gauges, hourly curve, 5-day range bars, saved cities, and persistent settings

### Week 3
- [x] Live Open-Meteo Forecast, Air Quality, and Geocoding Autocomplete integration
- [x] Batch multi-location live refresh for all saved cities, manual/auto refresh, and city-local time sync
- [x] Live GPS reverse geocoding and graceful offline cached fallback

### Week 4
- [x] Saved Cities persistence (`+`, remove, reset defaults, duplicate protection, and last-city restore)
- [x] Responsive polish for desktop, tablet, and small mobile viewports + dot/arrow-key/swipe navigation
- [x] Relative asset paths, favicon/metadata, and static deployment documentation (`README.md`)
