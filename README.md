

# 🌦️ Weather App API Project

A sleek, responsive, and animated web application that fetches **real-time weather data** and a **5-day forecast** for any city using the **OpenWeather API**.

This project demonstrates modern front-end development practices including API consumption, async JavaScript, DOM manipulation, responsive design, animations, and error handling.

---

## 📌 API INFORMATION

### 1. Base URL

```
https://api.openweathermap.org/data/2.5
```

---

### 2. Endpoints Used

| Endpoint          | Purpose                           |
| ----------------- | --------------------------------- |
| `/weather`        | Fetches current weather data      |
| `/forecast`       | Fetches 5-day weather forecast    |
| `/geo/1.0/direct` | Converts city name to coordinates |

---

### 3. Required Parameters

| Parameter     | Description            |
| ------------- | ---------------------- |
| `q`           | City name              |
| `lat` / `lon` | Latitude and longitude |
| `appid`       | OpenWeather API key    |
| `units`       | Metric (Celsius)       |

---

### 4. Authentication

✔ **API Key Authentication**

The OpenWeather API requires an API key passed as a query parameter.

---

### 5. Sample JSON Response (Used Fields Only)

```json
{
  "name": "New York",
  "main": {
    "temp": 18.5,
    "humidity": 72
  },
  "wind": {
    "speed": 4.6
  },
  "weather": [
    {
      "description": "clear sky",
      "icon": "01d"
    }
  ]
}
```

---

## 🧠 APPLICATION FEATURES

### Core Functionality

* 🌡️ **Real-Time Weather** (temperature, humidity, wind speed)
* 📅 **5-Day Forecast** (daily temperature & icons)
* 🔍 **City Search** (global support)
* ⚠️ **Error Handling** for invalid or failed requests

---

### Modern UI & UX

* 🌗 **Day/Night Theme Toggle** using CSS variables
* ✨ **Smooth Animations**

  * Fade-in effects on load
  * Hover animations on forecast cards
* 🪟 **Glassmorphism Design**

  * `backdrop-filter: blur(10px)`
* 📱 **Responsive Layout**

  * Optimized for desktop & mobile

---

## 🚀 GETTING STARTED

### Prerequisites

* Modern web browser
* Code editor (VS Code recommended)
* OpenWeather API key

---

### Installation

1. Save the project files into one folder:

   ```
   index.html
   style.css
   script.js
   ```

2. Configure API Key in `script.js`:

   ```javascript
   const API_KEY = "YOUR_API_KEY_HERE";
   ```

3. Open `index.html` in your browser.

---

## 🧪 FETCHING DATA (JavaScript)

✔ Uses **Fetch API** with **async/await**

```javascript
async function fetchWeather(city) {
  try {
    showLoading();
    const response = await fetch(`${BASE_URL}/weather?q=${city}&appid=${API_KEY}&units=metric`);
    if (!response.ok) throw new Error("City not found");
    const data = await response.json();
    updateWeatherUI(data);
  } catch (error) {
    showError(error.message);
  } finally {
    hideLoading();
  }
}
```

---

## 🖥️ DISPLAYING DATA (DOM)

✔ Weather data is displayed using:

* Cards (current weather)
* Icons (weather conditions)
* Lists (5-day forecast)

---

## ❌ ERROR HANDLING

The application handles:

* ✔ No results found
* ✔ Invalid input
* ✔ Failed API calls
* ✔ Displays error messages visually

---

## 🔍 INPUT VALIDATION

Implemented checks:

* ✔ Empty search field
* ✔ Invalid characters
* ✔ Trimmed whitespace
* ✔ Disabled search button during loading

---

## ⏳ LOADING STATE

✔ Displays **“Loading…” text** while fetching API data

---

## 📱 RESPONSIVE DESIGN

✔ Fully responsive
✔ Works on desktop & mobile browsers

---

## 🧾 COMMENTS IN CODE

The JavaScript includes:

* Function explanations
* API call documentation
* DOM manipulation comments

---

## 📁 FILE REQUIREMENTS

✔ Exactly **3 files**

```
index.html
style.css
script.js
```

✔ No inline CSS or JavaScript

---

## 🧩 CODE ORGANIZATION

✔ Modular functions
✔ Separated concerns:

* API logic
* DOM updates
* Utility helpers
  ✔ No duplicated code

---

## 🎨 UI REQUIREMENTS

✔ Search bar
✔ Buttons
✔ Results container
✔ Error container
✔ Footer with API credits

---

## 🔐 API KEY SECURITY

* API key stored as a placeholder:

  ```javascript
  const API_KEY = "YOUR_API_KEY_HERE";
  ```
* Not committed to GitHub
* Replace locally before running

---

## 📜 FOOTER CREDITS

Data provided by **OpenWeather API**
[https://openweathermap.org/](https://openweathermap.org/)


