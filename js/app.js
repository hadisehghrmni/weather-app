console.log("به اپلیکیشن آب وهوا خوش آمدید! ");
console.log("فایل جاوااسکریپت با موفقیت به HTML متصل شد");
const POPULAR_CITIES = [
  { name: "تهران", admin1: "تهران", lat: 35.6892, lon: 51.389 },
  { name: "مشهد", admin1: "خراسان رضوی", lat: 36.2605, lon: 59.6168 },
  { name: "اصفهان", admin1: "اصفهان", lat: 32.6546, lon: 51.668 },
  { name: "شیراز", admin1: "فارس", lat: 29.5918, lon: 52.5837 },
  { name: "تبریز", admin1: "آذربایجان شرقی", lat: 38.0962, lon: 46.2738 },
  { name: "اهواز", admin1: "خوزستان", lat: 31.3183, lon: 48.6706 },
];

/* ---------- ذخیره شهر در localStorage ---------- */

const STORAGE_KEY = "weather-city";

function loadSavedCity() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    if (
      saved &&
      saved.name &&
      typeof saved.lat === "number" &&
      typeof saved.lon === "number"
    ) {
      return saved;
    }
  } catch {
    // داده خراب یا localStorage در دسترس نیست
  }
  return POPULAR_CITIES[0];
}

function saveCity(city) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(city));
  } catch {
    // فقط ذخیره نمی‌شود
  }
}

let selectedCity = loadSavedCity();

const cityLabel = (c) => (c.admin1 ? `${c.name}، ${c.admin1}` : c.name);

const normalize = (s) => s.replace(/ي/g, "ی").replace(/ك/g, "ک");

/* ---------- تم بر اساس ساعت ---------- */

function getTheme(hour) {
  return hour >= 6 && hour < 18 ? "day" : "night";
}

// ساعت محلی شهر از خود API؛ برای تست می‌شود ?hour=5 به آدرس اضافه کرد
function getCityHour(current) {
  const test = new URLSearchParams(location.search).get("hour");
  if (test !== null && test.trim() !== "" && !Number.isNaN(Number(test))) {
    return Number(test);
  }
  return Number(current.time.slice(11, 13));
}

/* ---------- آیکون‌های آب‌وهوا ---------- */

function describeWeather(code, isDay) {
  if (code === 0) {
    return isDay
      ? { icon: "./images/Sun.svg", text: "آسمان صاف" }
      : { icon: "./images/Moon.svg", text: "آسمان صاف" };
  }

  if (code === 1) {
    return isDay
      ? { icon: "./images/Sun slow wind.svg", text: "عمدتاً صاف" }
      : { icon: "./images/Moon slow wind.svg", text: "عمدتاً صاف" };
  }

  if (code === 2) {
    return isDay
      ? { icon: "./images/Sun cloud.svg", text: "نیمه ابری" }
      : { icon: "./images/Moon cloud.svg", text: "نیمه ابری" };
  }

  if (code === 3) return { icon: "./images/Cloud.svg", text: "ابری" };

  if (code === 45 || code === 48)
    return { icon: "./images/Cloud slow wind.svg", text: "مه‌آلود" };

  if (code >= 51 && code <= 57) {
    return isDay
      ? { icon: "./images/Sun cloud little rain.svg", text: "نم‌نم باران" }
      : { icon: "./images/Moon cloud little rain.svg", text: "نم‌نم باران" };
  }

  if (code >= 61 && code <= 67)
    return { icon: "./images/Cloud mid rain.svg", text: "باران" };

  if (code >= 71 && code <= 77)
    return { icon: "./images/Big snow.svg", text: "برف" };

  if (code >= 80 && code <= 82) {
    return isDay
      ? { icon: "./images/Cloud angled rain.svg", text: "رگبار" }
      : { icon: "./images/Moon cloud angled rain.svg", text: "رگبار" };
  }

  if (code === 85 || code === 86) {
    return isDay
      ? { icon: "./images/Cloud snow.svg", text: "رگبار برف" }
      : { icon: "./images/Moon cloud snow.svg", text: "رگبار برف" };
  }

  if (code >= 95) {
    return isDay
      ? { icon: "./images/Cloud angled rain zap.svg", text: "رعدوبرق" }
      : { icon: "./images/Moon cloud angled rain.svg", text: "رعدوبرق" };
  }

  return { icon: "❓", text: "نامشخص" };
}

function faNum(n) {
  return Math.round(n).toLocaleString("fa-IR");
}

/* ---------- عناصر صفحه ---------- */

const weatherEl = document.getElementById("weather");
const contentEl = weatherEl.querySelector(".content");

const loadingEl = document.createElement("div");
loadingEl.className = "state state--loading";
loadingEl.hidden = true;
loadingEl.innerHTML =
  '<div class="state__spinner"></div><p>در حال دریافت اطلاعات هوا...</p>';

