console.log("به اپلیکیشن آب وهوا خوش آمدید! ");
console.log("فایل جاوااسکریپت با موفقیت به HTML متصل شد");

function getTodayPersian() {
  return new Intl.DateTimeFormat("fa-IR", {
    weekday: "long",
    day: "numeric",
    month: "long",
  }).format(new Date());
}

const today = {
  city: "تهران، تهران",
  date: getTodayPersian(),
  temp: "۱۴",
  description: "باران ملایم",
  max: "۲۱",
  min: "۱۷",
  icon: "🌦️",
};

const forecast = [
  { day: "چهارشنبه", icon: "☁️",  max: "۱۸", min: "۱۱" },
  { day: "پنجشنبه",  icon: "🌧️", max: "۱۵", min: "۱۰" },
  { day: "جمعه",     icon: "⛈️", max: "۱۳", min: "۷"  },
  { day: "شنبه",     icon: "🌨️", max: "۹",  min: "۵"  },
  { day: "یکشنبه",   icon: "🌤️", max: "۱۴", min: "۱۱" },
  { day: "دوشنبه",   icon: "⛅",  max: "۲۴", min: "۱۷" },
];

function renderCurrent(weatherDate) {
  document.getElementById("city").textContent = weatherDate.city;
  document.getElementById("date").textContent = weatherDate.weatherDate;
  document.getElementById("currentIcon").textContent = weatherDate.icon;
  document.getElementById("currentTemp").textContent = weatherDate.temp + "°";
  document.getElementById("currentDesc").textContent = weatherDate.description;
  document.getElementById("currentMax").textContent = weatherDate.max + "° حداکثر";
  document.getElementById("currentMin").textContent = weatherDate.min + "° حداقل";
}

function renderForecast(forecast) {
  document.getElementById("forecastTitle").textContent = "پیش‌بینی روزهای آینده";

  document.getElementById("forecastList").innerHTML = forecast
    .map(
      (day) => `
      <li class="forecast__item">
        <span class="forecast__day">${day.day}</span>
        <span class="forecast__icon">${day.icon}</span>
        <span class="forecast__temps">
          <span>${day.max}° حداکثر</span>
          <span>${day.min}° حداقل</span>
        </span>
      </li>`
    )
    .join("");
}

renderCurrent(today);
renderForecast(forecast);
