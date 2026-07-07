import { useEffect, useState } from "react";

const cities = {
  Kochi: { lat: 9.9312, lon: 76.2673 },
  Delhi: { lat: 28.6139, lon: 77.2090 },
  Mumbai: { lat: 19.0760, lon: 72.8777 },
  London: { lat: 51.5072, lon: -0.1276 },
};

function App() {
  const [city, setCity] = useState("Kochi");
  const [weather, setWeather] = useState(null);

  const [favorites, setFavorites] = useState(() => {
    return JSON.parse(localStorage.getItem("favorites")) || [];
  });

  const [darkMode, setDarkMode] = useState(() => {
    return localStorage.getItem("darkMode") === "true";
  });

  useEffect(() => {
    localStorage.setItem("darkMode", darkMode);
  }, [darkMode]);

  useEffect(() => {
    localStorage.setItem("favorites", JSON.stringify(favorites));
  }, [favorites]);

  const getWeather = async () => {
    const selected = cities[city];

    const response = await fetch(
      `https://api.open-meteo.com/v1/forecast?latitude=${selected.lat}&longitude=${selected.lon}&current_weather=true`
    );

    const data = await response.json();
    setWeather(data.current_weather);
  };

  const saveFavorite = () => {
    if (!favorites.includes(city)) {
      setFavorites([...favorites, city]);
    }
  };

  const removeFavorite = (name) => {
    setFavorites(favorites.filter((item) => item !== name));
  };

  return (
    <div className={darkMode ? "app dark" : "app"}>
      <h1>🌦️ Weather Explorer</h1>
      <p>Client-side Web APIs Application</p>

      <button onClick={() => setDarkMode(!darkMode)}>
        {darkMode ? "☀ Light Mode" : "🌙 Dark Mode"}
      </button>

      <br />
      <br />

      <select value={city} onChange={(e) => setCity(e.target.value)}>
        {Object.keys(cities).map((item) => (
          <option key={item}>{item}</option>
        ))}
      </select>

      <br />

      <button onClick={getWeather}>Get Weather</button>
      <button onClick={saveFavorite}>Save Favorite</button>

      {weather && (
        <div className="country-card">
          <h2>{city}</h2>
          <p>🌡 Temperature: {weather.temperature}°C</p>
          <p>💨 Wind Speed: {weather.windspeed} km/h</p>
        </div>
      )}

      <div className="favorites">
        <h2>⭐ Favorite Cities</h2>

        {favorites.length === 0 ? (
          <p>No favorites yet.</p>
        ) : (
          favorites.map((item) => (
            <p key={item}>
              {item}
              <button
                style={{ marginLeft: "10px" }}
                onClick={() => removeFavorite(item)}
              >
                ❌
              </button>
            </p>
          ))
        )}
      </div>
    </div>
  );
}

export default App;