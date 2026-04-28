const apiKey = "YOUR_OPENWEATHER_API_KEY"; // Get one for free at openweathermap.org
const searchBtn = document.getElementById('searchBtn');

searchBtn.addEventListener('click', () => {
    const city = document.getElementById('cityInput').value;
    if (city) {
        fetch(`https://openweathermap.org{city}&units=metric&appid=${apiKey}`)
            .then(res => res.json())
            .then(data => {
                document.getElementById('cityName').innerText = data.name;
                document.getElementById('temp').innerText = `${Math.round(data.main.temp)}°C`;
                document.getElementById('desc').innerText = data.weather[0].description;
            })
            .catch(() => alert("City not found!"));
    }
});
