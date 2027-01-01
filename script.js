"use strict";

const SVG_NS = "http://www.w3.org/2000/svg";
const OPEN_METEO_URLS = {
  forecast: "https://api.open-meteo.com/v1/forecast",
  airQuality: "https://air-quality-api.open-meteo.com/v1/air-quality",
  geocoding: "https://geocoding-api.open-meteo.com/v1/search",
  reverseGeocode: "https://api.bigdatacloud.net/data/reverse-geocode-client"
};

const STORAGE_KEYS = {
  prefs: "weathernow_prefs_v1",
  cities: "weathernow_saved_cities_v1",
  lastCity: "weathernow_last_city_v1"
};

const WEATHER_ASSETS = {
  sunny: { icon: "images/sunny.png", alt: "Sunny weather" },
  cloudy: { icon: "images/cloudy.png", alt: "Cloudy weather" },
  rainy: { icon: "images/rainy.png", alt: "Rainy weather" }
};

const SAMPLE_CITIES = {
  ahmedabad: {
    key: "ahmedabad",
    name: "Ahmedabad",
    label: "Ahmedabad, India",
    admin1: "Gujarat",
    country: "India",
    lat: 23.0225,
    lon: 72.5714,
    tempC: 23,
    realFeelC: 21,
    highC: 28,
    lowC: 16,
    type: "sunny",
    condition: "Clear Skies",
    isDay: 1,
    uv: 4,
    uvMax: 6,
    humidity: 44,
    dewPointC: 10,
    windKmh: 9.5,
    windDeg: 65,
    sunrise: "07:17",
    sunset: "18:01",
    pressure: 1016,
    aqi: 112,
    pm25: 38,
    pm10: 64,
    o3: 41,
    isLive: false,
    fetchedAt: 0,
    observedIso: null,
    hourly: [
      { label: "Now", hour24: 11, tempC: 23, windKmh: 9.5, precipProb: 0, type: "sunny" },
      { label: "12:00", hour24: 12, tempC: 25, windKmh: 10.1, precipProb: 0, type: "sunny" },
      { label: "14:00", hour24: 14, tempC: 28, windKmh: 11.2, precipProb: 0, type: "sunny" },
      { label: "16:00", hour24: 16, tempC: 27, windKmh: 9.8, precipProb: 5, type: "cloudy" },
      { label: "18:00", hour24: 18, tempC: 23, windKmh: 8.4, precipProb: 5, type: "cloudy" },
      { label: "20:00", hour24: 20, tempC: 20, windKmh: 7.5, precipProb: 0, type: "sunny" },
      { label: "22:00", hour24: 22, tempC: 18, windKmh: 7.0, precipProb: 0, type: "sunny" }
    ],
    forecast: [
      { day: "Today", type: "sunny", condition: "Clear", lowC: 17, highC: 30 },
      { day: "Tomorrow", type: "sunny", condition: "Sunny", lowC: 15, highC: 29 },
      { day: "Sun", type: "cloudy", condition: "Partly Cloudy", lowC: 11, highC: 28 },
      { day: "Mon", type: "rainy", condition: "Showers", lowC: 14, highC: 25 },
      { day: "Tue", type: "cloudy", condition: "Breezy", lowC: 16, highC: 27 }
    ]
  },
  kherva: {
    key: "kherva",
    name: "Kherva",
    label: "Kherva, India",
    admin1: "Gujarat",
    country: "India",
    lat: 23.5419,
    lon: 72.4216,
    tempC: 22,
    realFeelC: 20,
    highC: 27,
    lowC: 15,
    type: "sunny",
    condition: "Mostly Clear",
    isDay: 1,
    uv: 3,
    uvMax: 5,
    humidity: 48,
    dewPointC: 11,
    windKmh: 8.3,
    windDeg: 60,
    sunrise: "07:17",
    sunset: "18:01",
    pressure: 1016,
    aqi: 103,
    pm25: 38,
    pm10: 65,
    o3: 39,
    isLive: false,
    fetchedAt: 0,
    observedIso: null,
    hourly: [
      { label: "Now", hour24: 23, tempC: 21, windKmh: 8.3, precipProb: 0, type: "sunny" },
      { label: "00:00", hour24: 0, tempC: 20, windKmh: 7.4, precipProb: 0, type: "cloudy" },
      { label: "01:00", hour24: 1, tempC: 20, windKmh: 7.4, precipProb: 5, type: "cloudy" },
      { label: "02:00", hour24: 2, tempC: 20, windKmh: 7.4, precipProb: 5, type: "cloudy" },
      { label: "03:00", hour24: 3, tempC: 19, windKmh: 7.4, precipProb: 10, type: "cloudy" },
      { label: "04:00", hour24: 4, tempC: 19, windKmh: 7.4, precipProb: 10, type: "cloudy" },
      { label: "05:00", hour24: 5, tempC: 19, windKmh: 7.4, precipProb: 5, type: "cloudy" }
    ],
    forecast: [
      { day: "Today", type: "sunny", condition: "Clear", lowC: 17, highC: 30 },
      { day: "Tomorrow", type: "sunny", condition: "Clear", lowC: 15, highC: 29 },
      { day: "Sun", type: "cloudy", condition: "Mild", lowC: 11, highC: 28 },
      { day: "Mon", type: "sunny", condition: "Sunny", lowC: 14, highC: 29 },
      { day: "Tue", type: "cloudy", condition: "Partly Cloudy", lowC: 15, highC: 28 }
    ]
  },
  mumbai: {
    key: "mumbai",
    name: "Mumbai",
    label: "Mumbai, India",
    lat: 19.076,
    lon: 72.8777,
    tempC: 26,
    realFeelC: 29,
    highC: 29,
    lowC: 23,
    type: "rainy",
    condition: "Coastal Showers",
    isDay: 1,
    uv: 3,
    uvMax: 5,
    humidity: 86,
    dewPointC: 23,
    windKmh: 19.4,
    windDeg: 245,
    sunrise: "07:03",
    sunset: "18:04",
    pressure: 1009,
    aqi: 88,
    pm25: 29,
    pm10: 54,
    o3: 33,
    isLive: false,
    observedIso: null,
    hourly: [
      { label: "Now", hour24: 13, tempC: 26, windKmh: 19.4, precipProb: 70, type: "rainy" },
      { label: "14:00", hour24: 14, tempC: 27, windKmh: 21.0, precipProb: 75, type: "rainy" },
      { label: "16:00", hour24: 16, tempC: 26, windKmh: 18.5, precipProb: 60, type: "rainy" },
      { label: "18:00", hour24: 18, tempC: 25, windKmh: 16.2, precipProb: 35, type: "cloudy" },
      { label: "20:00", hour24: 20, tempC: 24, windKmh: 14.0, precipProb: 25, type: "cloudy" },
      { label: "22:00", hour24: 22, tempC: 24, windKmh: 13.5, precipProb: 50, type: "rainy" },
      { label: "00:00", hour24: 0, tempC: 23, windKmh: 12.8, precipProb: 30, type: "cloudy" }
    ],
    forecast: [
      { day: "Today", type: "rainy", condition: "Showers", lowC: 23, highC: 29 },
      { day: "Tomorrow", type: "rainy", condition: "Rain", lowC: 22, highC: 28 },
      { day: "Sun", type: "cloudy", condition: "Humid", lowC: 23, highC: 30 },
      { day: "Mon", type: "rainy", condition: "Drizzle", lowC: 22, highC: 28 },
      { day: "Tue", type: "cloudy", condition: "Partly Cloudy", lowC: 23, highC: 30 }
    ]
  },
  london: {
    key: "london",
    name: "London",
    label: "London, UK",
    lat: 51.5072,
    lon: -0.1276,
    tempC: 13,
    realFeelC: 11,
    highC: 15,
    lowC: 8,
    type: "cloudy",
    condition: "Overcast Skies",
    isDay: 1,
    uv: 1,
    uvMax: 2,
    humidity: 79,
    dewPointC: 9,
    windKmh: 16.5,
    windDeg: 265,
    sunrise: "07:56",
    sunset: "15:52",
    pressure: 1018,
    aqi: 34,
    pm25: 11,
    pm10: 19,
    o3: 44,
    isLive: false,
    observedIso: null,
    hourly: [
      { label: "Now", hour24: 13, tempC: 13, windKmh: 16.5, precipProb: 20, type: "cloudy" },
      { label: "14:00", hour24: 14, tempC: 14, windKmh: 17.2, precipProb: 25, type: "cloudy" },
      { label: "16:00", hour24: 16, tempC: 12, windKmh: 15.8, precipProb: 55, type: "rainy" },
      { label: "18:00", hour24: 18, tempC: 11, windKmh: 14.4, precipProb: 30, type: "cloudy" },
      { label: "20:00", hour24: 20, tempC: 10, windKmh: 13.0, precipProb: 20, type: "cloudy" },
      { label: "22:00", hour24: 22, tempC: 9, windKmh: 12.6, precipProb: 45, type: "rainy" },
      { label: "00:00", hour24: 0, tempC: 8, windKmh: 11.4, precipProb: 20, type: "cloudy" }
    ],
    forecast: [
      { day: "Today", type: "cloudy", condition: "Overcast", lowC: 8, highC: 15 },
      { day: "Tomorrow", type: "rainy", condition: "Light Rain", lowC: 7, highC: 13 },
      { day: "Sun", type: "cloudy", condition: "Cloudy", lowC: 8, highC: 14 },
      { day: "Mon", type: "sunny", condition: "Bright", lowC: 9, highC: 16 },
      { day: "Tue", type: "cloudy", condition: "Breezy", lowC: 8, highC: 14 }
    ]
  },
  tokyo: {
    key: "tokyo",
    name: "Tokyo",
    label: "Tokyo, Japan",
    lat: 35.6762,
    lon: 139.6503,
    tempC: 16,
    realFeelC: 15,
    highC: 18,
    lowC: 9,
    type: "sunny",
    condition: "Crisp & Clear",
    isDay: 1,
    uv: 3,
    uvMax: 4,
    humidity: 54,
    dewPointC: 7,
    windKmh: 11.2,
    windDeg: 35,
    sunrise: "06:41",
    sunset: "16:30",
    pressure: 1021,
    aqi: 42,
    pm25: 13,
    pm10: 22,
    o3: 48,
    isLive: false,
    observedIso: null,
    hourly: [
      { label: "Now", hour24: 13, tempC: 16, windKmh: 11.2, precipProb: 0, type: "sunny" },
      { label: "14:00", hour24: 14, tempC: 17, windKmh: 12.0, precipProb: 0, type: "sunny" },
      { label: "16:00", hour24: 16, tempC: 15, windKmh: 10.5, precipProb: 10, type: "cloudy" },
      { label: "18:00", hour24: 18, tempC: 13, windKmh: 9.8, precipProb: 10, type: "cloudy" },
      { label: "20:00", hour24: 20, tempC: 12, windKmh: 8.6, precipProb: 0, type: "sunny" },
      { label: "22:00", hour24: 22, tempC: 10, windKmh: 8.2, precipProb: 0, type: "sunny" },
      { label: "00:00", hour24: 0, tempC: 9, windKmh: 7.5, precipProb: 5, type: "cloudy" }
    ],
    forecast: [
      { day: "Today", type: "sunny", condition: "Clear", lowC: 9, highC: 18 },
      { day: "Tomorrow", type: "cloudy", condition: "Partly Cloudy", lowC: 10, highC: 17 },
      { day: "Sun", type: "rainy", condition: "Showers", lowC: 8, highC: 14 },
      { day: "Mon", type: "sunny", condition: "Sunny", lowC: 9, highC: 17 },
      { day: "Tue", type: "sunny", condition: "Bright", lowC: 10, highC: 19 }
    ]
  }
};

