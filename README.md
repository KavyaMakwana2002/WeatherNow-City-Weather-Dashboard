# WeatherNow-City-Weather-Dashboard

A responsive city weather dashboard built using HTML, CSS, and JavaScript with the free Open-Meteo API. Search any city to view current weather conditions, temperature, humidity, wind speed, air quality, and a 5-day weather forecast. Includes saved favourite cities and a mobile-friendly design.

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

- **Top Command Bar**: City search, geolocation detect button, saved-city `+` toggle, and section navigation pills.
- **Hero Overview**: Dynamic city & date display, weather icon, temperature, Real Feel, Day/Night range, and clickable **AQI badge**.
- **Hourly Forecast & Wind Curve**: Dynamically generated SVG temperature trend curve paired with hourly wind speeds and formatted timestamps.
- **6 Dynamic SVG Telemetry Gauges**:
  - **UV Index** spectrum arc & dot position
  - **Humidity** dynamic arc & calculated dew point
  - **Real Feel** dial needle rotation
  - **Wind Direction & Speed** rotating compass rose (`N / E / S / W`)
  - **Sunrise & Sunset** horizon solar progress marker
  - **Atmospheric Pressure** barometer arc & trend arrow
- **5-Day Forecast**: Dynamic low/high temperature range bars with a current-temperature marker on Today's bar.
- **Air Quality (AQI) Panel**: Live US AQI indicator bar plus `PM2.5`, `PM10`, and `O₃` values.
- **Saved Locations & Live Preferences**: Interactive pinned cities (`localStorage` persisted) and live unit/clock/advisory controls (`°C`/`°F`, `km/h`/`mph`/`m/s`, `12h`/`24h`).

## Progress

### Week 1
- [x] Create project folder and files
- [x] Build HTML structure (`index.html`)
- [x] Design dashboard with CSS (`style.css`)

### Week 2
- [x] Rendering weather data with JavaScript (`script.js`)
- [x] Live Open-Meteo Forecast & Air Quality API integration with offline sample fallback
- [x] Dynamic SVG telemetry gauges, hourly curve, 5-day range bars, saved cities, and persistent settings