const errorEl = document.createElement("div");
errorEl.className = "state state--error";
errorEl.hidden = true;
errorEl.setAttribute("role", "alert");
errorEl.innerHTML =
  '<p class="state__message"></p><button type="button" class="state__retry">تلاش دوباره</button>';
const errorMessageEl = errorEl.querySelector(".state__message");

weatherEl.insertBefore(loadingEl, contentEl);
weatherEl.insertBefore(errorEl, contentEl);

function showFrame(name) {
  loadingEl.hidden = name !== "loading";
  errorEl.hidden = name !== "error";
  contentEl.hidden = name !== "result";
}

/* ---------- انتخاب شهر ---------- */

const PIN_SVG = `
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"
       stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z" />
    <circle cx="12" cy="9.5" r="2.5" />
  </svg>`;

const pickerEl = document.getElementById("cityPicker");
const cityButton = document.getElementById("cityButton");
const panel = document.getElementById("cityPanel");
const input = document.getElementById("cityInput");
const menu = document.getElementById("cityList");
const backButton = document.getElementById("cityBack");
const clearButton = document.getElementById("cityClear");

const backdrop = document.createElement("div");
backdrop.className = "backdrop";
backdrop.hidden = true;
weatherEl.appendChild(backdrop);

let currentItems = [];
let activeIndex = -1;

let searchTimer;
let searchId = 0;

async function searchCities(query) {
  const params = new URLSearchParams({
    name: query,
    count: 5,
    language: "fa",
    countryCode: "IR",
  });
  const response = await fetch(
    `https://geocoding-api.open-meteo.com/v1/search?${params}`
  );
  if (!response.ok) throw new Error(`HTTP_${response.status}`);

  const data = await response.json();

  return (data.results || []).map((r) => ({
    name: r.name,
    admin1: r.admin1 || "",
    lat: r.latitude,
    lon: r.longitude,
  }));
}

function renderMenu(items, message) {
  menu.innerHTML = "";
  currentItems = items;
  activeIndex = -1;

  if (message) {
    const li = document.createElement("li");
    li.className = "city-menu__msg";
    li.textContent = message;
    menu.appendChild(li);
    return;
  }

  items.forEach((city, i) => {
    const li = document.createElement("li");
    li.className = "city-menu__item";
    li.setAttribute("role", "option");
    li.dataset.index = i;
    li.insertAdjacentHTML("beforeend", PIN_SVG);

    const text = document.createElement("span");
    const bold = document.createElement("b");
    bold.textContent = city.name;
    text.appendChild(bold);
    if (city.admin1) text.append(`، ${city.admin1}`);
    li.appendChild(text);

    menu.appendChild(li);
  });
}

function setMenuOpen(open) {
  panel.hidden = !open;
  backdrop.hidden = !open;
  weatherEl.classList.toggle("menu-open", open);
  cityButton.setAttribute("aria-expanded", String(open));

  if (open) {
    input.value = "";
    clearButton.hidden = true;
    renderMenu(POPULAR_CITIES);
    input.focus();
  } else {
    clearTimeout(searchTimer);
    searchId++;
  }
}

function selectCity(city) {
  if (!city) return;
  selectedCity = city;
  saveCity(city);
  setMenuOpen(false);
  cityButton.focus();
  loadWeather();
}

input.addEventListener("input", () => {
  clearButton.hidden = input.value === "";
  clearTimeout(searchTimer);
  searchId++;
  const query = normalize(input.value.trim());

  if (query.length < 2) {
    renderMenu(POPULAR_CITIES);
    return;
  }

  searchTimer = setTimeout(async () => {
    const id = ++searchId;
    try {
      const results = await searchCities(query);
      if (id !== searchId) return;
      if (results.length) renderMenu(results);
      else renderMenu([], "شهری پیدا نشد");
    } catch (err) {
      if (id !== searchId) return;
      console.warn("City search failed:", err);
      renderMenu([], "جستجو انجام نشد؛ اتصال اینترنت را بررسی کنید");
    }
  }, 300);
});

input.addEventListener("keydown", (e) => {
  const items = menu.querySelectorAll(".city-menu__item");

  if (e.key === "ArrowDown" || e.key === "ArrowUp") {
    e.preventDefault();
    if (!items.length) return;
    const step = e.key === "ArrowDown" ? 1 : -1;
    activeIndex = (activeIndex + step + items.length) % items.length;
    items.forEach((li, i) => {
      li.classList.toggle("is-active", i === activeIndex);
      li.setAttribute("aria-selected", String(i === activeIndex));
    });
  } else if (e.key === "Enter") {
    e.preventDefault();
    selectCity(currentItems[activeIndex >= 0 ? activeIndex : 0]);
  } else if (e.key === "Escape") {
    setMenuOpen(false);
    cityButton.focus();
  }
});

cityButton.addEventListener("click", () => setMenuOpen(panel.hidden));

backButton.addEventListener("click", () => {
  setMenuOpen(false);
  cityButton.focus();
});

