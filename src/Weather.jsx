import React, { useState } from 'react';
import axios from 'axios';

export default function Weather() {
  const [city, setCity] = useState('');
  const [weather, setWeather] = useState(null);

  const API_KEY = "3e5d345e7ad38b52275819016fc37c84"; 

  const fetchWeather = async () => {
    if (!city) {
      alert("Enter a city name");
      return;
    }

    try {
      const response = await axios.get(
  `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
);
      

      console.log(response.data);
      setWeather(response.data);

    } catch (error) {
      if (error.response && error.response.status === 401) {
    alert("Invalid API Key ❌");
  } else if (error.response && error.response.status === 404) {
    alert("City not found ❌");
  } else {
    alert("Something went wrong ❌");
  }
    }
  };

  return (
    <div className="weather-container">
      <input
        type="text"
        placeholder="Enter city"
        value={city}
        onChange={(e) => setCity(e.target.value)}
      />

      <button onClick={fetchWeather}>Get Weather</button>

      {weather && (
        <div className="weather-box">
          <h2>{weather.name}</h2>
          <p>🌡 Temp: {weather.main.temp} °C</p>
          <p>🌥 {weather.weather[0].description}</p>
          <p>💧 Humidity: {weather.main.humidity}%</p>
        </div>
      )}
    </div>
  );
}