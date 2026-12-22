// =====================================================
// home.js – Only for index.html
// 1. Time-of-day message (like the "if, else if, else" slide, Lecture 6)
// 2. Featured products
// 3. Weather API: today's drinks are chosen by İzmir's weather (Lecture 10)
// =====================================================


// ---------- 1. TIME-OF-DAY MESSAGE ----------
const timeMsg = document.querySelector("#timeMsg");
const hour = new Date().getHours();

if (hour < 12) {
  timeMsg.textContent = "Good morning!";
} else if (hour < 18) {
  timeMsg.textContent = "Good afternoon!";
} else {
  timeMsg.textContent = "Good evening!";
}


// ---------- 2. FEATURED PRODUCTS ----------
const featuredList = document.querySelector("#featuredList");

for (const product of products) {
  if (product.featured) {
    featuredList.append(createProductCard(product));
  }
}


// ---------- 3. WEATHER API (Open-Meteo, free, no key needed) ----------
// İzmir: latitude 38.42, longitude 27.14
const weatherUrl = "https://api.open-meteo.com/v1/forecast"
  + "?latitude=38.42&longitude=27.14"
  + "&current=temperature_2m";

const weatherText = document.querySelector("#weatherText");
const weatherPicks = document.querySelector("#weatherPicks");

async function getWeather() {
  weatherText.textContent = "Loading weather…";

  try {
    const response = await fetch(weatherUrl);
    if (!response.ok) {
      throw new Error("Status " + response.status);
    }
    const data = await response.json();
    const temp = data.current.temperature_2m;

    // Cold weather -> hot drinks, warm weather -> iced drinks
    let wanted = "";
    if (temp < 15) {
      wanted = "hot";
      weatherText.textContent = `İzmir now: ${temp} °C. Hot drinks for you:`;
    } else {
      wanted = "cold";
      weatherText.textContent = `İzmir now: ${temp} °C. Iced drinks for you:`;
    }

    showWeatherPicks(wanted);
  } catch (error) {
    weatherText.textContent = "Weather is not available right now.";
  }
}

// Show the first 4 products that fit the weather (one full row).
function showWeatherPicks(wanted) {
  let count = 0;
  for (const product of products) {
    if (product.temp === wanted && count < 4) {
      weatherPicks.append(createProductCard(product));
      count++;
    }
  }
}

getWeather();