const DEFAULT_SAVED_KEYS = ["ahmedabad", "kherva", "mumbai", "london"];
const AUTO_REFRESH_MS = 10 * 60 * 1000;

const state = {
  prefs: loadPreferences(),
  savedCities: loadSavedCities(),
  current: SAMPLE_CITIES.ahmedabad,
  activeRequestId: 0,
  suggestions: [],
  highlightedSuggestion: -1,
  searchDebounceTimer: null,
  geoAbortController: null
};

const dom = {
  body: document.body,
  heroCard: document.getElementById("overview"),
  searchForm: document.getElementById("searchForm"),
  citySearch: document.getElementById("citySearch"),
  searchSuggestions: document.getElementById("searchSuggestions"),
  refreshBtn: document.getElementById("refreshBtn"),
  locateBtn: document.getElementById("locateBtn"),
  addCityBtn: document.getElementById("addCityBtn"),
  statusBanner: document.getElementById("statusBanner"),
  navPills: document.querySelectorAll(".nav-pill"),

  heroDate: document.getElementById("heroDate"),
  liveSourceBadge: document.getElementById("liveSourceBadge"),
  liveSourceText: document.getElementById("liveSourceText"),
  cityDots: document.getElementById("cityDots"),
  heroCity: document.getElementById("heroCity"),
  heroSummary: document.getElementById("heroSummary"),
  heroIcon: document.getElementById("heroIcon"),
  heroTemp: document.getElementById("heroTemp"),
  heroUnit: document.getElementById("heroUnit"),
  heroRealFeel: document.getElementById("heroRealFeel"),
  heroDayTemp: document.getElementById("heroDayTemp"),
  heroNightTemp: document.getElementById("heroNightTemp"),
  heroAqiPill: document.getElementById("heroAqiPill"),
  heroAqiValue: document.getElementById("heroAqiValue"),
  heroAqiLabel: document.getElementById("heroAqiLabel"),

  hourlyMeta: document.getElementById("hourlyMeta"),
  hourlyAreaPath: document.getElementById("hourlyAreaPath"),
  hourlyLinePath: document.getElementById("hourlyLinePath"),
  hourlyDotsGroup: document.getElementById("hourlyDotsGroup"),
  hourlyTrack: document.getElementById("hourlyTrack"),

  uvState: document.getElementById("uvState"),
  uvSub: document.getElementById("uvSub"),
  uvDot: document.getElementById("uvDot"),
  uvCenterNum: document.getElementById("uvCenterNum"),

  humidityState: document.getElementById("humidityState"),
  humiditySub: document.getElementById("humiditySub"),
  humidityArcPath: document.getElementById("humidityArcPath"),

  realFeelState: document.getElementById("realFeelState"),
  realFeelSub: document.getElementById("realFeelSub"),
  realFeelNeedle: document.getElementById("realFeelNeedle"),

  windDirLabel: document.getElementById("windDirLabel"),
  windSpeedState: document.getElementById("windSpeedState"),
  windBeaufortSub: document.getElementById("windBeaufortSub"),
  windCompassArrow: document.getElementById("windCompassArrow"),
  windCompassUnit: document.getElementById("windCompassUnit"),

  sunriseState: document.getElementById("sunriseState"),
  sunsetSub: document.getElementById("sunsetSub"),
  sunPathMarker: document.getElementById("sunPathMarker"),
  svgSunriseTime: document.getElementById("svgSunriseTime"),
  svgSunsetTime: document.getElementById("svgSunsetTime"),

  pressureState: document.getElementById("pressureState"),
  pressureSub: document.getElementById("pressureSub"),
  pressureArcPath: document.getElementById("pressureArcPath"),
  pressureTrendArrow: document.getElementById("pressureTrendArrow"),

  forecastList: document.getElementById("forecastList"),

  aqiHeading: document.getElementById("aqiHeading"),
  aqiChip: document.getElementById("aqiChip"),
  aqiThumb: document.getElementById("aqiThumb"),
  pm25Val: document.getElementById("pm25Val"),
  pm10Val: document.getElementById("pm10Val"),
  o3Val: document.getElementById("o3Val"),

  citiesCount: document.getElementById("citiesCount"),
  resetCitiesBtn: document.getElementById("resetCitiesBtn"),
  citiesGrid: document.getElementById("citiesGrid"),

  tempUnitSelect: document.getElementById("tempUnitSelect"),
  windUnitSelect: document.getElementById("windUnitSelect"),
  clockSelect: document.getElementById("clockSelect"),
  alertsSelect: document.getElementById("alertsSelect")
};

function loadPreferences() {
  const defaults = { tempUnit: "C", windUnit: "kmh", clock: "12h", alerts: "on" };
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.prefs);
    return raw ? { ...defaults, ...JSON.parse(raw) } : defaults;
  } catch (_err) {
    return defaults;
  }
}

function savePreferences() {
  try {
    localStorage.setItem(STORAGE_KEYS.prefs, JSON.stringify(state.prefs));
  } catch (_err) {
    // Storage disabled or full; keep running in memory.
  }
}

function loadSavedCities() {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.cities);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed;
      }
    }
  } catch (_err) {
    // Fallback to defaults.
  }
  return DEFAULT_SAVED_KEYS.map((key) => ({ ...SAMPLE_CITIES[key] }));
}

function saveSavedCities() {
  try {
    localStorage.setItem(STORAGE_KEYS.cities, JSON.stringify(state.savedCities));
  } catch (_err) {
    // Keep running in memory.
  }
}

function saveLastCity(cityData) {
  try {
    localStorage.setItem(STORAGE_KEYS.lastCity, JSON.stringify(cityData));
  } catch (_err) {
    // Ignore storage errors.
  }
}

function loadLastCity() {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.lastCity);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && parsed.name) return parsed;
    }
  } catch (_err) {
    // Fallback to saved cities.
  }
  return null;
}

function isSameCity(a, b) {
  if (!a || !b) return false;
  if (a.key && b.key && a.key === b.key) return true;
  if (
    typeof a.lat === "number" &&
    typeof b.lat === "number" &&
    typeof a.lon === "number" &&
    typeof b.lon === "number"
  ) {
    return Math.abs(a.lat - b.lat) < 0.05 && Math.abs(a.lon - b.lon) < 0.05;
  }
  return false;
}

