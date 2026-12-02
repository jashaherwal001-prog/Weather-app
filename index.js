const apiKey = "0cdc22473a871a2e9f5a32ad6be9be0c";
const apiUrl =
  "Attach your URL";
const searchBox = document.querySelector(".search input");
const searchBtn = document.querySelector(".search button");

const weatherIcon = document.querySelector(".weather-icon");

async function checkWheather(city) {
  // const response=await fetch("");
  const response = await fetch(apiUrl + city + `&appid=${apiKey}`);
  if (response.status == 404) {
    document.querySelector(".error").style.display = "block";
    document.querySelector(".weather").style.display = "none";
  } else {
    var data = await response.json();

    console.log(data);
    document.querySelector(".city").innerText = data.name;
    document.querySelector(".temp ").innerText =
      Math.round(data.main.temp) + "°C";
    document.querySelector(".humidity").innerText = data.main.humidity + "%";
    document.querySelector(".wind").innerText = data.wind.speed + "km/h";

    if (data.weather[0].main == "Clouds") {
      weatherIcon.src = "images/clouds.png";
    } else if (data.weather[0].main == "Clear") {
      weatherIcon.src = "images/clear.png";
    } else if (data.weather[0].main == "Rain") {
      weatherIcon.src = "images/rain.png";
    } else if (data.weather[0].main == "Drizzle") {
      weatherIcon.src = "images/drizzle.png";
    } else if (data.weather[0].main == "Mist") {
      weatherIcon.src = "images/mist.png";
    }
  }
}
searchBox.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    document.querySelector(".weather").style.display = "block";
    checkWheather(searchBox.value);
  }
});
searchBtn.addEventListener("click", () => {
  document.querySelector(".weather").style.display = "block";
  checkWheather(searchBox.value);
});

//https:api.openweathermap.org/data/2.5/weather?unit=metric&q=ahmedabad&appid=0cdc22473a871a2e9f5a32ad6be9be0
