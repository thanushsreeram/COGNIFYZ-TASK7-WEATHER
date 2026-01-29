async function getWeather() {
  const lat = 17.3850;
  const lon = 78.4867;


  const response = await fetch(`/weather?lat=${lat}&lon=${lon}`);
  const data = await response.json();
  

  if (data.error) {
    document.getElementById("output").innerText = data.error;
  } else {
    document.getElementById("output").innerHTML = `
      <p>🌡 Temperature: ${data.temperature} °C</p>
      <p>💨 Wind Speed: ${data.wind} km/h</p>
    `;
  }
}
