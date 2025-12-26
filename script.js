document.addEventListener('DOMContentLoaded', () => {
    // --- 1. CONFIGURATION ---
    const API_KEY = "c65f86b1c5975db4036f5d5e040e819a"; // ⚠️ REPLACE THIS
    const DEFAULT_CITY = "New York";

    // --- 2. DOM ELEMENTS ---
    const cityInput = document.getElementById('city-input');
    const searchBtn = document.getElementById('search-btn');
    const themeToggle = document.getElementById('theme-toggle');
    const appContainer = document.querySelector('.weather-app');
    const cityNameEl = document.getElementById('city-name');
    const dateEl = document.getElementById('date');
    const temperatureEl = document.getElementById('temperature');
    const weatherIconEl = document.getElementById('weather-icon');
    const humidityEl = document.getElementById('humidity');
    const windSpeedEl = document.getElementById('wind-speed');
    const feelsLikeEl = document.getElementById('feels-like');
    const forecastContainer = document.getElementById('forecast-container');
    const errorEl = document.getElementById('error-message');

    // --- 3. THEME LOGIC (Day/Night Mode) ---
    themeToggle.addEventListener('click', () => {
        document.body.classList.toggle('dark-theme');
        // You can save the preference in localStorage here if you want it to persist
    });

    // Initial check for system preference (optional)
    if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
        document.body.classList.add('dark-theme');
    }

    // --- 4. DATA FETCHING ---

    // Utility function to show errors
    const showError = (message) => {
        errorEl.textContent = message;
        errorEl.classList.add('show');
        // Hide error after 5 seconds
        setTimeout(() => {
            errorEl.classList.remove('show');
        }, 5000);
    };

    // --- A. Fetch Current Weather ---
    const fetchCurrentWeather = async (city) => {
        const currentWeatherUrl = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`;
        
        try {
            const response = await fetch(currentWeatherUrl);
            if (!response.ok) {
                throw new Error('City not found or API issue.');
            }
            const data = await response.json();
            updateCurrentWeather(data);
        } catch (error) {
            console.error('Error fetching current weather:', error);
            showError('Could not fetch weather data. Please check the city name.');
        }
    };

    // --- B. Fetch 5-Day Forecast ---
    const fetchForecast = async (city) => {
        const forecastUrl = `https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${API_KEY}&units=metric`;

        try {
            const response = await fetch(forecastUrl);
            if (!response.ok) {
                throw new Error('City not found or API issue.');
            }
            const data = await response.json();
            updateForecast(data);
        } catch (error) {
            console.error('Error fetching forecast:', error);
            // Error message handled by the current weather fetch for simplicity
        }
    };

    // --- 5. UI UPDATING ---

    // --- A. Update Current Weather UI ---
    const updateCurrentWeather = (data) => {
        const temperature = Math.round(data.main.temp);
        const feelsLike = Math.round(data.main.feels_like);
        const humidity = data.main.humidity;
        const windSpeed = (data.wind.speed * 3.6).toFixed(1); // Convert m/s to km/h
        const iconCode = data.weather[0].icon;

        cityNameEl.textContent = data.name;
        dateEl.textContent = new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
        temperatureEl.innerHTML = `${temperature}&deg;C`;
        weatherIconEl.src = `http://openweathermap.org/img/wn/${iconCode}@2x.png`;
        weatherIconEl.alt = data.weather[0].description;
        humidityEl.textContent = `${humidity}%`;
        windSpeedEl.textContent = `${windSpeed} km/h`;
        feelsLikeEl.textContent = `${feelsLike}°C`;
        
        // Ensure the app shows up and removes previous error state
        appContainer.style.display = 'block'; 
        errorEl.classList.remove('show');
    };

    // --- B. Update 5-Day Forecast UI ---
    const updateForecast = (data) => {
        forecastContainer.innerHTML = ''; // Clear previous forecast

        // OpenWeather forecast provides data every 3 hours. We need to filter it for one entry per day.
        const dailyForecasts = data.list.filter((reading) => {
            // Get the time of day, e.g., '12:00:00' (noon is a good time to check daily weather)
            return reading.dt_txt.includes("12:00:00");
        }).slice(0, 5); // Take the next 5 days

        dailyForecasts.forEach(forecast => {
            const date = new Date(forecast.dt * 1000);
            const dayName = date.toLocaleDateString('en-US', { weekday: 'short' });
            const temp = Math.round(forecast.main.temp);
            const iconCode = forecast.weather[0].icon;
            
            const forecastItem = document.createElement('div');
            forecastItem.classList.add('forecast-item');
            
            // Create the HTML structure for one forecast item
            forecastItem.innerHTML = `
                <p class="day">${dayName}</p>
                <img src="http://openweathermap.org/img/wn/${iconCode}.png" alt="Weather Icon">
                <p class="temp">${temp}&deg;C</p>
            `;
            
            forecastContainer.appendChild(forecastItem);
        });
    };

    // --- 6. EVENT LISTENERS ---

    const handleSearch = () => {
        const city = cityInput.value.trim();
        if (city) {
            fetchCurrentWeather(city);
            fetchForecast(city);
            cityInput.value = ''; // Clear input after search
        }
    };

    searchBtn.addEventListener('click', handleSearch);

    cityInput.addEventListener('keypress', (event) => {
        if (event.key === 'Enter') {
            handleSearch();
        }
    });

    // --- 7. INITIAL LOAD ---
    fetchCurrentWeather(DEFAULT_CITY);
    fetchForecast(DEFAULT_CITY);
});