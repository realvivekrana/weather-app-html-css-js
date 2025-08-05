const apiKey = "728a88f354c485ba82604d808794a72a";

function getWeather() {
  const city = document.getElementById("cityInput").value.trim();
  const resultBox = document.getElementById("weatherResult");

  if (city === "") {
    resultBox.innerHTML = "❌ Please enter a city name!";
    return;
  }

  const apiUrl = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&appid=${apiKey}&units=metric`;

  fetch(apiUrl)
    .then(response => {
      if (!response.ok) {
        throw new Error("❌ City not found. Please check the spelling!");
      }
      return response.json();
    })
    .then(data => {
      const temp = data.main.temp;
      const weather = data.weather[0].description;
      const humidity = data.main.humidity;
      const windSpeed = data.wind.speed;

      resultBox.innerHTML = `
        <h3>${data.name}, ${data.sys.country}</h3>
        <p>🌡️ Temperature: ${temp}°C</p>
        <p>🌥️ Weather: ${weather}</p>
        <p>💧 Humidity: ${humidity}%</p>
        <p>🌬️ Wind Speed: ${windSpeed} m/s</p>
      `;
    })
    .catch(error => {
      resultBox.innerHTML = error.message;
    });
}
