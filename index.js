
const apiKey = "3d55993b64bcd5b5e5e27d793a047268";


const apiUrl = "https://api.openweathermap.org/data/2.5/weather?units=metric&q=";

// DOM Elements
const searchBox = document.querySelector(".search-box input");
const searchBtn = document.querySelector(".search-box button");
const weatherIcon = document.querySelector(".weather-icon");

// Check if HTML elements exist
if (!searchBox || !searchBtn || !weatherIcon) {
  console.error("HTML elements missing. Check class names in HTML.");
}

// Fetch Weather Function
async function checkWeather(city) {
  try {
    const response = await fetch(`${apiUrl}${city}&appid=${apiKey}`);

    if (!response.ok) {
      document.querySelector(".error").style.display = "block";
      document.querySelector(".weather").style.display = "none";
      return;
    }

    const data = await response.json();

    // Update Weather Data
    document.querySelector(".city").innerHTML = data.name;
    document.querySelector(".temp").innerHTML = Math.round(data.main.temp) + "°C";
    document.querySelector(".humidity").innerHTML = data.main.humidity + "%";
    document.querySelector(".wind").innerHTML = data.wind.speed + " km/h";

    // Weather Icon Logic
    const weatherMain = data.weather[0].main;

    if (weatherMain === "Clouds") {
      weatherIcon.src = "https://cdn-icons-png.flaticon.com/512/414/414825.png";
    } 
    else if (weatherMain === "Clear") {
      weatherIcon.src = "https://cdn-icons-png.flaticon.com/512/869/869869.png";
    } 
    else if (weatherMain === "Rain") {
      weatherIcon.src = "https://cdn-icons-png.flaticon.com/512/1163/1163657.png";
    } 
    else if (weatherMain === "Drizzle") {
      weatherIcon.src = "https://cdn-icons-png.flaticon.com/512/3075/3075858.png";
    } 
    else if (weatherMain === "Mist") {
      weatherIcon.src = "https://cdn-icons-png.flaticon.com/512/4005/4005901.png";
    } 
    else {
      weatherIcon.src = "https://cdn-icons-png.flaticon.com/512/1779/1779940.png";
    }

    // Show Weather
    document.querySelector(".weather").style.display = "block";
    document.querySelector(".error").style.display = "none";

  } catch (error) {
    console.error("Error fetching weather:", error);
  }
}

// Search Button
searchBtn.addEventListener("click", () => {
  const city = searchBox.value.trim();
  if (city !== "") {
    checkWeather(city);
  }
});

// Enter Key
searchBox.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    const city = searchBox.value.trim();
    if (city !== "") {
      checkWeather(city);
    }
  }
});

// Default City on Page Load
checkWeather("London");