function clamp(value, min, max) {
  return Math.min(Math.max(value, min), max);
}

function convertTemp(tempC) {
  const val = state.prefs.tempUnit === "F" ? (tempC * 9) / 5 + 32 : tempC;
  return Math.round(val);
}

function formatWindValue(windKmh) {
  if (state.prefs.windUnit === "mph") {
    return { num: (windKmh * 0.621371).toFixed(1), unit: "mph" };
  }
  if (state.prefs.windUnit === "ms") {
    return { num: (windKmh / 3.6).toFixed(1), unit: "m/s" };
  }
  return { num: Number(windKmh).toFixed(1), unit: "km/h" };
}

function formatClock(time24) {
  const [hourStr, minStr] = String(time24 || "00:00").split(":");
  const hour = Number.parseInt(hourStr, 10);
  const minute = Number.parseInt(minStr || "0", 10);
  const padMin = String(minute).padStart(2, "0");

  if (state.prefs.clock === "24h") {
    return `${String(hour).padStart(2, "0")}:${padMin}`;
  }
  const period = hour >= 12 ? "PM" : "AM";
  const hour12 = hour % 12 || 12;
  return `${String(hour12).padStart(2, "0")}:${padMin} ${period}`;
}

function formatHourLabel(hour24, isFirst) {
  if (isFirst) return "Now";
  if (state.prefs.clock === "24h") {
    return `${String(hour24).padStart(2, "0")}:00`;
  }
  const period = hour24 >= 12 ? "PM" : "AM";
  const hour12 = hour24 % 12 || 12;
  return `${String(hour12).padStart(2, "0")}:00 ${period}`;
}

function formatObservedDateTime(observedIso) {
  if (!observedIso) {
    return new Intl.DateTimeFormat("en-US", {
      weekday: "short",
      month: "short",
      day: "numeric"
    }).format(new Date());
  }

  const [datePart, timePart = "12:00"] = observedIso.split("T");
  const dateObj = new Date(`${datePart}T12:00:00`);
  const dateLabel = new Intl.DateTimeFormat("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric"
  }).format(dateObj);

  return `${dateLabel} · ${formatClock(timePart.slice(0, 5))}`;
}

function getCityMinutesOfDay(observedIso) {
  if (observedIso && observedIso.includes("T")) {
    const timePart = observedIso.split("T")[1].slice(0, 5);
    const [h, m] = timePart.split(":").map(Number);
    if (!Number.isNaN(h) && !Number.isNaN(m)) {
      return h * 60 + m;
    }
  }
  const now = new Date();
  return now.getHours() * 60 + now.getMinutes();
}

function mapWmoToWeather(code, isDay = 1) {
  if (code === 0 || code === 1) {
    const clearDesc = isDay === 0 ? "Clear Night" : code === 0 ? "Clear Skies" : "Mostly Clear";
    return { type: "sunny", condition: clearDesc };
  }
  if (code === 2 || code === 3 || code === 45 || code === 48) {
    const labels = { 2: "Partly Cloudy", 3: "Overcast", 45: "Foggy", 48: "Misty Fog" };
    return { type: "cloudy", condition: labels[code] || "Cloudy" };
  }
  if (code >= 51 && code <= 67) {
    return { type: "rainy", condition: code < 60 ? "Light Drizzle" : "Rain Showers" };
  }
  if (code >= 71 && code <= 77) {
    return { type: "cloudy", condition: "Snow Showers" };
  }
  if (code >= 80 && code <= 99) {
    return { type: "rainy", condition: code >= 95 ? "Thunderstorm" : "Passing Showers" };
  }
  return { type: "cloudy", condition: "Mild Weather" };
}

function getWindDirectionName(deg) {
  const dirs = [
    "North",
    "Northeast",
    "East",
    "Southeast",
    "South",
    "Southwest",
    "West",
    "Northwest"
  ];
  const idx = Math.round(((deg % 360) + 360) % 360 / 45) % 8;
  return dirs[idx];
}

function getBeaufortLabel(windKmh) {
  if (windKmh < 6) return "Calm air";
  if (windKmh < 20) return "Light breeze";
  if (windKmh < 38) return "Moderate breeze";
  return "Strong wind";
}

function getUvInfo(uv) {
  if (uv <= 2) return { label: "Weak", color: "#22c55e" };
  if (uv <= 5) return { label: "Moderate", color: "#facc15" };
  if (uv <= 7) return { label: "High", color: "#f97316" };
  if (uv <= 10) return { label: "Very High", color: "#ef4444" };
  return { label: "Extreme", color: "#a855f7" };
}

function getAqiInfo(aqi) {
  if (aqi <= 50) {
    return { label: "Good", chip: "Clean Air", className: "aqi-good" };
  }
  if (aqi <= 100) {
    return { label: "Moderate", chip: "Acceptable", className: "" };
  }
  if (aqi <= 150) {
    return { label: "Moderate", chip: "Sensitive Groups", className: "" };
  }
  return { label: "Poor", chip: "Unhealthy Air", className: "aqi-poor" };
}

function computeDewPointC(tempC, humidity) {
  const a = 17.27;
  const b = 237.7;
  const alpha = (a * tempC) / (b + tempC) + Math.log(clamp(humidity, 5, 100) / 100);
  return (b * alpha) / (a - alpha);
}

function polarToCartesian(cx, cy, radius, angleDeg) {
  const rad = ((angleDeg - 90) * Math.PI) / 180;
  return {
    x: cx + radius * Math.cos(rad),
    y: cy + radius * Math.sin(rad)
  };
}

function buildArcPath(cx, cy, radius, startDeg, endDeg) {
  const safeEnd = Math.abs(endDeg - startDeg) < 2 ? startDeg + 2 : endDeg;
  const start = polarToCartesian(cx, cy, radius, startDeg);
  const end = polarToCartesian(cx, cy, radius, safeEnd);
  const largeArc = safeEnd - startDeg > 180 ? 1 : 0;
  return `M ${start.x.toFixed(1)} ${start.y.toFixed(1)} A ${radius} ${radius} 0 ${largeArc} 1 ${end.x.toFixed(1)} ${end.y.toFixed(1)}`;
}

function setRefreshing(isLoading) {
  if (!dom.refreshBtn) return;
  dom.refreshBtn.classList.toggle("is-spinning", isLoading);
  dom.refreshBtn.disabled = isLoading;
}

function showStatus(message, tone = "info") {
  if (!message) {
    dom.statusBanner.textContent = "";
    dom.statusBanner.className = "status-banner";
    return;
  }
  dom.statusBanner.textContent = message;
  dom.statusBanner.className = "status-banner is-visible";
  if (tone === "warning") dom.statusBanner.classList.add("is-warning");
  if (tone === "error") dom.statusBanner.classList.add("is-error");
}

function renderHero(data) {
  const asset = WEATHER_ASSETS[data.type] || WEATHER_ASSETS.sunny;
  const unit = `°${state.prefs.tempUnit}`;

  dom.body.setAttribute("data-weather", data.type);
  dom.heroDate.textContent = formatObservedDateTime(data.observedIso);

  if (dom.liveSourceBadge && dom.liveSourceText) {
    dom.liveSourceBadge.className = `live-badge ${data.isLive ? "is-live" : "is-cached"}`;
    dom.liveSourceText.textContent = data.isLive ? "Live · Open-Meteo" : "Cached · Offline";
  }

  dom.heroCity.textContent = data.label;
  dom.heroSummary.textContent = `${data.condition} · High ${convertTemp(data.highC)}° / Low ${convertTemp(data.lowC)}°`;

  dom.heroIcon.src = asset.icon;
  dom.heroIcon.alt = asset.alt;

  dom.heroTemp.textContent = convertTemp(data.tempC);
  dom.heroTemp.title = `Exact: ${state.prefs.tempUnit === "F" ? ((data.tempC * 9) / 5 + 32).toFixed(1) : Number(data.tempC).toFixed(1)}${unit}`;
  dom.heroUnit.textContent = unit;
  dom.heroRealFeel.textContent = `${convertTemp(data.realFeelC)}${unit}`;
  dom.heroDayTemp.textContent = `${convertTemp(data.highC)}°`;
  dom.heroNightTemp.textContent = `${convertTemp(data.lowC)}°`;

  const aqiMeta = getAqiInfo(data.aqi);
  dom.heroAqiValue.textContent = Math.round(data.aqi);
  dom.heroAqiLabel.textContent = aqiMeta.label;
  dom.heroAqiPill.className = `aqi-pill ${aqiMeta.className}`.trim();

  renderCityDots();
  updateAddCityButton();
}

function animateHeroTransition(direction) {
  if (!dom.heroCard || !direction) return;
  dom.heroCard.classList.remove("slide-from-right", "slide-from-left");
  // Force reflow so rapid arrow/swipe switches replay the transition smoothly.
  void dom.heroCard.offsetWidth;
  dom.heroCard.classList.add(direction > 0 ? "slide-from-right" : "slide-from-left");
}

