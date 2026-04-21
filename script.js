async function getWeather() {
    const city = document.getElementById("city").value;
    const apiKey = "f8bcaa18ef3ec468238eaca39e5e54c3";

    if (city === "") {
        alert("Please enter a city name");
        return;
    }

    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    const response = await fetch(url);
    const data = await response.json();

    if (data.cod === "404") {
        document.getElementById("weatherResult").innerHTML = "City Not Found!";
        return;
    }

    document.getElementById("weatherResult").innerHTML = `
        <p><b>City:</b> ${data.name}</p>
        <p><b>Temperature:</b> ${data.main.temp} °C</p>
        <p><b>Humidity:</b> ${data.main.humidity}%</p>
        <p><b>Weather:</b> ${data.weather[0].description}</p>
    `;
}
