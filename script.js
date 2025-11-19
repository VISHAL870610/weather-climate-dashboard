const cityInput = document.getElementById("cityInput");
const weatherCard = document.getElementById("weather-card");
const CityName = document.getElementById("city");
const temperature = document.getElementById("temperature");
const humidity = document.getElementById("humidity");
const windSpeed = document.getElementById("wind-speed");
const pressure = document.getElementById("pressure");
const description = document.getElementById("despDisplay");
const emoji = document.getElementById("emoji");
const errorDisplay = document.getElementById("error-message");
const climateMessage = document.getElementById("climate-message");
const h3=document.getElementById("h3");
const weatherImpact=document.getElementById("weather-impact");

// Hide forecast section initially
h3.style.display = "none";
document.querySelector(".day-container").style.display = "none";

async function fetchWeather(city) {
  errorDisplay.textContent = "";
  climateMessage.textContent = "";
  CityName.textContent = "Fetching data...";
  weatherCard.style.display = "block";
  const apiKey = "445e1567299548255f282ab31c164ca1";
  try {
    const response = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`);
    if (!response.ok) {
      throw new Error("city not found");
    }
    const data = await response.json();
    displayWeather(data);

    try {
  const forecastResponse = await fetch(`https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${apiKey}&units=metric`);
  if (forecastResponse.ok) {
    const forecastData = await forecastResponse.json();
    displayFiveDayForecast(forecastData);
  }
} catch (forecastError) {
  console.log("Forecast data not available");
  }
  
  } catch (error) {
    CityName.textContent = "";
    temperature.textContent = "";
    humidity.textContent = "";
    windSpeed.textContent = "";
    pressure.textContent = "";
    description.textContent = "";
    emoji.textContent = "";
    errorDisplay.textContent = "City is not found";
    errorDisplay.style.fontSize="28px"
    climateMessage.textContent = "";
    document.querySelector(".day-container").style.display = "flex";
    weatherImpact.textContent="";

    for(let i=1;i<=5;i++){
      const dayDiv=document.getElementById(`day${i}`);
      if(dayDiv){
        dayDiv.innerHTML="";
      }
    }
    h3.style.display="none";
    resetBackground();
  }
}

function resetBackground() {
  document.body.style.backgroundImage = "none";
  document.body.style.background = "linear-gradient(to bottom, #a8dadc, #457b9d)";
  document.body.style.backgroundSize = "cover";
  document.body.style.backgroundRepeat = "no-repeat";
  document.body.style.backgroundAttachment = "fixed";
}

function displayWeather(data) {
  weatherCard.style.display = "block";
  errorDisplay.textContent = "";
  CityName.textContent = `${data.name}, ${data.sys.country}`;
  temperature.textContent =`Temperature: ${data.main.temp.toFixed(2)}°C`;
  humidity.textContent =`Humidity: ${data.main.humidity}%`;
  windSpeed.textContent =`Wind Speed: ${data.wind.speed} m/s`;
  pressure.textContent =`Pressure: ${data.main.pressure} hPa`;
  description.textContent =`Description: ${data.weather[0].description}`;
  let bgImage = "";
  const weatherMain = data.weather[0].main.toLowerCase();
  emoji.style.fontSize = "4em";
  weatherImpact.textContent="";

  switch (weatherMain) {
    case "clouds":
      bgImage = "cloudy.jpg";
      emoji.textContent = "☁";
      break;
    case "rain":
    case "drizzle":
      bgImage = "rainy.jpg";
      emoji.textContent = "🌧";
      break;
    case "clear":
      bgImage = "clear_sky.jpg";
      emoji.textContent = "☀";
      break;
    case "snow":
      bgImage = "snow.jpg";
      emoji.textContent = "❄";
      break;
    case "thunderstorm":
      bgImage = "thunderstorm.jpg";
      emoji.textContent = "⛈";
      break;
    case "mist":
    case "fog":
    case "haze":
      bgImage = "Mist.jpg";
      emoji.textContent = "🌫";
      break;
    default:
      bgImage = "default.jpg";
      emoji.textContent = "🌈";
  }

  document.body.style.backgroundImage = `url('${bgImage}')`;
  document.body.style.backgroundSize = "cover";
  document.body.style.backgroundRepeat = "no-repeat";
  document.body.style.backgroundAttachment = "fixed";

  const temp = data.main.temp;
  if (temp > 35) climateMessage.textContent = "⚠ Extreme heat — possible heatwave";
  else if (temp < 5) climateMessage.textContent = "❄ Low temperature — possible frost";
  else climateMessage.textContent = "✅ Normal weather conditions";
  
  const icon = data.weather[0].main.toLowerCase();
  if (temp > 35) {
    weatherImpact.textContent= "Recommendation: Heat conditions — drink more water.";
  }
  else if ((icon === "mist" || icon === "fog" || icon === "haze") &&
    temp >= 5 && temp <= 30) {
    weatherImpact.textContent = "Recommendation: Low visibility — avoid early morning rides.";
    }
  else if (icon === "rain" || icon === "drizzle" && temp >= 10 && temp <= 35) {
    weatherImpact.textContent = "Recommendation: Bring an umbrella — rain expected.";
  }

}




function displayFiveDayForecast(data) {
  if (!data.list) return;

  // Show the heading and forecast container only after data loads
  h3.style.display = "block";
  const dayContainer = document.querySelector(".day-container");
  dayContainer.style.display = "flex";

  // Clear previous data
  for (let i = 1; i <= 5; i++) {
    const dayDiv = document.getElementById(`day${i}`);
    dayDiv.innerHTML = "";
    dayDiv.style.display = "block";
  }

  for (let i = 0; i < 5; i++) {
    const forecast = data.list[i * 8];
    if (!forecast) continue;

    const dayDiv = document.getElementById(`day${i + 1}`);
    const date = new Date(forecast.dt_txt);
    const dayName = date.toLocaleDateString("en-US", { weekday: "long" });
    const temp = Math.round(forecast.main.temp);
    const desc = forecast.weather[0].description;
    const icon = forecast.weather[0].main.toLowerCase();

    let emoji, textColor;
    switch (icon) {
      case "clouds":
        emoji = "☁"; textColor = "#121212"; break;
      case "rain":
      case "drizzle":
        emoji = "🌧"; textColor = "#FFFFFF"; break;
      case "clear":
        emoji = "☀"; textColor = "#121212"; break;
      case "snow":
        emoji = "❄"; textColor = "#121212"; break;
      case "thunderstorm":
        emoji = "⛈"; textColor = "#FFFFFF"; break;
      case "mist":
      case "fog":
      case "haze":
        emoji = "🌫"; textColor = "#FFFFFF"; break;
      default:
        emoji = "🌈"; textColor = "#121212";
    }

    dayDiv.style.color = textColor;
    dayDiv.innerHTML = `
      <h3>${dayName}</h3>
      <p style="font-size:2em;">${emoji}</p>
      <p>${temp}°C</p>
      <p>${desc}</p>
    `;
  }
}


cityInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    const city = cityInput.value.trim();
    if (city) {
      errorDisplay.textContent = "";
      CityName.style.color="";
      fetchWeather(city);
    } else {
      CityName.textContent = "Please Enter a City Name";
      CityName.style.color="#FF9800";
      errorDisplay.textContent = "";
      temperature.textContent ="";
      humidity.textContent ="";
      windSpeed.textContent ="";
      pressure.textContent ="";
      description.textContent ="";
      resetBackground();
      h3.style.display="none";
      emoji.textContent = "";
      climateMessage.textContent="";
      document.querySelector(".day-container").style.display = "none";
      weatherImpact.textContent="";

    }
  }
});