function switchSavedCityByIndex(targetIndex, direction = 1, focusDot = false) {
  const total = state.savedCities.length;
  if (total === 0) return;

  const safeIndex = ((targetIndex % total) + total) % total;
  const city = state.savedCities[safeIndex];
  if (!city) return;

  if (isSameCity(city, state.current) && total === 1) {
    showStatus("Save another city (+) to switch with dots, arrow keys, or swipe.");
    return;
  }

  animateHeroTransition(direction);

  if (typeof city.lat === "number" && typeof city.lon === "number") {
    loadCityByCoords(city.lat, city.lon, city.name, city.label, city);
  } else {
    loadCityWeather(city.name, city);
  }

  if (focusDot) {
    const activeDot = dom.cityDots.querySelectorAll(".dot")[safeIndex];
    activeDot?.focus?.();
  }
}

function stepSavedCity(step, focusDot = false) {
  const total = state.savedCities.length;
  if (total === 0) return;
  if (total === 1) {
    showStatus("Save another city (+) to switch with arrow keys or swipe.");
    return;
  }

  const currentIdx = state.savedCities.findIndex((c) => isSameCity(c, state.current));
  let targetIdx;
  if (currentIdx === -1) {
    targetIdx = step > 0 ? 0 : total - 1;
  } else {
    targetIdx = (currentIdx + step + total) % total;
  }

  switchSavedCityByIndex(targetIdx, step, focusDot);
}

function renderCityDots() {
  dom.cityDots.textContent = "";
  const currentIdx = state.savedCities.findIndex((c) => isSameCity(c, state.current));

  state.savedCities.forEach((city, idx) => {
    const isActive = idx === currentIdx;
    const dot = document.createElement("button");
    dot.type = "button";
    dot.className = `dot${isActive ? " active" : ""}`;
    dot.setAttribute("role", "tab");
    dot.setAttribute("aria-selected", String(isActive));
    dot.setAttribute("aria-label", `Switch to ${city.name}`);
    dot.tabIndex = isActive || (currentIdx === -1 && idx === 0) ? 0 : -1;
    dot.title = city.name;

    dot.addEventListener("click", () => {
      if (isActive) return;
      const dir = currentIdx !== -1 && idx < currentIdx ? -1 : 1;
      switchSavedCityByIndex(idx, dir);
    });

    dot.addEventListener("keydown", (event) => {
      if (event.key === "ArrowRight") {
        event.preventDefault();
        event.stopPropagation();
        stepSavedCity(1, true);
      } else if (event.key === "ArrowLeft") {
        event.preventDefault();
        event.stopPropagation();
        stepSavedCity(-1, true);
      } else if (event.key === "Home") {
        event.preventDefault();
        event.stopPropagation();
        switchSavedCityByIndex(0, -1, true);
      } else if (event.key === "End") {
        event.preventDefault();
        event.stopPropagation();
        switchSavedCityByIndex(state.savedCities.length - 1, 1, true);
      }
    });

    dom.cityDots.appendChild(dot);
  });
}

function renderHourly(data) {
  const slots = data.hourly.slice(0, 7);
  dom.hourlyTrack.textContent = "";

  const temps = slots.map((slot) => slot.tempC);
  const minT = Math.min(...temps);
  const maxT = Math.max(...temps);
  const span = maxT - minT;
  const xPoints = [50, 150, 250, 350, 450, 550, 650];

  const points = slots.map((slot, index) => {
    const x = xPoints[index] ?? 50 + index * 100;
    const norm = span === 0 ? 0.5 : (slot.tempC - minT) / span;
    const y = 46 - norm * 32;
    return { x, y };
  });

  if (points.length >= 2) {
    let lineD = `M ${points[0].x} ${points[0].y.toFixed(1)}`;
    for (let i = 1; i < points.length; i += 1) {
      const prev = points[i - 1];
      const curr = points[i];
      const midX = ((prev.x + curr.x) / 2).toFixed(1);
      lineD += ` C ${midX} ${prev.y.toFixed(1)}, ${midX} ${curr.y.toFixed(1)}, ${curr.x} ${curr.y.toFixed(1)}`;
    }
    const last = points[points.length - 1];
    const areaD = `${lineD} L ${last.x} 58 L ${points[0].x} 58 Z`;

    dom.hourlyLinePath.setAttribute("d", lineD);
    dom.hourlyAreaPath.setAttribute("d", areaD);

    dom.hourlyDotsGroup.textContent = "";
    const dotColors = ["#fde047", "#fbbf24", "#5eead4", "#2dd4bf", "#38bdf8", "#818cf8", "#a5b4fc"];
    points.forEach((pt, idx) => {
      const circle = document.createElementNS(SVG_NS, "circle");
      circle.setAttribute("cx", String(pt.x));
      circle.setAttribute("cy", pt.y.toFixed(1));
      circle.setAttribute("r", idx === 0 ? "5" : "4");
      circle.setAttribute("fill", dotColors[idx] || "#38bdf8");
      if (idx === 0) {
        circle.setAttribute("stroke", "#090e1c");
        circle.setAttribute("stroke-width", "2");
      }
      dom.hourlyDotsGroup.appendChild(circle);
    });
  }

  slots.forEach((slot, idx) => {
    const asset = WEATHER_ASSETS[slot.type] || WEATHER_ASSETS.sunny;
    const wind = formatWindValue(slot.windKmh);

    const card = document.createElement("article");
    card.className = `hour-card${idx === 0 ? " active" : ""}`;

    const tempEl = document.createElement("strong");
    tempEl.className = "hour-temp";
    tempEl.textContent = `${convertTemp(slot.tempC)}°`;

    const imgEl = document.createElement("img");
    imgEl.className = "hour-icon";
    imgEl.src = asset.icon;
    imgEl.alt = asset.alt;

    const windEl = document.createElement("span");
    windEl.className = "hour-wind";
    windEl.textContent = `${wind.num} ${wind.unit}`;

    const rainEl = document.createElement("span");
    rainEl.className = "hour-rain";
    rainEl.textContent = `${Math.round(slot.precipProb ?? 0)}% rain`;

    const timeEl = document.createElement("span");
    timeEl.className = "hour-time";
    timeEl.textContent = formatHourLabel(slot.hour24, idx === 0);

    card.append(tempEl, imgEl, windEl, rainEl, timeEl);
    dom.hourlyTrack.appendChild(card);
  });

  dom.hourlyMeta.textContent = `Next ${slots.length} Slots`;
}

function renderTelemetry(data) {
  const unit = `°${state.prefs.tempUnit}`;

  // 1. UV Index
  const uvRounded = Math.round(data.uv);
  const uvMaxRounded = Math.round(data.uvMax ?? data.uv);
  const uvMeta = getUvInfo(uvRounded);
  const uvRatio = clamp(uvRounded / 11, 0, 1);
  const uvPt = polarToCartesian(50, 52, 36, -123 + 246 * uvRatio);
  dom.uvState.textContent = uvMeta.label;
  dom.uvSub.textContent =
    uvRounded === 0 ? `Peak UV ${uvMaxRounded} today` : `Index ${uvRounded} · Peak ${uvMaxRounded}`;
  dom.uvCenterNum.textContent = String(uvRounded);
  dom.uvDot.setAttribute("cx", uvPt.x.toFixed(1));
  dom.uvDot.setAttribute("cy", uvPt.y.toFixed(1));
  dom.uvDot.setAttribute("fill", uvMeta.color);

  // 2. Humidity
  const humidity = clamp(Math.round(data.humidity), 0, 100);
  const dewPointC =
    typeof data.dewPointC === "number" ? data.dewPointC : computeDewPointC(data.tempC, humidity);
  const humEndAngle = -123 + 246 * (humidity / 100);
  dom.humidityState.textContent = `${humidity}%`;
  dom.humiditySub.textContent = `Dew point ${convertTemp(dewPointC)}${unit}`;
  dom.humidityArcPath.setAttribute("d", buildArcPath(50, 52, 36, -123, humEndAngle));

  // 3. Real Feel
  const diff = Math.round(data.realFeelC - data.tempC);
  const feelRatio = clamp(data.realFeelC / 45, 0, 1);
  const needleAngle = -115 + 230 * feelRatio;
  dom.realFeelState.textContent = `${convertTemp(data.realFeelC)}${unit}`;
  dom.realFeelSub.textContent =
    diff > 1 ? "Warmer than actual" : diff < -1 ? "Cooler than actual" : "Similar to actual";
  dom.realFeelNeedle.setAttribute("transform", `rotate(${needleAngle.toFixed(1)} 50 52)`);

  // 4. Wind Compass
  const wind = formatWindValue(data.windKmh);
  const windDeg = ((data.windDeg % 360) + 360) % 360;
  dom.windDirLabel.textContent = getWindDirectionName(windDeg);
  dom.windSpeedState.textContent = `${wind.num} ${wind.unit}`;
  dom.windBeaufortSub.textContent = getBeaufortLabel(data.windKmh);
  dom.windCompassUnit.textContent = wind.unit;
  dom.windCompassArrow.setAttribute("transform", `rotate(${windDeg} 50 46)`);

  // 5. Sunrise & Sunset Horizon Arch (computed in city's local time)
  dom.sunriseState.textContent = formatClock(data.sunrise);
  dom.sunsetSub.textContent = `Sunset · ${formatClock(data.sunset)}`;
  dom.svgSunriseTime.textContent = data.sunrise;
  dom.svgSunsetTime.textContent = data.sunset;

  const cityMinutes = getCityMinutesOfDay(data.observedIso);
  const [srH, srM] = data.sunrise.split(":").map(Number);
  const [ssH, ssM] = data.sunset.split(":").map(Number);
  const srMinutes = srH * 60 + srM;
  const ssMinutes = ssH * 60 + ssM;
  const t = ssMinutes > srMinutes ? clamp((cityMinutes - srMinutes) / (ssMinutes - srMinutes), 0, 1) : 0.5;
  const sunX = (1 - t) * (1 - t) * 22 + 2 * (1 - t) * t * 55 + t * t * 88;
  const sunY = (1 - t) * (1 - t) * 62 + 2 * (1 - t) * t * 12 + t * t * 62;
  dom.sunPathMarker.setAttribute("cx", sunX.toFixed(1));
  dom.sunPathMarker.setAttribute("cy", sunY.toFixed(1));

  // 6. Pressure Barometer
  const pressure = Math.round(data.pressure);
  const pRatio = clamp((pressure - 980) / 60, 0, 1);
  const pEndAngle = -125 + 250 * pRatio;
  dom.pressureState.textContent = `${pressure} mbar`;
  dom.pressureSub.textContent =
    pressure < 1008 ? "Low · Unsettled" : pressure > 1020 ? "High · Fair Skies" : "Steady · Normal";
  dom.pressureArcPath.setAttribute("d", buildArcPath(50, 50, 34, -125, pEndAngle));
  dom.pressureTrendArrow.setAttribute("transform", pressure < 1008 ? "rotate(180 50 45)" : "rotate(0 50 45)");
}

