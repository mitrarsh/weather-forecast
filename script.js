async function loadWeather() {
  try {
    const res = await fetch("/data/data.json");
    const data = await res.json();
    const updateTime= new Date();
    return {data,updateTime};
  } catch (err) {
    console.log("error loading weather data", err);
  }
}



function getIcon(condition) {
  switch (condition.toLowerCase()) {
    case "cloudy":
      return "/assets/icons/weather/cloudy.svg";
    case "few clouds":
      return "/assets/icons/weather/few-clouds.svg";
    case "broken clouds":
      return "/assets/icons/weather/broken-cloud.svg";
    case "light rain":
      return "/assets/icons/weather/rainy-2.svg";
    case "clear sky":
      return "/assets/icons/weather/sunny.svg";
    case "thunderstorm":
      return "/assets/icons/weather/rainy.svg";
    case "temperature":
      return "/assets/icons/temp.svg";
    case "humidity":
      return "/assets/icons/humility.svg";
    case "wind speed":
      return "/assets/icons/wind.svg";
    case "wind direction":
      return "/assets/icons/winddir.svg";
    case "rain":
      return "/assets/icons/Cloud rain.svg";
    case "delta t":
      return "/assets/icons/delta-t.svg";
  }
}

function timeAgo(date) {
  const seconds = Math.floor((new Date() - date) / 1000);

  if (seconds < 60) return `${seconds}s ago`;
  const minutes = Math.floor(seconds / 60);
  if (minutes < 60) return `${minutes}m ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  return `${days}d ago`;
}

document.addEventListener("DOMContentLoaded", () => {
  const navLinks = document.querySelectorAll(".nav-bar-option, .btn");
  navLinks.forEach((link) => {
    if (link.href === window.location.href) {
      link.classList.add("active");
    } else {
      link.classList.remove("active");
    }
  });
});

async function getLocation(){
    const {data}= await loadWeather();
    if (!data) return;

    document.getElementById("city").textContent= data.location.city + ' Weather Forecast';
    document.getElementById("location").textContent= data.location.country + "/" + data.location.region + "/" + data.location.zone;
}

getLocation()

async function renderWeather() {
   const { data, updateTime } = await loadWeather();;


  if (!data) return;

  const nowTime = new Date();
  const options = {
    weekday: "long",
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  };

  const tempF = document.getElementById("now-temp-f");
  const tempC = document.getElementById("now-temp");
  const cBtn = document.getElementById("c");
  const fBtn = document.getElementById("f");

  tempC.textContent = data.now["temperature-c"];
  tempF.textContent = data.now["temperature-f"];

  tempF.classList.add("display-none");
  tempC.classList.remove("display-none");

  cBtn.classList.add("active");
  fBtn.classList.remove("active");

  document.getElementById("now-humidity").textContent =
    "Humidity: " + data.now.humidity + "%";
  document.getElementById("now-wind").textContent =
    "Wind: " + data.now.wind + " km/h";
  document.getElementById("now-day").textContent = nowTime.toLocaleString(
    "en-US",
    options
  );
  document.getElementById("now-condition").textContent = data.now.condition;

  document.getElementById("now-div").innerHTML = `
    <img
    src=${getIcon(data.now.condition)}
    class="now-icon"/>
  `;

  fBtn.addEventListener("click", () => {
    fBtn.classList.add("active");
    cBtn.classList.remove("active");
    tempF.classList.remove("display-none");
    tempC.classList.add("display-none");
  });
  cBtn.addEventListener("click", () => {
    cBtn.classList.add("active");
    fBtn.classList.remove("active");
    tempC.classList.remove("display-none");
    tempF.classList.add("display-none");
  });
}
renderWeather();

async function renderHourly() {
   const { data } = await loadWeather();;
  if (!data) return;



  const container = document.getElementById("hourly-container");
  container.innerHTML = "";

  data.hourly.forEach((hour, idx) => {
    const div = document.createElement("div");
    div.classList.add("grid-div", `div${idx + 1}`);

    div.innerHTML = `
      <h4>${hour.time}</h4>
      <img class="condition-icon" src="${getIcon(hour.condition)}" alt="${
      hour.condition
    }" />
      <h4 class="now-temp">${hour.temperature} °C</h4>
      <p>${hour.condition}</p>
    `;

    container.appendChild(div);
  });
}

renderHourly();

async function renderDaily() {
   const { data } = await loadWeather();;
  if (!data) return;

  const container = document.getElementById("forecast-container");
  container.innerHTML = "";

  data.daily.forEach((day) => {
    const div = document.createElement("div");
    div.classList.add("forecast-section-box", "flex");

    div.innerHTML = `
      <div class="forecast-day gap flex-col">
        <h3>${day.day}</h3>
        <h4>${day.date}</h4>
      </div>
      <div class="forecast-section-box-item weather-description">
        ${day.condition}
      </div>
      <div class="forecast-section-box-item">
        <img class="forecast-section-box-icon" src="${getIcon(
          day.condition
        )}" alt="${day.condition}">
      </div>
      <div class="forecast-section-box-item">
        ${day.min}°C / ${day.max}°C
      </div>
    `;

    container.appendChild(div);
  });
}
renderDaily();

async function renderWeatherStation() {
   const { data, updateTime } = await loadWeather();;
  if (!data) return;

  const container = document.getElementById("weather-station-container");
  container.innerHTML = "";

  data.weather.forEach((key) => {
    const div = document.createElement("div");
    div.classList.add("weather-section-box");

    div.innerHTML = `
     <div class="weather-station-icon">
            <img class="icon" src="${getIcon(key.key)}" />
          </div>
          <div class="weather-section-box-content">
            <h4>${key.key.toUpperCase()}</h4>
            <p>${key.key}: ${key.value}</p>
          </div>
    `;

    container.appendChild(div);

    
  });
}
renderWeatherStation();

