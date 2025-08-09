import * as React from "react";
import { checkWeather, selectIcon } from "./helper.jsx";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import CardMedia from "@mui/material/CardMedia";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import CardActionArea from "@mui/material/CardActionArea";
import CardActions from "@mui/material/CardActions";
import Box from "@mui/material/Box";
import ArrowForwardIosIcon from "@mui/icons-material/ArrowForwardIos";
import ArrowBackIosNewIcon from "@mui/icons-material/ArrowBackIosNew";
import { useState, useEffect } from "react";
import "./index.css";




export default function InfoBox({ weatherInfo }) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setOpen(false); // Collapse the box when city changes
  }, [weatherInfo.city]);

  return (
    <div className="weatherReport">
      <Card
        sx={{
          display: "flex",
          alignItems: "stretch",
          width: open ? 600 : 345,
          transition: "width 0.4s ease-in-out",
          overflow: "hidden",
          position: "relative",
        }}
      >
        {/* Left Section - Weather Info */}
        <Box sx={{ flex: "0 0 345px" }}>
          <CardActionArea>
            <CardMedia component="img" height="140" image={checkWeather(weatherInfo)} alt="Image" />
            <CardContent>
              <Typography gutterBottom variant="h5" component="div">
                {weatherInfo.city}{" "}{selectIcon(weatherInfo)}
              </Typography>
              <Typography variant="body2" component="span">
                <span>Temperature - {weatherInfo.temp}&deg;C</span>
                <br />
                <span>Humidity - {weatherInfo.humidity}</span>
                <br />
                <span>Min Temperature - {weatherInfo.tempMin}&deg;C</span>
                <br />
                <span>Max Temperature - {weatherInfo.tempMax}&deg;C</span>
                <br />
                <span>
                  The Weather can be described as{" "}
                  <span style={{ fontStyle: "italic", fontFamily: "serif" }}>
                    <b>{weatherInfo.weather}</b>
                  </span>{" "}
                  and feels like {weatherInfo.feelslike}&deg;C
                </span>
              </Typography>
            </CardContent>
          </CardActionArea>
          {!open && (
            <CardActions sx={{ justifyContent: "flex-end" }}>
              <Button
                size="small"
                color="primary"
                onClick={() => setOpen(true)}
                endIcon={<ArrowForwardIosIcon />}
              >
                More
              </Button>
            </CardActions>
          )}
        </Box>

        {/* Right Panel - Actions */}
        <Box
          sx={{
            flex: "1 0 auto",
            backgroundColor: "#f9f9f9",
            p: 2,
            transform: open ? "translateX(0)" : "translateX(100%)",
            transition: "transform 0.4s ease-in-out",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            minWidth: "200px",
          }}
        >
          <Box>
            <Typography
              variant="h6"
              gutterBottom
              style={{ textDecoration: "underline", fontWeight: "bold" }}
            >
              More Details
            </Typography>
            <span>Country - {weatherInfo.country}</span>
            <br />
            <span>
              Date -{" "}
              {new Date(weatherInfo.date * 1000).toLocaleDateString([], {
                day: "2-digit",
                month: "short",
                year: "numeric",
              })}
            </span>
            <br />
            <span>
              Time zone - UTC{weatherInfo.timezone >= 0 ? "+" : ""}
              {weatherInfo.timezone / 3600}
            </span>
            <br />
            <span>
              Sun rise -{" "}
              {new Date(weatherInfo.sunRise * 1000).toLocaleTimeString([], {
                hour: "2-digit",
                minute: "2-digit",
              })}
            </span>
            <br />
            <span>
              Sun set -{" "}
              {new Date(weatherInfo.sunSet * 1000).toLocaleTimeString([], {
                hour: "2-digit",
                minute: "2-digit",
              })}
            </span>
            <br />
            <span>
              Visibility - {(weatherInfo.Visibility / 1000).toFixed(1)} km
            </span>
            <br />
            <span>
              Wind speed - {(weatherInfo.windSpeed * 3.6).toFixed(1)} km/h
            </span>
            <br />
            <span>
              Wind gusts - {(weatherInfo.windGust * 3.6).toFixed(1)} km/h
            </span>
          </Box>

          {open && (
            <Button
              size="small"
              color="primary"
              onClick={() => setOpen(false)}
              startIcon={<ArrowBackIosNewIcon />}
              sx={{ alignSelf: "flex-start" }}
            >
              Less
            </Button>
          )}
        </Box>
      </Card>
    </div>
  );
}
