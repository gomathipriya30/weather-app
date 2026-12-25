import { useState, useEffect } from "react";
import { Container, Typography } from "@mui/material";
import SearchBox from "./SearchBox";
import InfoBox from "./InfoBox";
import { getWeatherInfo } from "./api";

export default function WeatherApp() {
  const [info, setInfo] = useState(null);
  const [updated, setUpdated] = useState("");

  const updateInfo = (data) => {
    setInfo(data);
    setUpdated(new Date().toLocaleTimeString());
  };

  useEffect(() => {
    getWeatherInfo("Chennai").then(updateInfo).catch(() => {});
  }, []);

  return (
    <Container maxWidth="xs" sx={{ py: 4 }}>
      <Typography variant="h4" gutterBottom>Weather App</Typography>
      <SearchBox updateInfo={updateInfo} />
      {info && <InfoBox info={info} />}
      {updated && <Typography variant="caption">Last Updated: {updated}</Typography>}
    </Container>
  );
}