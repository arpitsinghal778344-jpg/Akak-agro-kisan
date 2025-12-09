const weatherApiKey = "YOUR_OPENWEATHER_API_KEY"; // Replace with your key

function getWeather() {
  const location = document.getElementById('location').value;
  if (!location) {
    alert("Enter location!");
    return;
  }

  fetch(`https://api.openweathermap.org/data/2.5/weather?q=${location}&appid=${weatherApiKey}&units=metric`)
    .then(res => res.json())
    .then(data => {
      if (data.cod === 200) {
        document.getElementById('weatherResult').innerHTML =
          `Location: ${data.name}<br>Temperature: ${data.main.temp}°C<br>Weather: ${data.weather[0].description}`;
      } else {
        document.getElementById('weatherResult').innerHTML = "Location not found";
      }
    })
    .catch(err => console.error(err));
}
