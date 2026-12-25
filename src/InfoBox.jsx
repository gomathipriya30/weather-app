import { useState } from "react";
import { Card, CardMedia, CardContent, Typography, Switch, FormControlLabel } from "@mui/material";
import WbSunny from "@mui/icons-material/WbSunny";
import AcUnit from "@mui/icons-material/AcUnit";
import Thunderstorm from "@mui/icons-material/Thunderstorm";
import Cloud from "@mui/icons-material/Cloud";

export default function InfoBox({ info }) {
  const [isF, setIsF] = useState(false);
  const show = (c) => isF ? `${(c * 9 / 5 + 32).toFixed(1)}°F` : `${c.toFixed(1)}°C`;

  let Icon = WbSunny, bg = "#ffe082";
  if (info.temp <= 0) { Icon = AcUnit; bg = "linear-gradient(#e1f5fe, #fff)"; }
  else if (["Rain", "Drizzle", "Thunderstorm"].includes(info.condition)) { Icon = Thunderstorm; bg = "#90a4ae"; }
  else if (info.condition !== "Clear") { Icon = Cloud; bg = "#cfd8dc"; }

  const color = info.temp > 30 ? "error.main" : info.temp < 10 ? "primary.main" : "text.primary";

  return (
    <Card sx={{ mt: 3 }}>
      <CardMedia component="div" sx={{ height: 120, background: bg, display: "grid", placeItems: "center" }}>
        <Icon sx={{ fontSize: 64 }} />
      </CardMedia>
      <CardContent>
        <Typography variant="h5">{info.city}, {info.country}</Typography>
        <Typography variant="h3" color={color}>{show(info.temp)}</Typography>
        <Typography>{info.description}</Typography>
        <Typography>Min: {show(info.tempMin)} | Max: {show(info.tempMax)}</Typography>
        <Typography>Humidity: {info.humidity}% | Wind: {info.windSpeed} m/s</Typography>
        <FormControlLabel label="Fahrenheit"
          control={<Switch checked={isF} onChange={(e) => setIsF(e.target.checked)} />} />
      </CardContent>
    </Card>
  );
}