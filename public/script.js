document.getElementById("searchBtn").onclick = async function () {
  const city = document.getElementById("cityInput").value;
  if (!city) {
    document.getElementById("result").innerText = "Please enter a city name.";
    return;
  }
  try {
    const res = await fetch(`/weather?city=${encodeURIComponent(city)}`);
    const data = await res.json();
    if (data.error) {
      document.getElementById("result").innerText = data.error;
    } else {
      document.getElementById(
        "result"
      ).innerText = `Temperature: ${data.temp}\nHumidity: ${data.humidity}`;
    }
  } catch (e) {
    document.getElementById("result").innerText = "Error fetching weather.";
  }
};
