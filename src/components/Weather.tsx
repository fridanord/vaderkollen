import React, { useState } from 'react';
import axios from 'axios';
import { Box, Typography } from '@mui/material';
import WeatherSearch from './WeatherSearch';
import WeatherCard from './WeatherCard';

const Weather: React.FC = () => {
  const [weather, setWeather] = useState<any>(null);
  const [error, setError] = useState('');

  const fetchWeather = async (city: string) => {
    const API_KEY = import.meta.env.VITE_WEATHER_API_KEY;

    try {
      const res = await axios.get(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
      );
      setWeather(res.data);
      setError('');
    } catch (err) {
      setError('Staden kunde inte hittas.');
      setWeather(null);
    }
  };

  return (
    <Box sx={{ backgroundColor: '#f9f9f9', minHeight: '100vh', px: 2, py: 4 }}>
      <Typography
        variant="h5"
        align="center"
        sx={{
          fontFamily: '"Sono", monospace',
          fontWeight: 300,
          letterSpacing: 1,
          textTransform: 'uppercase',
          mb: 2,
        }}
      >
        Väderkollen
      </Typography>

      <WeatherSearch onSearch={fetchWeather} />

      {error && (
        <Typography color="error" align="center" sx={{ mt: 2 }}>
          {error}
        </Typography>
      )}

      {weather && <WeatherCard weather={weather} />}
    </Box>
  );
};

export default Weather;



