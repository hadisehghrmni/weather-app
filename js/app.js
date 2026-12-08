console.log("به اپلیکیشن آب وهوا خوش آمدید! ");
console.log("فایل جاوااسکریپت با موفقیت به HTML متصل شد");

function getTodayPersian() {
  return new Intl.DateTimeFormat("fa-IR", {
    weekday: "long",
    day: "numeric",
    month: "long",
  }).format(new Date());
}

const cities = [
  {
    name: "تهران، تهران",
    today: { temp: "۱۴", description: "باران ملایم", max: "۲۱", min: "۱۷", icon: "🌦️" },
    forecast: [
      { day: "چهارشنبه", icon: "☁️", max: "۱۸", min: "۱۱" },
      { day: "پنجشنبه", icon: "🌧️", max: "۱۵", min: "۱۰" },
      { day: "جمعه", icon: "⛈️", max: "۱۳", min: "۷" },
      { day: "شنبه", icon: "🌨️", max: "۹", min: "۵" },
      { day: "یکشنبه", icon: "🌤️", max: "۱۴", min: "۱۱" },
      { day: "دوشنبه", icon: "⛅", max: "۲۴", min: "۱۷" },
    ],
  },
  {
    name: "شیراز، فارس",
    today: { temp: "۲۴", description: "آفتابی", max: "۲۸", min: "۱۴", icon: "☀️" },
    forecast: [
      { day: "چهارشنبه", icon: "🌤️", max: "۲۷", min: "۱۳" },
      { day: "پنجشنبه", icon: "☀️", max: "۲۹", min: "۱۴" },
      { day: "جمعه", icon: "⛅", max: "۲۶", min: "۱۲" },
      { day: "شنبه", icon: "☁️", max: "۲۳", min: "۱۱" },
      { day: "یکشنبه", icon: "🌧️", max: "۲۰", min: "۹" },
      { day: "دوشنبه", icon: "🌤️", max: "۲۵", min: "۱۲" },
    ],
  },
];

const cityButton = document.getElementById("cityButton");
const cityList = document.getElementById("cityList");
const weatherEl = document.getElementById("weather");

function renderCurrent(city) {
  document.getElementById("city").textContent = city.name;
  document.getElementById("date").textContent = getTodayPersian();
  document.getElementById("currentIcon").textContent = city.today.icon;
  document.getElementById("currentTemp").textContent = city.today.temp + "°";
  document.getElementById("currentDesc").textContent = city.today.description;
  document.getElementById("currentMax").textContent = city.today.max + "° حداکثر";
  document.getElementById("currentMin").textContent = city.today.min + "° حداقل";
}

function createForecastRow(day) {
  const li = document.createElement("li");
  li.className = "forecast__item";

  const dayEl = document.createElement("span");
  dayEl.className = "forecast__day";
  dayEl.textContent = day.day;

  const iconEl = document.createElement("span");
  iconEl.className = "forecast__icon";
  iconEl.textContent = day.icon;

  const tempsEl = document.createElement("span");
  tempsEl.className = "forecast__temps";

  const maxEl = document.createElement("span");
  maxEl.textContent = day.max + "° حداکثر";

  const minEl = document.createElement("span");
  minEl.textContent = day.min + "° حداقل";

  tempsEl.append(maxEl, minEl);
  li.append(dayEl, iconEl, tempsEl);
  return li;
}

function renderForecast(forecast) {
  const list = document.getElementById("forecastList");
  list.innerHTML = "";

  for (const day of forecast) {
    list.appendChild(createForecastRow(day));
  }
}

function showCity(city) {
  renderCurrent(city);
  renderForecast(city.forecast);
}

function openList() {
  cityList.hidden = false;
  cityButton.setAttribute("aria-expanded", "true");
  weatherEl.classList.add("weather--open");

}

function closeList() {
  cityList.hidden = true;
  cityButton.setAttribute("aria-expanded", "false");
   weatherEl.classList.remove("weather--open");

}

function buildCityList() {
  for (const city of cities) {
    const li = document.createElement("li");
    li.className = "city-list__item";

    const icon = document.createElement("img");
    icon.src = "images/Vector.svg";
    icon.alt = "";

    const label = document.createElement("span");
    label.textContent = city.name;

    li.append(icon, label);

    li.addEventListener("click", function () {
      showCity(city);
      closeList();
    });

    cityList.appendChild(li);
  }
}

cityButton.addEventListener("click", function () {
  if (cityList.hidden) {
    openList();
  } else {
    closeList();
  }
});

buildCityList();
showCity(cities[0]);