function renderForecast(data) {
  const days = data.forecast.slice(0, 5);
  dom.forecastList.textContent = "";

  const globalLow = Math.min(...days.map((d) => d.lowC));
  const globalHigh = Math.max(...days.map((d) => d.highC));
  const span = Math.max(globalHigh - globalLow, 1);

  days.forEach((day, idx) => {
    const asset = WEATHER_ASSETS[day.type] || WEATHER_ASSETS.sunny;
    const rawLeftPct = ((day.lowC - globalLow) / span) * 100;
    const safeLeftPct = clamp(rawLeftPct, 0, 86);
    const rawWidthPct = ((day.highC - day.lowC) / span) * 100;
    const safeWidthPct = clamp(rawWidthPct, 14, 100 - safeLeftPct);

    const row = document.createElement("article");
    row.className = "week-row";

    const dayEl = document.createElement("span");
    dayEl.className = "day-name";
    dayEl.textContent = day.day;

    const condWrap = document.createElement("div");
    condWrap.className = "day-condition";

    const iconEl = document.createElement("img");
    iconEl.className = "row-icon";
    iconEl.src = asset.icon;
    iconEl.alt = asset.alt;

    const condText = document.createElement("span");
    condText.textContent = day.condition;
    condWrap.append(iconEl, condText);

    const rangeWrap = document.createElement("div");
    rangeWrap.className = "temp-range";

    const lowEl = document.createElement("span");
    lowEl.className = "low-val";
    lowEl.textContent = `${convertTemp(day.lowC)}°`;

    const track = document.createElement("span");
    track.className = "range-track";

    const bar = document.createElement("span");
    bar.className = "range-bar";
    bar.style.left = `${safeLeftPct.toFixed(1)}%`;
    bar.style.width = `${safeWidthPct.toFixed(1)}%`;

    if (idx === 0) {
      const daySpan = Math.max(day.highC - day.lowC, 1);
      const markerPct = clamp(((data.tempC - day.lowC) / daySpan) * 100, 6, 94);
      const marker = document.createElement("span");
      marker.className = "current-marker";
      marker.title = "Current temperature";
      marker.style.left = `${markerPct.toFixed(1)}%`;
      bar.appendChild(marker);
    }

    track.appendChild(bar);

    const highEl = document.createElement("span");
    highEl.className = "high-val";
    highEl.textContent = `${convertTemp(day.highC)}°`;

    rangeWrap.append(lowEl, track, highEl);
    row.append(dayEl, condWrap, rangeWrap);
    dom.forecastList.appendChild(row);
  });
}

function renderAqi(data) {
  const aqi = Math.round(data.aqi);
  const meta = getAqiInfo(aqi);
  const thumbPct = clamp((aqi / 250) * 100, 4, 96);

  dom.aqiHeading.textContent = `AQI ${aqi} · ${meta.label}`;
  dom.aqiChip.textContent = meta.chip;
  dom.aqiChip.className = `aqi-status-chip ${meta.className}`.trim();
  dom.aqiThumb.style.left = `${thumbPct.toFixed(1)}%`;

  dom.pm25Val.textContent = `${Math.round(data.pm25)} µg/m³`;
  dom.pm10Val.textContent = `${Math.round(data.pm10)} µg/m³`;
  dom.o3Val.textContent = `${Math.round(data.o3)} µg/m³`;
}

function renderSavedCities() {
  dom.citiesGrid.textContent = "";
  dom.citiesCount.textContent = `${state.savedCities.length} Pinned`;

  state.savedCities.forEach((city) => {
    const asset = WEATHER_ASSETS[city.type] || WEATHER_ASSETS.sunny;
    const isActive = isSameCity(city, state.current);

    const tile = document.createElement("article");
    tile.className = `city-tile${isActive ? " active-city" : ""}`;
    tile.tabIndex = 0;
    tile.setAttribute("role", "button");
    tile.setAttribute("aria-label", `Load weather for ${city.name}`);

    if (state.savedCities.length > 1) {
      const removeBtn = document.createElement("button");
      removeBtn.type = "button";
      removeBtn.className = "city-remove-btn";
      removeBtn.title = `Remove ${city.name}`;
      removeBtn.setAttribute("aria-label", `Remove ${city.name}`);
      removeBtn.textContent = "×";
      removeBtn.addEventListener("click", (event) => {
        event.stopPropagation();
        removeSavedCity(city.key);
      });
      tile.appendChild(removeBtn);
    }

    const top = document.createElement("div");
    top.className = "city-tile-top";

    const info = document.createElement("div");
    const nameEl = document.createElement("h3");
    nameEl.textContent = city.name;
    const condEl = document.createElement("span");
    condEl.textContent = `${city.condition} · ${convertTemp(city.lowC)}°/${convertTemp(city.highC)}°`;
    info.append(nameEl, condEl);

    const iconEl = document.createElement("img");
    iconEl.className = "city-icon";
    iconEl.src = asset.icon;
    iconEl.alt = asset.alt;

    top.append(info, iconEl);

    const tempEl = document.createElement("strong");
    tempEl.className = "city-temp";
    tempEl.textContent = `${convertTemp(city.tempC)}°${state.prefs.tempUnit}`;

    tile.append(top, tempEl);

    const openCity = () => {
      if (typeof city.lat === "number" && typeof city.lon === "number") {
        loadCityByCoords(city.lat, city.lon, city.name, city.label, city);
      } else {
        loadCityWeather(city.name, city);
      }
    };
    tile.addEventListener("click", openCity);
    tile.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        openCity();
      }
    });

    dom.citiesGrid.appendChild(tile);
  });
}

function updateAddCityButton() {
  const isSaved = state.savedCities.some((c) => isSameCity(c, state.current));
  dom.addCityBtn.textContent = isSaved ? "✓" : "+";
  dom.addCityBtn.classList.toggle("is-saved", isSaved);
  dom.addCityBtn.title = isSaved ? "City saved in watchlist" : "Save current city to watchlist";
}

function renderAdvisoryIfNeeded(data) {
  if (state.prefs.alerts !== "on") return;
  if (data.aqi >= 150) {
    showStatus(`Health Advisory: AQI in ${data.name} is ${Math.round(data.aqi)}. Limit outdoor exertion.`, "warning");
  } else if (data.type === "rainy") {
    showStatus(`Rain Advisory: ${data.condition} expected in ${data.name}. Carry an umbrella.`, "info");
  }
}

function syncCurrentIntoSaved(data) {
  const idx = state.savedCities.findIndex((c) => isSameCity(c, data));
  if (idx !== -1) {
    state.savedCities[idx] = { ...data };
    saveSavedCities();
  }
}

function renderDashboard(data, customStatus = null, statusTone = "info") {
  state.current = data;
  syncCurrentIntoSaved(data);
  saveLastCity(data);

  renderHero(data);
  renderHourly(data);
  renderTelemetry(data);
  renderForecast(data);
  renderAqi(data);
  renderSavedCities();

  if (customStatus !== null) {
    showStatus(customStatus, statusTone);
  } else {
    showStatus("");
    renderAdvisoryIfNeeded(data);
  }
}

