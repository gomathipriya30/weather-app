# Weather App

A real-time weather application built with **React**, **Material UI (MUI)** and the **OpenWeatherMap REST API**.
Search any city and see its current temperature, min/max, humidity, wind speed and weather condition.

> Built as Project 1 of the Frontend Development internship at SapphireIQ.

## Screenshot

![Weather App](./screenshot.png)

## Features

- Search weather by city name (controlled form with validation)
- Weather card showing temperature, description, min/max, humidity, wind speed and country
- Dynamic icon and background based on weather (sunny, cloudy, rain/thunderstorm, freezing)
- Temperature colour highlight: red above 30°C, blue below 10°C
- Celsius / Fahrenheit toggle
- "Last Updated" timestamp
- Default city (Chennai) loads on first render
- Error handling with MUI `Alert` (for example, "City not found")

## Tech Stack

- React 19 + Vite
- Material UI (`@mui/material`, `@mui/icons-material`, Emotion)
- OpenWeatherMap Current Weather API
- `fetch()` with `async/await`

## Project Structure

```
src/
├── App.jsx          # Renders WeatherApp and ButtonTest
├── WeatherApp.jsx   # Root component: holds state, passes updateInfo down
├── SearchBox.jsx    # City input, validation, API call, error alert
├── InfoBox.jsx      # Weather card (presentational component)
├── ButtonTest.jsx   # Module 1 MUI button exercise
├── api.js           # getWeatherInfo(city) - fetches and cleans API data
└── main.jsx         # App entry point
```

Data flows down through props, and updates flow up through the `updateInfo` callback (state lifting).

## Setup

1. Clone the repository

   ```bash
   git clone https://github.com/gomathipriya30/weather-app.git
   cd weather-app
   ```

2. Install dependencies

   ```bash
   npm install
   ```

3. Get a free API key from [OpenWeatherMap](https://openweathermap.org/api) and create a `.env` file in the project root:

   ```
   VITE_WEATHER_API_KEY=your_api_key_here
   ```

   A newly created key can take some time to activate.

4. Start the dev server

   ```bash
   npm run dev
   ```

   Open `http://localhost:5173`.

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start development server |
| `npm run build` | Create production build |
| `npm run lint` | Run ESLint |

## Learning Outcomes

- Material UI integration and prop-based customisation
- Controlled components and form handling
- Asynchronous REST API calls with `fetch()` and `async/await`
- Presentational components and card layouts
- Lifting state up and unidirectional data flow
- Conditional rendering and error handling

## Author

Gomathipriya C
