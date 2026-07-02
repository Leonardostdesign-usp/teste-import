import React from 'react';
import { Box, Card, CardContent, CardMedia, Typography, IconButton, useTheme } from '@mui/material';
import StarIcon from '@mui/icons-material/Star';
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';
import { styled } from '@mui/material/styles';

const StyledCard = styled(Card)(({ theme }) => ({
  display: 'flex',
  flexDirection: 'column',
  height: '100%',
  position: 'relative',
  transition: 'transform 0.2s ease-in-out, box-shadow 0.2s ease-in-out',
  cursor: 'pointer',
  '&:hover': {
    transform: 'translateY(-4px)',
    boxShadow: '0px 8px 16px -2px rgba(0,0,0,0.1), 0px 4px 6px -2px rgba(0,0,0,0.05)',
  },
}));

const ImageContainer = styled(Box)(({ theme }) => ({
  height: '256px',
  backgroundColor: '#f4f3f3',
  position: 'relative',
  overflow: 'hidden',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
}));

const CartButton = styled(IconButton)(({ theme }) => ({
  width: '40px',
  height: '40px',
  borderRadius: '2px',
  backgroundColor: theme.palette.primary.main,
  color: theme.palette.primary.contrastText,
  boxShadow: '0px 1px 1px rgba(0,0,0,0.05)',
  transition: 'background-color 0.2s, transform 0.2s',
  '&:hover': {
    backgroundColor: theme.palette.primary.dark,
    transform: 'scale(1.05)',
  },
  '&:active': {
    transform: 'scale(0.95)',
  },
}));

export default function ProductCard({
  id,
  name,
  category,
  description,
  price,
  originalPrice,
  rating,
  image,
  isBestSeller,
  onAddToCart
}) {
  const theme = useTheme();

  return (
    <StyledCard>
      {/* Image Area */}
      <ImageContainer>
        {isBestSeller && (
          <Box
            sx={{
              position: 'absolute',
              left: '8px',
              top: '8px',
              backgroundColor: 'primary.main',
              color: 'primary.contrastText',
              padding: '4px 8px',
              borderRadius: '12px',
              zIndex: 3,
              boxShadow: '0px 4px 6px -1px rgba(0,0,0,0.1), 0px 2px 4px -2px rgba(0,0,0,0.1)',
            }}
          >
            <Typography sx={{ margin: 0, fontSize: '10px', fontWeight: 700, letterSpacing: '1.5px', lineHeight: '16px', textTransform: 'uppercase', color: 'inherit' }}>
              BEST SELLER
            </Typography>
          </Box>
        )}

        <CardMedia
          component="img"
          image={image}
          alt={name}
          sx={{
            height: '100%',
            width: '100%',
            objectFit: 'cover',
          }}
        />
      </ImageContainer>

      {/* Card Content Area */}
      <CardContent
        sx={{
          padding: '16px',
          display: 'flex',
          flexDirection: 'column',
          flexGrow: 1,
          '&:last-child': { paddingBottom: '16px' },
        }}
      >
        {/* Title and Rating Row */}
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: '8px' }}>
          <Typography
            variant="h6"
            sx={{
              fontWeight: 700,
              fontSize: '16px',
              lineHeight: '20px',
              color: '#1a1c1c',
              fontFamily: 'Roboto',
              overflow: 'hidden',
              textOverflow: 'ellipsis',
              display: '-webkit-box',
              WebkitLineClamp: 2,
              WebkitBoxOrient: 'vertical',
            }}
          >
            {name}
          </Typography>

          <Box sx={{ display: 'flex', alignItems: 'center', gap: '4px', shrink: 0, mt: '2px' }}>
            <StarIcon sx={{ color: '#ffb300', fontSize: '15px' }} />
            <Typography
              sx={{
                fontSize: '12px',
                fontWeight: 400,
                color: theme.palette.text.secondary,
                lineHeight: '16px',
              }}
            >
              {rating.toFixed(1)}
            </Typography>
          </Box>
        </Box>

        {/* Description */}
        <Typography
          variant="body1"
          sx={{
            color: theme.palette.text.secondary,
            fontSize: '14px',
            lineHeight: '20px',
            mb: '16px',
            flexGrow: 1,
            overflow: 'hidden',
            textOverflow: 'ellipsis',
            display: '-webkit-box',
            WebkitLineClamp: 2,
            WebkitBoxOrient: 'vertical',
          }}
        >
          {description}
        </Typography>

        {/* Price and Cart Row */}
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', mt: 'auto' }}>
          <Box sx={{ display: 'flex', flexDirection: 'column' }}>
            {originalPrice && (
              <Typography
                sx={{
                  textDecoration: 'line-through',
                  color: theme.palette.text.muted,
                  fontSize: '12px',
                  lineHeight: '16px',
                  fontWeight: 400,
                }}
              >
                ${originalPrice}
              </Typography>
            )}
            <Typography
              sx={{
                fontWeight: 700,
                fontSize: '20px',
                lineHeight: '30px',
                color: originalPrice ? theme.palette.text.sale : theme.palette.primary.main,
              }}
            >
              ${price.toFixed(2)}
            </Typography>
          </Box>

          <CartButton
            aria-label="add to cart"
            onClick={(e) => {
              e.stopPropagation();
              onAddToCart(id);
            }}
          >
            <FavoriteBorderIcon sx={{ fontSize: '20px' }} />
          </CartButton>
        </Box>
      </CardContent>
    </StyledCard>
  );
}