function toggleSaveCurrentCity() {
  const current = state.current;
  const existsIdx = state.savedCities.findIndex((c) => isSameCity(c, current));
  if (existsIdx !== -1) {
    if (state.savedCities.length <= 1) {
      showStatus("Keep at least one city in Saved Locations.", "warning");
      return;
    }
    state.savedCities.splice(existsIdx, 1);
    saveSavedCities();
    renderCityDots();
    renderSavedCities();
    updateAddCityButton();
    showStatus(`Removed ${current.name} from Saved Locations.`);
    return;
  }

  state.savedCities.push({ ...current });
  saveSavedCities();
  renderCityDots();
  renderSavedCities();
  updateAddCityButton();
  showStatus(`Saved ${current.name} to your watchlist.`);
}

function resetSavedCities() {
  state.savedCities = DEFAULT_SAVED_KEYS.map((key) => ({ ...SAMPLE_CITIES[key] }));
  saveSavedCities();
  renderCityDots();
  renderSavedCities();
  updateAddCityButton();
  refreshSavedCitiesLive();
  showStatus("Restored default saved locations.");
}

function removeSavedCity(cityKey) {
  if (state.savedCities.length <= 1) return;
  const removed = state.savedCities.find((c) => c.key === cityKey);
  state.savedCities = state.savedCities.filter((c) => c.key !== cityKey);
  saveSavedCities();
  renderCityDots();
  renderSavedCities();
  updateAddCityButton();
  if (removed) {
    showStatus(`Removed ${removed.name} from Saved Locations.`);
  }
}

async function fetchJson(url, timeoutMs = 10000, externalSignal = null) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);

  let abortHandler = null;
  if (externalSignal) {
    if (externalSignal.aborted) {
      clearTimeout(timer);
      throw new Error("ABORTED");
    }
    abortHandler = () => controller.abort();
    externalSignal.addEventListener("abort", abortHandler, { once: true });
  }

  try {
    const res = await fetch(url, { signal: controller.signal, cache: "no-store" });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return await res.json();
  } finally {
    clearTimeout(timer);
    if (externalSignal && abortHandler) {
      externalSignal.removeEventListener("abort", abortHandler);
    }
  }
}

function extractHour24(isoDateTime) {
  const timePart = (isoDateTime || "").split("T")[1] || "12:00";
  return Number.parseInt(timePart.split(":")[0], 10);
}

function extractHHMM(isoDateTime) {
  const timePart = (isoDateTime || "").split("T")[1] || "07:00";
  return timePart.slice(0, 5);
}

function formatDayName(isoDate, index) {
  if (index === 0) return "Today";
  if (index === 1) return "Tomorrow";
  const d = new Date(`${isoDate}T12:00:00`);
  return new Intl.DateTimeFormat("en-US", { weekday: "short" }).format(d);
}

function formatPlaceLabel(place) {
  const parts = [place.name, place.admin1, place.country].filter(Boolean);
  return parts.length >= 2 ? `${parts[0]}, ${parts[parts.length - 1]}` : place.name;
}

function resolveLocationFallback(lat, lon) {
  const knownCities = [...state.savedCities, ...Object.values(SAMPLE_CITIES)];
  const nearby = knownCities.find(
    (c) =>
      typeof c.lat === "number" &&
      typeof c.lon === "number" &&
      Math.abs(c.lat - lat) <= 0.15 &&
      Math.abs(c.lon - lon) <= 0.15
  );
  if (nearby) {
    return { name: nearby.name, label: nearby.label };
  }
  return {
    name: "Current Location",
    label: `Current Location (${lat.toFixed(2)}°, ${lon.toFixed(2)}°)`
  };
}

async function fetchReversePlace(lat, lon) {
  const params = new URLSearchParams({
    latitude: String(lat),
    longitude: String(lon),
    localityLanguage: "en"
  });
  const data = await fetchJson(`${OPEN_METEO_URLS.reverseGeocode}?${params.toString()}`, 5000);
  const name = data.locality || data.city || data.principalSubdivision;
  if (!name) {
    return resolveLocationFallback(lat, lon);
  }
  const label = data.countryName ? `${name}, ${data.countryName}` : name;
  return { name, label };
}

async function fetchLiveWeatherByCoords(lat, lon, cityName, label) {
  const forecastParams = new URLSearchParams({
    latitude: String(lat),
    longitude: String(lon),
    current: [
      "temperature_2m",
      "relative_humidity_2m",
      "dew_point_2m",
      "apparent_temperature",
      "weather_code",
      "surface_pressure",
      "wind_speed_10m",
      "wind_direction_10m",
      "uv_index",
      "is_day"
    ].join(","),
    hourly: "temperature_2m,weather_code,wind_speed_10m,precipitation_probability",
    daily: "weather_code,temperature_2m_max,temperature_2m_min,sunrise,sunset,uv_index_max,precipitation_probability_max",
    models: "best_match",
    cell_selection: "nearest",
    timezone: "auto",
    forecast_days: "5"
  });

  const aqiParams = new URLSearchParams({
    latitude: String(lat),
    longitude: String(lon),
    current: "us_aqi,pm2_5,pm10,ozone",
    timezone: "auto"
  });

  const forecastUrl = `${OPEN_METEO_URLS.forecast}?${forecastParams.toString()}`;
  const aqiUrl = `${OPEN_METEO_URLS.airQuality}?${aqiParams.toString()}`;
  const needsReverse = cityName === "__AUTO__";

  const [weatherRes, aqiRes, reverseRes] = await Promise.allSettled([
    fetchJson(forecastUrl),
    fetchJson(aqiUrl),
    needsReverse ? fetchReversePlace(lat, lon) : Promise.resolve(null)
  ]);

  if (weatherRes.status !== "fulfilled") {
    throw weatherRes.reason;
  }

  const w = weatherRes.value;
  const cur = w.current;
  const daily = w.daily;
  const hourly = w.hourly;
  const isDay = cur.is_day ?? 1;
  const mapped = mapWmoToWeather(cur.weather_code, isDay);

  const currentIso = cur.time || hourly.time[0];
  let curHourIdx = hourly.time.findIndex((t) => t >= currentIso);
  if (curHourIdx < 0) curHourIdx = 0;

  let nextHourIdx = hourly.time.findIndex((t) => t > currentIso);
  if (nextHourIdx < 0) nextHourIdx = curHourIdx;

  const hourlySlots = [
    {
      label: "Now",
      hour24: extractHour24(currentIso),
      tempC: cur.temperature_2m,
      windKmh: cur.wind_speed_10m,
      precipProb: hourly.precipitation_probability?.[curHourIdx] ?? daily.precipitation_probability_max?.[0] ?? 0,
      type: mapped.type
    }
  ];

  for (let i = 1; i < 7; i += 1) {
    const idx = Math.min(nextHourIdx + (i - 1) * 2, hourly.time.length - 1);
    const slotMap = mapWmoToWeather(hourly.weather_code[idx], 1);
    hourlySlots.push({
      label: extractHHMM(hourly.time[idx]),
      hour24: extractHour24(hourly.time[idx]),
      tempC: hourly.temperature_2m[idx],
      windKmh: hourly.wind_speed_10m[idx],
      precipProb: hourly.precipitation_probability?.[idx] ?? 0,
      type: slotMap.type
    });
  }

  const todayHighC = Math.max(daily.temperature_2m_max[0], cur.temperature_2m);
  const todayLowC = Math.min(daily.temperature_2m_min[0], cur.temperature_2m);

  const forecast = daily.time.slice(0, 5).map((isoDate, idx) => {
    const dayMap = mapWmoToWeather(daily.weather_code[idx], 1);
    return {
      day: formatDayName(isoDate, idx),
      type: dayMap.type,
      condition: dayMap.condition,
      lowC: idx === 0 ? todayLowC : daily.temperature_2m_min[idx],
      highC: idx === 0 ? todayHighC : daily.temperature_2m_max[idx]
    };
  });

  const aqiData = aqiRes.status === "fulfilled" && aqiRes.value.current ? aqiRes.value.current : null;
  let resolvedName = cityName;
  let resolvedLabel = label;

  if (needsReverse) {
    const place =
      reverseRes.status === "fulfilled" && reverseRes.value
        ? reverseRes.value
        : resolveLocationFallback(lat, lon);
    resolvedName = place.name;
    resolvedLabel = place.label;
  }

  return {
    key: resolvedName.toLowerCase().trim(),
    name: resolvedName,
    label: resolvedLabel,
    lat,
    lon,
    tempC: cur.temperature_2m,
    realFeelC: cur.apparent_temperature,
    highC: todayHighC,
    lowC: todayLowC,
    type: mapped.type,
    condition: mapped.condition,
    isDay,
    uv: cur.uv_index ?? daily.uv_index_max?.[0] ?? 0,
    uvMax: daily.uv_index_max?.[0] ?? cur.uv_index ?? 0,
    humidity: cur.relative_humidity_2m,
    dewPointC: cur.dew_point_2m,
    windKmh: cur.wind_speed_10m,
    windDeg: cur.wind_direction_10m ?? 0,
    sunrise: extractHHMM(daily.sunrise[0]),
    sunset: extractHHMM(daily.sunset[0]),
    pressure: cur.surface_pressure ?? 1014,
    aqi: aqiData?.us_aqi ?? 55,
    pm25: aqiData?.pm2_5 ?? 16,
    pm10: aqiData?.pm10 ?? 28,
    o3: aqiData?.ozone ?? 35,
    isLive: true,
    fetchedAt: Date.now(),
    observedIso: currentIso,
    hourly: hourlySlots,
    forecast
  };
}