clearButton.addEventListener("click", () => {
  input.value = "";
  clearButton.hidden = true;
  renderMenu(POPULAR_CITIES);
  input.focus();
});

menu.addEventListener("click", (e) => {
  const item = e.target.closest(".city-menu__item");
  if (item) selectCity(currentItems[Number(item.dataset.index)]);
});

document.addEventListener("click", (e) => {
  if (!pickerEl.contains(e.target)) setMenuOpen(false);
});

/* ---------- تبدیل داده‌ها و رندر ---------- */

function toViewModel(city, data) {
  const { current, daily } = data;
  const isDay = getTheme(getCityHour(current)) === "day";
  const now = describeWeather(current.weather_code, isDay);

  const today = {
    city: cityLabel(city),
    date: new Intl.DateTimeFormat("fa-IR-u-ca-persian", {
      weekday: "long",
      day: "numeric",
      month: "long",
    }).format(new Date(daily.time[0] + "T00:00")),
    temp: faNum(current.temperature_2m),
    description: now.text,
    max: faNum(daily.temperature_2m_max[0]),
    min: faNum(daily.temperature_2m_min[0]),
    icon: now.icon,
  };

  const forecast = daily.time.slice(1).map((dateStr, i) => {
    const idx = i + 1;
    return {
      day: new Intl.DateTimeFormat("fa-IR-u-ca-persian", {
        weekday: "long",
      }).format(new Date(dateStr + "T00:00")),
      // پیش‌بینی روزهای بعد همیشه نسخه‌ی روز آیکون را نشان می‌دهد
      icon: describeWeather(daily.weather_code[idx], true).icon,
      max: faNum(daily.temperature_2m_max[idx]),
      min: faNum(daily.temperature_2m_min[idx]),
    };
  });

  return { today, forecast, isDay };
}

function applyTheme(isDay) {
  weatherEl.classList.toggle("day", isDay);
  weatherEl.classList.toggle("night", !isDay);
}

function renderCurrent(weatherData) {
  document.getElementById("city").textContent = weatherData.city;
  document.getElementById("date").textContent = weatherData.date;

  const iconEl = document.getElementById("currentIcon");
  iconEl.replaceChildren();

  const img = document.createElement("img");
  img.src = weatherData.icon;
  img.alt = weatherData.description;
  iconEl.appendChild(img);

  document.getElementById("currentTemp").textContent = weatherData.temp + "°";
  document.getElementById("currentDesc").textContent = weatherData.description;
  document.getElementById("currentMax").textContent =
    weatherData.max + "° حداکثر";
  document.getElementById("currentMin").textContent =
    weatherData.min + "° حداقل";
}

function renderForecast(items) {
  document.getElementById("forecastTitle").textContent =
    "پیش‌بینی روزهای آینده";

  document.getElementById("forecastList").innerHTML = items
    .map(
      (day) => `
      <li class="forecast__item">
        <span class="forecast__day">${day.day}</span>
        <span class="forecast__icon"><img src="${day.icon}" alt="وضعیت هوا"></span>
        <span class="forecast__temps">
          <span>${day.max}° حداکثر</span>
          <span>${day.min}° حداقل</span>
        </span>
      </li>`
    )
    .join("");
}

/* ---------- دریافت داده ---------- */

function buildUrl(city) {
  const params = new URLSearchParams({
    latitude: city.lat,
    longitude: city.lon,
    current: "temperature_2m,weather_code,is_day",
    daily: "weather_code,temperature_2m_max,temperature_2m_min",
    forecast_days: 7,
    timezone: "auto",
  });
  return `https://api.open-meteo.com/v1/forecast?${params}`;
}

let weatherRequestId = 0;

async function loadWeather() {
  const city = selectedCity;
const id = ++weatherRequestId;

  showFrame("loading");

  try {
    const response = await fetch(buildUrl(city));

    if (!response.ok) {
      throw new Error(`HTTP_${response.status}`);
    }

    const data = await response.json();
     if (id !== weatherRequestId) return;
    const { today, forecast, isDay } = toViewModel(city, data);

    applyTheme(isDay);
    renderCurrent(today);
    renderForecast(forecast);
    showFrame("result");
  } catch (err) {
if (id !== weatherRequestId) return;

    console.warn("Weather request failed:", err);
    if (err instanceof TypeError) {
      errorMessageEl.textContent =
        "اتصال به اینترنت برقرار نیست. شبکه را بررسی کنید و دوباره تلاش کنید.";
    } else if (err.message.startsWith("HTTP_")) {
      errorMessageEl.textContent = `سرویس هوا خطا داد (کد ${err.message.slice(5)}). کمی بعد دوباره تلاش کنید.`;
    } else {
      errorMessageEl.textContent = "مشکلی پیش آمد. دوباره تلاش کنید.";
    }
    showFrame("error");
  }
}

errorEl.querySelector(".state__retry").addEventListener("click", loadWeather);
loadWeather();