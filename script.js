"use strict";

const SVG_NS = "http://www.w3.org/2000/svg";
const STORAGE_KEYS = {
  prefs: "weathernow_prefs_v1",
  cities: "weathernow_saved_cities_v1"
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
    lat: 23.0225,
    lon: 72.5714,
    tempC: 28,
    realFeelC: 27,
    highC: 30,
    lowC: 17,
    type: "sunny",
    condition: "Clear Skies",
    uv: 5,
    humidity: 68,
    windKmh: 8.3,
    windDeg: 315,
    sunrise: "07:12",
    sunset: "17:55",
    pressure: 1014,
    aqi: 103,
    pm25: 36,
    pm10: 62,
    o3: 41,
    hourly: [
      { label: "Now", hour24: 13, tempC: 28, windKmh: 8.3, type: "sunny" },
      { label: "14:00", hour24: 14, tempC: 30, windKmh: 9.1, type: "sunny" },
      { label: "16:00", hour24: 16, tempC: 27, windKmh: 7.8, type: "cloudy" },
      { label: "18:00", hour24: 18, tempC: 24, windKmh: 7.4, type: "cloudy" },
      { label: "20:00", hour24: 20, tempC: 21, windKmh: 7.4, type: "cloudy" },
      { label: "22:00", hour24: 22, tempC: 20, windKmh: 8.0, type: "rainy" },
      { label: "00:00", hour24: 0, tempC: 19, windKmh: 7.4, type: "cloudy" }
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
    lat: 23.5419,
    lon: 72.4216,
    tempC: 21,
    realFeelC: 20,
    highC: 30,
    lowC: 17,
    type: "sunny",
    condition: "Clear",
    uv: 0,
    humidity: 84,
    windKmh: 8.3,
    windDeg: 315,
    sunrise: "07:12",
    sunset: "17:55",
    pressure: 1014,
    aqi: 103,
    pm25: 38,
    pm10: 65,
    o3: 39,
    hourly: [
      { label: "Now", hour24: 23, tempC: 21, windKmh: 8.3, type: "sunny" },
      { label: "00:00", hour24: 0, tempC: 20, windKmh: 7.4, type: "cloudy" },
      { label: "01:00", hour24: 1, tempC: 20, windKmh: 7.4, type: "cloudy" },
      { label: "02:00", hour24: 2, tempC: 20, windKmh: 7.4, type: "cloudy" },
      { label: "03:00", hour24: 3, tempC: 19, windKmh: 7.4, type: "cloudy" },
      { label: "04:00", hour24: 4, tempC: 19, windKmh: 7.4, type: "cloudy" },
      { label: "05:00", hour24: 5, tempC: 19, windKmh: 7.4, type: "cloudy" }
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
    uv: 3,
    humidity: 86,
    windKmh: 19.4,
    windDeg: 245,
    sunrise: "07:03",
    sunset: "18:04",
    pressure: 1009,
    aqi: 88,
    pm25: 29,
    pm10: 54,
    o3: 33,
    hourly: [
      { label: "Now", hour24: 13, tempC: 26, windKmh: 19.4, type: "rainy" },
      { label: "14:00", hour24: 14, tempC: 27, windKmh: 21.0, type: "rainy" },
      { label: "16:00", hour24: 16, tempC: 26, windKmh: 18.5, type: "rainy" },
      { label: "18:00", hour24: 18, tempC: 25, windKmh: 16.2, type: "cloudy" },
      { label: "20:00", hour24: 20, tempC: 24, windKmh: 14.0, type: "cloudy" },
      { label: "22:00", hour24: 22, tempC: 24, windKmh: 13.5, type: "rainy" },
      { label: "00:00", hour24: 0, tempC: 23, windKmh: 12.8, type: "cloudy" }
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
    uv: 1,
    humidity: 79,
    windKmh: 16.5,
    windDeg: 265,
    sunrise: "07:56",
    sunset: "15:52",
    pressure: 1018,
    aqi: 34,
    pm25: 11,
    pm10: 19,
    o3: 44,
    hourly: [
      { label: "Now", hour24: 13, tempC: 13, windKmh: 16.5, type: "cloudy" },
      { label: "14:00", hour24: 14, tempC: 14, windKmh: 17.2, type: "cloudy" },
      { label: "16:00", hour24: 16, tempC: 12, windKmh: 15.8, type: "rainy" },
      { label: "18:00", hour24: 18, tempC: 11, windKmh: 14.4, type: "cloudy" },
      { label: "20:00", hour24: 20, tempC: 10, windKmh: 13.0, type: "cloudy" },
      { label: "22:00", hour24: 22, tempC: 9, windKmh: 12.6, type: "rainy" },
      { label: "00:00", hour24: 0, tempC: 8, windKmh: 11.4, type: "cloudy" }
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
    uv: 3,
    humidity: 54,
    windKmh: 11.2,
    windDeg: 35,
    sunrise: "06:41",
    sunset: "16:30",
    pressure: 1021,
    aqi: 42,
    pm25: 13,
    pm10: 22,
    o3: 48,
    hourly: [
      { label: "Now", hour24: 13, tempC: 16, windKmh: 11.2, type: "sunny" },
      { label: "14:00", hour24: 14, tempC: 17, windKmh: 12.0, type: "sunny" },
      { label: "16:00", hour24: 16, tempC: 15, windKmh: 10.5, type: "cloudy" },
      { label: "18:00", hour24: 18, tempC: 13, windKmh: 9.8, type: "cloudy" },
      { label: "20:00", hour24: 20, tempC: 12, windKmh: 8.6, type: "sunny" },
      { label: "22:00", hour24: 22, tempC: 10, windKmh: 8.2, type: "sunny" },
      { label: "00:00", hour24: 0, tempC: 9, windKmh: 7.5, type: "cloudy" }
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

const state = {
  prefs: loadPreferences(),
  savedCities: loadSavedCities(),
  current: SAMPLE_CITIES.ahmedabad
};

const dom = {
  body: document.body,
  searchForm: document.getElementById("searchForm"),
  citySearch: document.getElementById("citySearch"),
  locateBtn: document.getElementById("locateBtn"),
  addCityBtn: document.getElementById("addCityBtn"),
  statusBanner: document.getElementById("statusBanner"),
  navPills: document.querySelectorAll(".nav-pill"),

  heroDate: document.getElementById("heroDate"),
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
  const [hourStr, minStr] = time24.split(":");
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

function mapWmoToWeather(code) {
  if (code === 0 || code === 1) {
    return { type: "sunny", condition: code === 0 ? "Clear Skies" : "Mostly Clear" };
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
  const todayLabel = new Intl.DateTimeFormat("en-US", {
    weekday: "long",
    month: "short",
    day: "numeric"
  }).format(new Date());

  dom.body.setAttribute("data-weather", data.type);
  dom.heroDate.textContent = `Live Overview · ${todayLabel}`;
  dom.heroCity.textContent = data.label;
  dom.heroSummary.textContent = `${data.condition} · High ${convertTemp(data.highC)}° / Low ${convertTemp(data.lowC)}°`;

  dom.heroIcon.src = asset.icon;
  dom.heroIcon.alt = asset.alt;

  dom.heroTemp.textContent = convertTemp(data.tempC);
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

function renderCityDots() {
  dom.cityDots.textContent = "";
  const activeKey = state.current.key;
  state.savedCities.forEach((city) => {
    const dot = document.createElement("span");
    dot.className = `dot${city.key === activeKey ? " active" : ""}`;
    dot.title = city.name;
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

    const timeEl = document.createElement("span");
    timeEl.className = "hour-time";
    timeEl.textContent = formatHourLabel(slot.hour24, idx === 0);

    card.append(tempEl, imgEl, windEl, timeEl);
    dom.hourlyTrack.appendChild(card);
  });

  dom.hourlyMeta.textContent = `Next ${slots.length} Slots`;
}

function renderTelemetry(data) {
  const unit = `°${state.prefs.tempUnit}`;

  // 1. UV Index
  const uvRounded = Math.round(data.uv);
  const uvMeta = getUvInfo(uvRounded);
  const uvRatio = clamp(uvRounded / 11, 0, 1);
  const uvPt = polarToCartesian(50, 52, 36, -123 + 246 * uvRatio);
  dom.uvState.textContent = uvMeta.label;
  dom.uvSub.textContent = uvRounded === 0 ? "Low UV tonight" : `Index ${uvRounded} · Protect skin`;
  dom.uvCenterNum.textContent = String(uvRounded);
  dom.uvDot.setAttribute("cx", uvPt.x.toFixed(1));
  dom.uvDot.setAttribute("cy", uvPt.y.toFixed(1));
  dom.uvDot.setAttribute("fill", uvMeta.color);

  // 2. Humidity
  const humidity = clamp(Math.round(data.humidity), 0, 100);
  const dewPointC = computeDewPointC(data.tempC, humidity);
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

  // 5. Sunrise & Sunset Horizon Arch
  dom.sunriseState.textContent = formatClock(data.sunrise);
  dom.sunsetSub.textContent = `Sunset · ${formatClock(data.sunset)}`;
  dom.svgSunriseTime.textContent = data.sunrise;
  dom.svgSunsetTime.textContent = data.sunset;

  const now = new Date();
  const nowMinutes = now.getHours() * 60 + now.getMinutes();
  const [srH, srM] = data.sunrise.split(":").map(Number);
  const [ssH, ssM] = data.sunset.split(":").map(Number);
  const srMinutes = srH * 60 + srM;
  const ssMinutes = ssH * 60 + ssM;
  const t = ssMinutes > srMinutes ? clamp((nowMinutes - srMinutes) / (ssMinutes - srMinutes), 0, 1) : 0.5;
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
    const isActive = city.key === state.current.key;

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
      loadCityWeather(city.name, city);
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
  const isSaved = state.savedCities.some((c) => c.key === state.current.key);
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
  const idx = state.savedCities.findIndex((c) => c.key === data.key);
  if (idx !== -1) {
    state.savedCities[idx] = { ...data };
    saveSavedCities();
  }
}

function renderDashboard(data, customStatus = null, statusTone = "info") {
  state.current = data;
  syncCurrentIntoSaved(data);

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
  const existsIdx = state.savedCities.findIndex((c) => c.key === current.key);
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

async function fetchJson(url, timeoutMs = 6000) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const res = await fetch(url, { signal: controller.signal });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return await res.json();
  } finally {
    clearTimeout(timer);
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

async function fetchLiveWeatherByCoords(lat, lon, cityName, label) {
  const forecastUrl =
    `https://api.open-meteo.com/v1/forecast?latitude=${encodeURIComponent(lat)}` +
    `&longitude=${encodeURIComponent(lon)}` +
    `&current=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,surface_pressure,wind_speed_10m,wind_direction_10m,uv_index` +
    `&hourly=temperature_2m,weather_code,wind_speed_10m` +
    `&daily=weather_code,temperature_2m_max,temperature_2m_min,sunrise,sunset,uv_index_max` +
    `&timezone=auto&forecast_days=5`;

  const aqiUrl =
    `https://air-quality-api.open-meteo.com/v1/air-quality?latitude=${encodeURIComponent(lat)}` +
    `&longitude=${encodeURIComponent(lon)}` +
    `&current=us_aqi,pm2_5,pm10,ozone&timezone=auto`;

  const [weatherRes, aqiRes] = await Promise.allSettled([
    fetchJson(forecastUrl),
    fetchJson(aqiUrl)
  ]);

  if (weatherRes.status !== "fulfilled") {
    throw weatherRes.reason;
  }

  const w = weatherRes.value;
  const cur = w.current;
  const daily = w.daily;
  const hourly = w.hourly;
  const mapped = mapWmoToWeather(cur.weather_code);

  const currentIso = cur.time || hourly.time[0];
  let startIdx = hourly.time.findIndex((t) => t >= currentIso);
  if (startIdx < 0) startIdx = 0;

  const hourlySlots = [];
  for (let i = 0; i < 7; i += 1) {
    const idx = Math.min(startIdx + i * 2, hourly.time.length - 1);
    const slotMap = mapWmoToWeather(hourly.weather_code[idx]);
    hourlySlots.push({
      label: i === 0 ? "Now" : extractHHMM(hourly.time[idx]),
      hour24: extractHour24(hourly.time[idx]),
      tempC: hourly.temperature_2m[idx],
      windKmh: hourly.wind_speed_10m[idx],
      type: slotMap.type
    });
  }

  const forecast = daily.time.slice(0, 5).map((isoDate, idx) => {
    const dayMap = mapWmoToWeather(daily.weather_code[idx]);
    return {
      day: formatDayName(isoDate, idx),
      type: dayMap.type,
      condition: dayMap.condition,
      lowC: daily.temperature_2m_min[idx],
      highC: daily.temperature_2m_max[idx]
    };
  });

  const aqiData = aqiRes.status === "fulfilled" && aqiRes.value.current ? aqiRes.value.current : null;

  return {
    key: cityName.toLowerCase().trim(),
    name: cityName,
    label,
    lat,
    lon,
    tempC: cur.temperature_2m,
    realFeelC: cur.apparent_temperature,
    highC: daily.temperature_2m_max[0],
    lowC: daily.temperature_2m_min[0],
    type: mapped.type,
    condition: mapped.condition,
    uv: cur.uv_index ?? daily.uv_index_max[0] ?? 0,
    humidity: cur.relative_humidity_2m,
    windKmh: cur.wind_speed_10m,
    windDeg: cur.wind_direction_10m ?? 0,
    sunrise: extractHHMM(daily.sunrise[0]),
    sunset: extractHHMM(daily.sunset[0]),
    pressure: cur.surface_pressure ?? 1014,
    aqi: aqiData?.us_aqi ?? 55,
    pm25: aqiData?.pm2_5 ?? 16,
    pm10: aqiData?.pm10 ?? 28,
    o3: aqiData?.ozone ?? 35,
    hourly: hourlySlots,
    forecast
  };
}

async function loadCityWeather(cityQuery, cachedFallback = null) {
  const trimmed = cityQuery.trim();
  if (!trimmed) {
    showStatus("Please enter a city name to search.", "warning");
    return;
  }

  const lower = trimmed.toLowerCase();
  const localSample = cachedFallback || SAMPLE_CITIES[lower] || state.savedCities.find((c) => c.key === lower);

  if (localSample) {
    renderDashboard(localSample, `Updating live weather for ${localSample.name}...`);
  } else {
    showStatus(`Searching weather for "${trimmed}"...`);
  }

  try {
    let lat = localSample?.lat;
    let lon = localSample?.lon;
    let name = localSample?.name;
    let label = localSample?.label;

    if (lat === undefined || lon === undefined) {
      const geoUrl = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(trimmed)}&count=1&language=en&format=json`;
      const geo = await fetchJson(geoUrl);
      if (!geo.results || geo.results.length === 0) {
        throw new Error("CITY_NOT_FOUND");
      }
      const place = geo.results[0];
      lat = place.latitude;
      lon = place.longitude;
      name = place.name;
      label = place.country ? `${place.name}, ${place.country}` : place.name;
    }

    const liveData = await fetchLiveWeatherByCoords(lat, lon, name, label);
    renderDashboard(liveData, `Live weather updated for ${label}.`);
    renderAdvisoryIfNeeded(liveData);
  } catch (error) {
    if (error.message === "CITY_NOT_FOUND") {
      showStatus(`No city found matching "${trimmed}". Try another search.`, "error");
      return;
    }
    if (localSample) {
      renderDashboard(localSample, `Offline mode: showing cached weather for ${localSample.label}.`, "warning");
    } else {
      showStatus("Unable to fetch live weather right now. Try a saved city or check connection.", "error");
    }
  }
}

function handleCurrentLocation() {
  if (!navigator.geolocation) {
    showStatus("Geolocation is not supported in this browser.", "error");
    return;
  }

  showStatus("Detecting your current coordinates...");
  navigator.geolocation.getCurrentPosition(
    async (pos) => {
      try {
        const { latitude, longitude } = pos.coords;
        const liveData = await fetchLiveWeatherByCoords(
          latitude,
          longitude,
          "Current Location",
          "Your Current Location"
        );
        renderDashboard(liveData, "Live weather loaded for your current location.");
      } catch (_err) {
        showStatus("Could not fetch weather for your current location.", "error");
      }
    },
    () => {
      showStatus("Location permission denied. Search for a city instead.", "warning");
    },
    { timeout: 8000 }
  );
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
    loadCityWeather(dom.citySearch.value);
  });

  dom.locateBtn.addEventListener("click", handleCurrentLocation);
  dom.addCityBtn.addEventListener("click", toggleSaveCurrentCity);

  dom.navPills.forEach((pill) => {
    pill.addEventListener("click", () => {
      dom.navPills.forEach((p) => p.classList.remove("active"));
      pill.classList.add("active");
    });
  });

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
  const initialCity = state.savedCities[0] || SAMPLE_CITIES.ahmedabad;
  renderDashboard(initialCity);
  loadCityWeather(initialCity.name, initialCity);
}

init();
