import { useState } from 'react';
import {
  Box,
  Typography,
  Slider,
  TextField,
  Button,
  Paper,
} from '@mui/material';
import { TuneOutlined } from '@mui/icons-material';

interface PriceFilterProps {
  onPriceChange: (min: number, max: number) => void;
  minPrice: number;
  maxPrice: number;
}

export function PriceFilter({ onPriceChange, minPrice, maxPrice }: PriceFilterProps) {
  const [priceRange, setPriceRange] = useState<number[]>([minPrice, maxPrice]);
  const [tempRange, setTempRange] = useState<number[]>([minPrice, maxPrice]);

  const handleSliderChange = (_event: Event, newValue: number | number[]) => {
    const range = newValue as number[];
    setTempRange(range);
  };

  const handleSliderCommitted = (_event: Event | React.SyntheticEvent, newValue: number | number[]) => {
    const range = newValue as number[];
    setPriceRange(range);
    onPriceChange(range[0], range[1]);
  };

  const handleMinInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const value = Math.max(0, parseFloat(event.target.value) || 0);
    const newRange = [value, tempRange[1]];
    setTempRange(newRange);
  };

  const handleMaxInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const value = Math.max(tempRange[0], parseFloat(event.target.value) || maxPrice);
    const newRange = [tempRange[0], value];
    setTempRange(newRange);
  };

  const applyPriceFilter = () => {
    setPriceRange(tempRange);
    onPriceChange(tempRange[0], tempRange[1]);
  };

  const resetPriceFilter = () => {
    const resetRange = [minPrice, maxPrice];
    setTempRange(resetRange);
    setPriceRange(resetRange);
    onPriceChange(minPrice, maxPrice);
  };

  return (
    <Paper elevation={1} sx={{ p: 3, mb: 3, bgcolor: 'background.paper' }}>
      <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
        <TuneOutlined sx={{ mr: 1, color: 'primary.main' }} />
        <Typography variant="h6" sx={{ fontWeight: 600 }}>
          Price Range
        </Typography>
      </Box>
      
      <Box sx={{ px: 1, mb: 3 }}>
        <Slider
          value={tempRange}
          onChange={handleSliderChange}
          onChangeCommitted={handleSliderCommitted}
          valueLabelDisplay="auto"
          valueLabelFormat={(value) => `₹${(value * 83).toFixed(0)}`}
          min={minPrice}
          max={maxPrice}
          step={1}
          sx={{
            color: 'primary.main',
            '& .MuiSlider-thumb': {
              bgcolor: 'primary.main',
            },
            '& .MuiSlider-track': {
              bgcolor: 'primary.main',
            },
            '& .MuiSlider-rail': {
              bgcolor: 'grey.300',
            },
          }}
        />
      </Box>

      <Box sx={{ display: 'flex', gap: 2, mb: 2 }}>
        <TextField
          label="Min Price (₹)"
          type="number"
          size="small"
          value={(tempRange[0] * 83).toFixed(0)}
          onChange={(e) => handleMinInputChange({ target: { value: (parseFloat(e.target.value) / 83).toString() } } as any)}
          InputProps={{
            startAdornment: '₹',
          }}
          sx={{ flex: 1 }}
        />
        <TextField
          label="Max Price (₹)"
          type="number"
          size="small"
          value={(tempRange[1] * 83).toFixed(0)}
          onChange={(e) => handleMaxInputChange({ target: { value: (parseFloat(e.target.value) / 83).toString() } } as any)}
          InputProps={{
            startAdornment: '₹',
          }}
          sx={{ flex: 1 }}
        />
      </Box>

      <Box sx={{ display: 'flex', gap: 1 }}>
        <Button
          variant="contained"
          size="small"
          onClick={applyPriceFilter}
          sx={{ textTransform: 'none', flex: 1 }}
        >
          Apply Filter
        </Button>
        <Button
          variant="outlined"
          size="small"
          onClick={resetPriceFilter}
          sx={{ textTransform: 'none', flex: 1 }}
        >
          Reset
        </Button>
      </Box>
    </Paper>
  );
}