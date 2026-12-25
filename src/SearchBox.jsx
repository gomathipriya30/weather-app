import { useState } from "react";
import { TextField, Button, Alert, Stack } from "@mui/material";
import { getWeatherInfo } from "./api";

export default function SearchBox({ updateInfo }) {
  const [city, setCity] = useState("");
  const [error, setError] = useState("");
  const invalid = city.length > 0 && city.trim().length < 2;

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (city.trim().length < 2) return;
    try {
      setError("");
      updateInfo(await getWeatherInfo(city.trim()));
      setCity("");
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <Stack spacing={2}>
        <TextField label="City name" value={city} required
          onChange={(e) => setCity(e.target.value)}
          error={invalid} helperText={invalid ? "Enter at least 2 characters" : ""} />
        <Button type="submit" variant="contained">Search</Button>
        {error && <Alert severity="error">{error}</Alert>}
      </Stack>
    </form>
  );
}