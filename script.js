const apikey = "d2bdfc27632eceb0e1c5a5b411a3dc0f";
// const city=document.querySelector(".search input.value");
const apiUrl = "https://api.openweathermap.org/data/2.5/weather?units=metric";
const searchBtn = document.querySelector(".search button");
const windContent = document.querySelector(".wind");
const humidityContent = document.querySelector(".humidity");
const weatherIcon = document.querySelector(".weather-icon");
const cityName = document.querySelector(".city");
const tempurature = document.querySelector(".temp");
const cityInput = document.querySelector(".search input");
const card = document.querySelector(".card");
async function checkWeather(city) {
  const response = await fetch(apiUrl + `&q=${city}&appid=${apikey}`);
  var data = await response.json();
  console.log(data);
  return data;
}
function displalyWeather(data) {
  const wind = data.wind.speed;
  const humidity = data.main.humidity;
  const city = data.name;
  const temp = Math.round(data.main.temp);
  // const weather = data.weather[0].main;
  const weathericon = data.weather[0].icon;
  windContent.innerText = wind + "km/h";
  humidityContent.innerText = humidity + "%";
  weatherIcon.src = `https://openweathermap.org/img/wn/${weathericon}@2x.png`;
  cityName.innerText = city;
  tempurature.innerText = temp + "°C";
  if (temp <= 20) {
    card.style.background = "linear-gradient(135deg, #0342D6C9, #5b548a)";
  } else if (temp <= 28) {
    card.style.background = "linear-gradient(135deg, #84836FFF, #5b548a)";
  } else {
    card.style.background = "linear-gradient(135deg, #D60303FF, #5b548a)";
  }
}
searchBtn.addEventListener("click", async () => {
  const city = cityInput.value;
  const data = await checkWeather(city);
  displalyWeather(data);
});
cityInput.addEventListener("keydown", async (e) => {
  const city = cityInput.value;
  if (e.key == "Enter") {
    const data = await checkWeather(city);
    displalyWeather(data);
  }
});

// if((searchBtn.oclick ==true && cityInput.value=="" )|| (keyEvent.key=="Enter" && cityInput.value=="")){
//     alert("enter city name");
// }
// if (Event.key != "Enter") {
//          alert("press enter or search button")
//     }
