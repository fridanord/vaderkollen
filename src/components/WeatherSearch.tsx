import React, { useState } from 'react';
import { Box, TextField, Button } from '@mui/material';

interface Props {
  onSearch: (city: string) => void;
}

const WeatherSearch: React.FC<Props> = ({ onSearch }) => {
  const [input, setInput] = useState('');

  const handleSearch = () => {
    if (input.trim()) {
      onSearch(input.trim());
    }
  };

  return (
    <Box
      sx={{
        display: 'flex',
        justifyContent: 'center',
        gap: 2,
        mb: 4,
        flexWrap: 'wrap',
      }}
    >
      <TextField
        label="Ange stad"
        value={input}
        onChange={(e) => setInput(e.target.value)}
      />
      <Button variant="contained" onClick={handleSearch}>
        Sök
      </Button>
    </Box>
  );
};

export default WeatherSearch;