async function refreshSavedCitiesLive() {
  const citiesWithCoords = state.savedCities
    .map((city, idx) => {
      const fallback = SAMPLE_CITIES[city.key];
      const lat = typeof city.lat === "number" ? city.lat : fallback?.lat;
      const lon = typeof city.lon === "number" ? city.lon : fallback?.lon;
      return { city, idx, lat, lon };
    })
    .filter((entry) => typeof entry.lat === "number" && typeof entry.lon === "number");

  if (citiesWithCoords.length === 0) return;

  const params = new URLSearchParams({
    latitude: citiesWithCoords.map((e) => e.lat).join(","),
    longitude: citiesWithCoords.map((e) => e.lon).join(","),
    current: "temperature_2m,weather_code,is_day",
    daily: "temperature_2m_max,temperature_2m_min",
    models: "best_match",
    cell_selection: "nearest",
    timezone: "auto",
    forecast_days: "1"
  });

  try {
    const payload = await fetchJson(`${OPEN_METEO_URLS.forecast}?${params.toString()}`);
    const list = Array.isArray(payload) ? payload : [payload];

    list.forEach((item, pos) => {
      const target = citiesWithCoords[pos];
      if (!target || !item || !item.current) return;

      const mapped = mapWmoToWeather(item.current.weather_code, item.current.is_day ?? 1);
      const existing = state.savedCities[target.idx];
      if (!existing) return;

      const lowC = item.daily?.temperature_2m_min?.[0] ?? existing.lowC;
      const highC = item.daily?.temperature_2m_max?.[0] ?? existing.highC;

      state.savedCities[target.idx] = {
        ...existing,
        lat: target.lat,
        lon: target.lon,
        tempC: item.current.temperature_2m,
        lowC: Math.min(lowC, item.current.temperature_2m),
        highC: Math.max(highC, item.current.temperature_2m),
        type: mapped.type,
        condition: mapped.condition,
        isDay: item.current.is_day ?? existing.isDay,
        isLive: true,
        fetchedAt: Date.now()
      };
    });

    saveSavedCities();
    renderSavedCities();
    renderCityDots();
  } catch (_err) {
    // Keep cached saved city tiles if batch live refresh fails offline.
  }
}

async function loadCityByCoords(lat, lon, cityName, label, cachedFallback = null) {
  const requestId = ++state.activeRequestId;
  const displayName = cityName === "__AUTO__" ? "your current location" : cityName;
  setRefreshing(true);

  const isFreshCache =
    cachedFallback &&
    cachedFallback.isLive &&
    typeof cachedFallback.fetchedAt === "number" &&
    Date.now() - cachedFallback.fetchedAt < 15 * 60 * 1000;

  if (isFreshCache) {
    renderDashboard(cachedFallback, `Refreshing live Open-Meteo data for ${displayName}...`);
  } else {
    showStatus(`Fetching live Open-Meteo weather for ${displayName}...`);
  }

  try {
    const liveData = await fetchLiveWeatherByCoords(lat, lon, cityName, label);
    if (requestId !== state.activeRequestId) return;

    renderDashboard(liveData, `Live Open-Meteo weather updated for ${liveData.label}.`);
    renderAdvisoryIfNeeded(liveData);
  } catch (_err) {
    if (requestId !== state.activeRequestId) return;

    if (cachedFallback) {
      renderDashboard(
        { ...cachedFallback, isLive: false },
        `Offline fallback: showing cached weather for ${cachedFallback.label}.`,
        "warning"
      );
    } else {
      showStatus("Unable to reach Open-Meteo API right now. Check connection or try a saved city.", "error");
    }
  } finally {
    if (requestId === state.activeRequestId) {
      setRefreshing(false);
    }
  }
}

async function loadCityWeather(cityQuery, cachedFallback = null) {
  const trimmed = cityQuery.trim();
  if (!trimmed) {
    showStatus("Please enter a city name to search.", "warning");
    return;
  }

  closeSuggestions();
  const lower = trimmed.toLowerCase();
  const normalizedBase = lower.split(",")[0].trim();
  const localSample =
    cachedFallback ||
    SAMPLE_CITIES[lower] ||
    SAMPLE_CITIES[normalizedBase] ||
    state.savedCities.find((c) => c.key === lower || c.key === normalizedBase);

  if (typeof localSample?.lat === "number" && typeof localSample?.lon === "number") {
    await loadCityByCoords(localSample.lat, localSample.lon, localSample.name, localSample.label, localSample);
    return;
  }

  const requestId = ++state.activeRequestId;
  setRefreshing(true);
  showStatus(`Searching Open-Meteo Geocoding for "${trimmed}"...`);

  try {
    const geoParams = new URLSearchParams({
      name: trimmed,
      count: "1",
      language: "en",
      format: "json"
    });
    const geo = await fetchJson(`${OPEN_METEO_URLS.geocoding}?${geoParams.toString()}`);
    if (requestId !== state.activeRequestId) return;

    if (!geo.results || geo.results.length === 0) {
      throw new Error("CITY_NOT_FOUND");
    }

    const place = geo.results[0];
    const label = formatPlaceLabel(place);
    const liveData = await fetchLiveWeatherByCoords(place.latitude, place.longitude, place.name, label);
    if (requestId !== state.activeRequestId) return;

    renderDashboard(liveData, `Live Open-Meteo weather updated for ${label}.`);
    renderAdvisoryIfNeeded(liveData);
  } catch (error) {
    if (requestId !== state.activeRequestId) return;
    if (error.message === "CITY_NOT_FOUND") {
      showStatus(`No city found matching "${trimmed}" on Open-Meteo. Try another name.`, "error");
    } else {
      showStatus("Unable to reach Open-Meteo API right now. Check connection or try a saved city.", "error");
    }
  } finally {
    if (requestId === state.activeRequestId) {
      setRefreshing(false);
    }
  }
}

function closeSuggestions() {
  if (!dom.searchSuggestions || !dom.citySearch) return;
  state.suggestions = [];
  state.highlightedSuggestion = -1;
  dom.searchSuggestions.textContent = "";
  dom.searchSuggestions.classList.remove("is-open");
  dom.citySearch.setAttribute("aria-expanded", "false");
}

function selectSuggestion(place) {
  const label = formatPlaceLabel(place);
  dom.citySearch.value = place.name;
  closeSuggestions();
  loadCityByCoords(place.latitude, place.longitude, place.name, label);
}

function renderSuggestions(results) {
  if (!dom.searchSuggestions || !dom.citySearch) return;
  dom.searchSuggestions.textContent = "";
  state.suggestions = results;
  state.highlightedSuggestion = -1;

  if (!results || results.length === 0) {
    dom.searchSuggestions.classList.remove("is-open");
    dom.citySearch.setAttribute("aria-expanded", "false");
    return;
  }

  results.forEach((place, idx) => {
    const li = document.createElement("li");
    li.setAttribute("role", "option");

    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "suggestion-item";
    btn.dataset.index = String(idx);

    const nameEl = document.createElement("span");
    nameEl.className = "suggestion-name";
    nameEl.textContent = place.name;

    const regionParts = [place.admin1, place.country].filter(Boolean);
    const metaEl = document.createElement("span");
    metaEl.className = "suggestion-meta";
    metaEl.textContent = `${regionParts.join(", ") || "Location"} · ${place.latitude.toFixed(2)}°, ${place.longitude.toFixed(2)}°`;

    btn.append(nameEl, metaEl);
    btn.addEventListener("click", () => selectSuggestion(place));

    li.appendChild(btn);
    dom.searchSuggestions.appendChild(li);
  });

  dom.searchSuggestions.classList.add("is-open");
  dom.citySearch.setAttribute("aria-expanded", "true");
}

function updateHighlightedSuggestion() {
  if (!dom.searchSuggestions) return;
  const items = dom.searchSuggestions.querySelectorAll(".suggestion-item");
  items.forEach((btn, idx) => {
    btn.classList.toggle("is-highlighted", idx === state.highlightedSuggestion);
  });
}

