import { useState } from "react";
import { TextField } from "@mui/material";
import Button from "@mui/material/Button";
import { red } from "@mui/material/colors";
import { Visibility } from "@mui/icons-material";
const API_URL = import.meta.env.VITE_API_URL;
const API_KEY = import.meta.env.VITE_API_KEY;

// https://api.openweathermap.org/data/2.5/weather?lat={lat}&lon={lon}&appid={API key}

// ?q={city name}&appid={API key}

export default function SearchBox({ updateInfo }) {
  const [city, setCity] = useState("");
  const [error, setError] = useState("");
  const [cityError, setCityError] = useState(false);
  const [focused, setFocused] = useState(false);

  
  console.log("env",API_KEY)

  let getWeatherInfo = async (city) => {
    try {
      setCityError(false);
      let response = await fetch(
        `${API_URL}?q=${city}&appid=${API_KEY}&units=metric`
      );
      let jsonResponse = await response.json();
      console.log(jsonResponse);
      let result = {
        city: jsonResponse.name,
        temp: jsonResponse.main.temp,
        tempMin: jsonResponse.main.temp_min,
        tempMax: jsonResponse.main.temp_max,
        humidity: jsonResponse.main.humidity,
        feelslike: jsonResponse.main.feels_like,
        weather: jsonResponse.weather[0].description,
        country: jsonResponse.sys.country,
        timezone: jsonResponse.timezone,
        sunRise: jsonResponse.sys.sunrise,
        sunSet: jsonResponse.sys.sunset,
        Visibility: jsonResponse.visibility,
        windSpeed: jsonResponse.wind.speed,
        windGust:  jsonResponse.wind.speed,
        date:jsonResponse.dt,
      };
      console.log(result);

      return result;
    } catch (err) {
      throw err;
    }
  };

  const handleChange = (event) => {
    setCity(event.target.value);
    if (event.target.value.trim() !== "") {
      setError(""); // Clear error when input is valid
    }
  };

  const handleSubmit = async (event) => {
    try {
      event.preventDefault();

      if (city.trim() === "") {
        setError("City name is required!");
      } else {
        setError("");
        console.log("Search submitted for:", city);
        let newInfo = await getWeatherInfo(city); // Add weather API call here if needed
        updateInfo(newInfo);
      }
    } catch (err) {
      setCityError(true);
    }
  };

  return (
    <div>
      <span
        style={{
          display: "block",
          marginBottom: "8px",
          fontWeight: "600",
          fontSize: "1.1rem",
        }}
      >
        Search for the weather
      </span>
      <form style={{ marginTop: "3px" }} onSubmit={handleSubmit} noValidate>
        <TextField
          id="city"
          label="City Name"
          variant="outlined"
          value={city}
          onChange={handleChange}
          error={Boolean(error)}
          helperText={error}
          InputLabelProps={{
            shrink: false,
          }}
          InputProps={{
            notched: focused && city === "",
          }}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          sx={{
            "& .MuiInputLabel-root.Mui-focused": {
              transform: "translate(14px, -9px) scale(0.75)",
              backgroundColor: "#fff",
              padding: "0 4px",
            },
            "& .MuiInputLabel-root.MuiFormLabel-filled": {
              display: "none",
            },
          }}
          fullWidth
        />

        <br />
        <Button
          style={{ marginTop: "5px" }}
          variant="contained"
          type="submit"
          fullWidth
        >
          Search
        </Button>
        {cityError && <p style={{ color: "red" }}>No such place exists! </p>}
      </form>
    </div>
  );
}
