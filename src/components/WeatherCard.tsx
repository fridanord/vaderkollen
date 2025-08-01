import React from 'react';
import {
  Box,
  Typography,
  Card,
  CardContent
} from '@mui/material';
import WbSunnyIcon from '@mui/icons-material/WbSunny';
import AirIcon from '@mui/icons-material/Air';
import DeviceThermostatIcon from '@mui/icons-material/DeviceThermostat';

interface Props {
  weather: any;
}

const WeatherCard: React.FC<Props> = ({ weather }) => {
  const city = weather.name;
  const time = new Date().toLocaleString('sv-SE', {
    weekday: 'long',
    hour: '2-digit',
    minute: '2-digit',
  });
  const temperature = weather.main.temp;
  const condition = weather.weather[0].description;
  const wind = weather.wind.speed;
  const sunrise = new Date(weather.sys.sunrise * 1000).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  const feelsLike = weather.main.feels_like;
  const iconUrl = `https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`;

  return (
    <Card
      sx={{
        maxWidth: 320,
        mx: 'auto',
        borderRadius: 4,
        boxShadow: 3,
        bgcolor: '#fff',
        textAlign: 'center',
        py: 4,
      }}
    >
      <CardContent>
        <Typography
          variant="h6"
          sx={{
            fontFamily: '"Playfair Display", serif',
            textTransform: 'uppercase',
            letterSpacing: 1,
            fontWeight: 700,
          }}
        >
          {city}
        </Typography>
        <Typography variant="body2" color="textSecondary" gutterBottom>
          {time}
        </Typography>

        <Box
          component="img"
          src={iconUrl}
          alt="weather icon"
          sx={{ width: 90, height: 90, my: 1 }}
        />

        <Typography variant="h3" sx={{ fontWeight: 400 }}>
          {Math.round(temperature)}°C
        </Typography>
        <Typography
          variant="subtitle2"
          color="textSecondary"
          sx={{ letterSpacing: 1, textTransform: 'capitalize' }}
        >
          {condition}
        </Typography>

        <Typography variant="caption" display="block" sx={{ mt: 1, mb: 2 }}>
          {city}
        </Typography>

        <Box display="flex" justifyContent="center" gap={4}>
          <Box display="flex" flexDirection="column" alignItems="center">
            <WbSunnyIcon />
            <Typography variant="caption">Sunrise</Typography>
            <Typography variant="body2">{sunrise}</Typography>
          </Box>
          <Box display="flex" flexDirection="column" alignItems="center">
            <AirIcon />
            <Typography variant="caption">Wind</Typography>
            <Typography variant="body2">{wind} m/s</Typography>
          </Box>
          <Box display="flex" flexDirection="column" alignItems="center">
            <DeviceThermostatIcon />
            <Typography variant="caption">Feels</Typography>
            <Typography variant="body2">{Math.round(feelsLike)}°</Typography>
          </Box>
        </Box>
      </CardContent>
    </Card>
  );
};

export default WeatherCard;