async function fetchCitySuggestions(query) {
  if (state.geoAbortController) {
    state.geoAbortController.abort();
  }
  state.geoAbortController = new AbortController();

  try {
    const params = new URLSearchParams({
      name: query,
      count: "6",
      language: "en",
      format: "json"
    });
    const data = await fetchJson(
      `${OPEN_METEO_URLS.geocoding}?${params.toString()}`,
      6000,
      state.geoAbortController.signal
    );
    const remoteResults = data.results || [];
    const qLower = query.toLowerCase();
    const localMatches = Object.values(SAMPLE_CITIES)
      .filter((c) => c.name.toLowerCase().startsWith(qLower))
      .map((c) => ({
        name: c.name,
        admin1: c.admin1 || "",
        country: c.country || "India",
        latitude: c.lat,
        longitude: c.lon
      }))
      .filter(
        (localPlace) =>
          !remoteResults.some(
            (r) =>
              Math.abs(r.latitude - localPlace.latitude) < 0.08 &&
              Math.abs(r.longitude - localPlace.longitude) < 0.08
          )
      );

    renderSuggestions([...localMatches, ...remoteResults].slice(0, 6));
  } catch (err) {
    if (err.message !== "ABORTED" && err.name !== "AbortError") {
      closeSuggestions();
    }
  }
}

function handleCurrentLocation() {
  if (!navigator.geolocation) {
    showStatus("Geolocation is not supported in this browser.", "error");
    return;
  }

  setRefreshing(true);
  showStatus("Detecting your current coordinates...");
  navigator.geolocation.getCurrentPosition(
    async (pos) => {
      const { latitude, longitude } = pos.coords;
      await loadCityByCoords(latitude, longitude, "__AUTO__", "__AUTO__");
    },
    (err) => {
      setRefreshing(false);
      if (err?.code === 1) {
        const secureHint =
          typeof window !== "undefined" && window.isSecureContext === false
            ? " (Browser geolocation needs HTTPS or localhost.)"
            : "";
        showStatus(`Location permission denied${secureHint} Search for your city instead.`, "warning");
      } else if (err?.code === 3) {
        showStatus("Location request timed out. Try again or search your city.", "warning");
      } else {
        showStatus("Could not determine GPS location. Search for your city instead.", "warning");
      }
    },
    { enableHighAccuracy: true, timeout: 10000, maximumAge: 60000 }
  );
}

async function handleManualRefresh() {
  const current = state.current;
  if (typeof current.lat === "number" && typeof current.lon === "number") {
    await Promise.all([
      loadCityByCoords(current.lat, current.lon, current.name, current.label, current),
      refreshSavedCitiesLive()
    ]);
  } else {
    await Promise.all([loadCityWeather(current.name, current), refreshSavedCitiesLive()]);
  }
}

function syncPreferenceControls() {
  dom.tempUnitSelect.value = state.prefs.tempUnit;
  dom.windUnitSelect.value = state.prefs.windUnit;
  dom.clockSelect.value = state.prefs.clock;
  dom.alertsSelect.value = state.prefs.alerts;
}

function bindEvents() {
  dom.searchForm.addEventListener("submit", (event) => {
    event.preventDefault();
    if (state.highlightedSuggestion >= 0 && state.suggestions[state.highlightedSuggestion]) {
      selectSuggestion(state.suggestions[state.highlightedSuggestion]);
      return;
    }
    loadCityWeather(dom.citySearch.value);
  });

  dom.citySearch.addEventListener("input", () => {
    clearTimeout(state.searchDebounceTimer);
    const val = dom.citySearch.value.trim();
    if (val.length < 2) {
      closeSuggestions();
      return;
    }
    state.searchDebounceTimer = setTimeout(() => {
      fetchCitySuggestions(val);
    }, 280);
  });

  dom.citySearch.addEventListener("keydown", (event) => {
    if (state.suggestions.length === 0) return;

    if (event.key === "ArrowDown") {
      event.preventDefault();
      state.highlightedSuggestion = (state.highlightedSuggestion + 1) % state.suggestions.length;
      updateHighlightedSuggestion();
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      state.highlightedSuggestion =
        (state.highlightedSuggestion - 1 + state.suggestions.length) % state.suggestions.length;
      updateHighlightedSuggestion();
    } else if (event.key === "Escape") {
      closeSuggestions();
    }
  });

  if (typeof document.addEventListener === "function") {
    document.addEventListener("click", (event) => {
      if (dom.searchForm && !dom.searchForm.parentElement?.contains(event.target)) {
        closeSuggestions();
      }
    });

    // Desktop keyboard arrow navigation across saved locations
    document.addEventListener("keydown", (event) => {
      if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
      if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
      if (state.suggestions.length > 0) return;

      const targetTag = event.target?.tagName;
      if (
        targetTag === "INPUT" ||
        targetTag === "TEXTAREA" ||
        targetTag === "SELECT" ||
        event.target?.isContentEditable ||
        event.target?.classList?.contains("dot")
      ) {
        return;
      }

      event.preventDefault();
      stepSavedCity(event.key === "ArrowRight" ? 1 : -1);
    });
  }

  // Mobile touch swipe navigation on the Hero card
  if (dom.heroCard) {
    let touchStartX = null;
    let touchStartY = null;
    let touchStartTime = 0;

    dom.heroCard.addEventListener(
      "touchstart",
      (event) => {
        if (!event.touches || event.touches.length !== 1) {
          touchStartX = null;
          return;
        }
        touchStartX = event.touches[0].clientX;
        touchStartY = event.touches[0].clientY;
        touchStartTime = Date.now();
      },
      { passive: true }
    );

    dom.heroCard.addEventListener(
      "touchend",
      (event) => {
        if (touchStartX === null || !event.changedTouches || event.changedTouches.length === 0) {
          return;
        }
        const deltaX = event.changedTouches[0].clientX - touchStartX;
        const deltaY = event.changedTouches[0].clientY - touchStartY;
        const elapsed = Date.now() - touchStartTime;
        touchStartX = null;
        touchStartY = null;

        if (elapsed <= 750 && Math.abs(deltaX) >= 40 && Math.abs(deltaX) > Math.abs(deltaY) * 1.25) {
          stepSavedCity(deltaX < 0 ? 1 : -1);
        }
      },
      { passive: true }
    );

    dom.heroCard.addEventListener("animationend", () => {
      dom.heroCard.classList.remove("slide-from-right", "slide-from-left");
    });
  }

  dom.refreshBtn?.addEventListener("click", handleManualRefresh);
  dom.locateBtn.addEventListener("click", handleCurrentLocation);
  dom.addCityBtn.addEventListener("click", toggleSaveCurrentCity);
  dom.resetCitiesBtn?.addEventListener("click", resetSavedCities);

  dom.navPills.forEach((pill) => {
    pill.addEventListener("click", () => {
      dom.navPills.forEach((p) => p.classList.remove("active"));
      pill.classList.add("active");
    });
  });

  if (typeof IntersectionObserver === "function" && dom.navPills.length > 0) {
    const sections = ["overview", "hourly", "telemetry", "forecast", "cities", "settings"]
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if (sections.length > 0) {
      const observer = new IntersectionObserver(
        (entries) => {
          const visible = entries.find((e) => e.isIntersecting);
          if (!visible) return;
          const targetHref = `#${visible.target.id}`;
          dom.navPills.forEach((pill) => {
            pill.classList.toggle("active", pill.getAttribute("href") === targetHref);
          });
        },
        { rootMargin: "-35% 0px -55% 0px", threshold: 0.01 }
      );
      sections.forEach((section) => observer.observe(section));
    }
  }

  dom.tempUnitSelect.addEventListener("change", () => {
    state.prefs.tempUnit = dom.tempUnitSelect.value;
    savePreferences();
    renderDashboard(state.current, `Switched temperature unit to °${state.prefs.tempUnit}.`);
  });

  dom.windUnitSelect.addEventListener("change", () => {
    state.prefs.windUnit = dom.windUnitSelect.value;
    savePreferences();
    renderDashboard(state.current, `Switched wind speed unit to ${formatWindValue(10).unit}.`);
  });

  dom.clockSelect.addEventListener("change", () => {
    state.prefs.clock = dom.clockSelect.value;
    savePreferences();
    renderDashboard(state.current, `Switched clock format to ${state.prefs.clock}.`);
  });

  dom.alertsSelect.addEventListener("change", () => {
    state.prefs.alerts = dom.alertsSelect.value;
    savePreferences();
    const label = state.prefs.alerts === "on" ? "enabled" : "muted";
    renderDashboard(state.current, `Weather advisories ${label}.`);
  });
}

function init() {
  syncPreferenceControls();
  bindEvents();

  const initialCity = loadLastCity() || state.savedCities[0] || SAMPLE_CITIES.ahmedabad;
  if (typeof initialCity.lat === "number" && typeof initialCity.lon === "number") {
    loadCityByCoords(initialCity.lat, initialCity.lon, initialCity.name, initialCity.label, initialCity);
  } else {
    renderDashboard(initialCity);
    loadCityWeather(initialCity.name, initialCity);
  }

  refreshSavedCitiesLive();

  if (typeof setInterval === "function" && typeof document.visibilityState === "string") {
    setInterval(() => {
      if (document.visibilityState === "visible") {
        handleManualRefresh();
      }
    }, AUTO_REFRESH_MS);
  }
}

init();
