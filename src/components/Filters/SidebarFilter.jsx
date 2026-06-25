import React from 'react';
import {
  Box,
  Typography,
  Checkbox,
  FormControlLabel,
  FormGroup,
  Slider,
  Radio,
  RadioGroup,
  Button,
  useTheme
} from '@mui/material';
import StarIcon from '@mui/icons-material/Star';
import StarBorderIcon from '@mui/icons-material/StarBorder';
import { styled } from '@mui/material/styles';

const FilterCard = styled(Box)(({ theme }) => ({
  backgroundColor: 'rgba(255, 255, 255, 0.8)',
  backdropFilter: 'blur(4px)',
  border: '1px solid rgba(255, 255, 255, 0.3)',
  borderRadius: '4px',
  boxShadow: '0px 2px 1px -1px rgba(0,0,0,0.2), 0px 1px 1px 0px rgba(0,0,0,0.14), 0px 1px 3px 0px rgba(0,0,0,0.12)',
  padding: '16px',
  width: '100%',
  boxSizing: 'border-box',
  display: 'flex',
  flexDirection: 'column',
  gap: '16px',
}));

const FilterSectionTitle = styled(Typography)(({ theme }) => ({
  fontWeight: 500,
  fontSize: '14px',
  lineHeight: '22px',
  color: theme.palette.text.secondary, // #454652
  letterSpacing: '0.1px',
  marginBottom: '8px',
}));

const CheckboxLabel = styled(Typography)(({ theme }) => ({
  fontSize: '14px',
  lineHeight: '20px',
  color: theme.palette.text.primary, // #1a1c1c
  letterSpacing: '0.25px',
}));

export default function SidebarFilter({
  selectedCategories,
  onCategoryChange,
  priceRange,
  onPriceRangeChange,
  selectedRating,
  onRatingChange,
  onResetFilters
}) {
  const theme = useTheme();

  const categories = ['Headphones', 'Smartwatches', 'Audio Systems', 'Accessories'];

  const handleCategoryToggle = (category) => {
    onCategoryChange(category);
  };

  const handlePriceChange = (event, newValue) => {
    onPriceRangeChange(newValue);
  };

  const handleRatingToggle = (event) => {
    const val = parseInt(event.target.value, 10);
    onRatingChange(val === 0 ? null : val);
  };

  const renderStars = (count) => {
    const stars = [];
    for (let i = 1; i <= 5; i++) {
      if (i <= count) {
        stars.push(<StarIcon key={i} sx={{ color: '#24389c', fontSize: '15px' }} />);
      } else {
        stars.push(<StarBorderIcon key={i} sx={{ color: '#24389c', fontSize: '15px' }} />);
      }
    }
    return stars;
  };

  return (
    <FilterCard>
      {/* Title */}
      <Typography
        variant="h3"
        sx={{
          fontSize: '20px',
          fontWeight: 700,
          lineHeight: '30px',
          color: theme.palette.text.primary,
          letterSpacing: '0.15px',
        }}
      >
        Filters
      </Typography>

      {/* Categories */}
      <Box>
        <FilterSectionTitle variant="subtitle1">Categories</FilterSectionTitle>
        <FormGroup sx={{ gap: '4px' }}>
          {categories.map((category) => (
            <Box
              key={category}
              sx={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                height: '24px',
                cursor: 'pointer',
              }}
              onClick={() => handleCategoryToggle(category)}
            >
              <Checkbox
                checked={selectedCategories.includes(category)}
                onChange={() => {}} // Click handled by parent Box
                inputProps={{ 'aria-label': category }}
              />
              <CheckboxLabel>{category}</CheckboxLabel>
            </Box>
          ))}
        </FormGroup>
      </Box>

      {/* Price Range */}
      <Box>
        <FilterSectionTitle variant="subtitle1">Price Range</FilterSectionTitle>
        <Box sx={{ px: '8px', pt: '13px' }}>
          <Slider
            value={priceRange}
            onChange={handlePriceChange}
            min={0}
            max={2000}
            valueLabelDisplay="auto"
            aria-labelledby="range-slider"
          />
          <Box sx={{ display: 'flex', justifyContent: 'between', width: '100%', mt: '8px' }}>
            <Typography
              sx={{
                fontSize: '12px',
                lineHeight: '16px',
                color: theme.palette.text.muted,
                fontWeight: 400,
                flexGrow: 1,
              }}
            >
              ${priceRange[0]}
            </Typography>
            <Typography
              sx={{
                fontSize: '12px',
                lineHeight: '16px',
                color: theme.palette.primary.main,
                fontWeight: 700,
                textAlign: 'right',
              }}
            >
              ${priceRange[1] === 2000 ? '2,000+' : priceRange[1]}
            </Typography>
          </Box>
        </Box>
      </Box>

      {/* Rating */}
      <Box>
        <FilterSectionTitle variant="subtitle1">Rating</FilterSectionTitle>
        <RadioGroup
          value={selectedRating === null ? 0 : selectedRating}
          onChange={handleRatingToggle}
          sx={{ gap: '8px' }}
        >
          <Box sx={{ display: 'flex', alignItems: 'center', gap: '8px', width: '100%' }}>
            <Radio value={4} />
            <Box sx={{ display: 'flex', alignItems: 'center' }}>
              {renderStars(4)}
              <Typography sx={{ ml: '4px', fontSize: '14px', color: theme.palette.text.secondary }}>
                & Up
              </Typography>
            </Box>
          </Box>

          <Box sx={{ display: 'flex', alignItems: 'center', gap: '8px', width: '100%' }}>
            <Radio value={3} />
            <Box sx={{ display: 'flex', alignItems: 'center' }}>
              {renderStars(3)}
              <Typography sx={{ ml: '4px', fontSize: '14px', color: theme.palette.text.secondary }}>
                & Up
              </Typography>
            </Box>
          </Box>

          <Box sx={{ display: 'flex', alignItems: 'center', gap: '8px', width: '100%' }}>
            <Radio value={0} />
            <Typography sx={{ fontSize: '14px', color: theme.palette.text.secondary }}>
              All Ratings
            </Typography>
          </Box>
        </RadioGroup>
      </Box>

      {/* Reset Filters Button */}
      <Button
        variant="contained"
        color="primary"
        fullWidth
        onClick={onResetFilters}
        sx={{
          fontSize: '14px',
          fontWeight: 500,
          lineHeight: '16px',
          py: '8px',
          letterSpacing: '0.7px',
          mt: '8px',
        }}
      >
        RESET FILTERS
      </Button>
    </FilterCard>
  );
}
