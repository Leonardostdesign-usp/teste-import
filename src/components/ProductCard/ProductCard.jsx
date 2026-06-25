import React from 'react';
import { Box, Card, CardContent, CardMedia, Typography, IconButton, useTheme } from '@mui/material';
import StarIcon from '@mui/icons-material/Star';
import FavoriteIcon from '@mui/icons-material/Favorite';
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';
import ShoppingCartOutlinedIcon from '@mui/icons-material/ShoppingCartOutlined';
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

const BadgeLeft = styled(Box, { shouldForwardProp: (prop) => prop !== 'type' })(({ theme, type }) => ({
  position: 'absolute',
  left: '8px',
  top: '8px',
  backgroundColor: type === 'new' ? theme.palette.secondary.main : theme.palette.primary.main,
  color: theme.palette.primary.contrastText,
  padding: '4px 8px',
  borderRadius: '12px',
  zIndex: 3,
  boxShadow: '0px 4px 6px -1px rgba(0,0,0,0.1), 0px 2px 4px -2px rgba(0,0,0,0.1)',
  '& p': {
    margin: 0,
    fontSize: '10px',
    fontWeight: 700,
    letterSpacing: '1.5px',
    lineHeight: '16px',
    textTransform: 'uppercase',
  }
}));

const FavoriteButton = styled(IconButton)(({ theme }) => ({
  position: 'absolute',
  right: '8px',
  top: '8px',
  width: '40px',
  height: '40px',
  borderRadius: '50%',
  backgroundColor: 'rgba(255, 255, 255, 0.8)',
  backdropFilter: 'blur(4px)',
  zIndex: 3,
  color: '#454652',
  boxShadow: '0px 4px 6px -1px rgba(0,0,0,0.1), 0px 2px 4px -2px rgba(0,0,0,0.1)',
  transition: 'background-color 0.2s, transform 0.2s',
  '&:hover': {
    backgroundColor: 'rgba(255, 255, 255, 0.95)',
    transform: 'scale(1.05)',
  },
}));

const BottomBadge = styled(Box)(({ theme }) => ({
  position: 'absolute',
  right: '8px',
  bottom: '8px',
  backgroundColor: 'rgba(227, 226, 226, 0.9)',
  backdropFilter: 'blur(4px)',
  padding: '4px 8px',
  borderRadius: '2px',
  zIndex: 3,
  '& p': {
    margin: 0,
    fontSize: '12px',
    fontWeight: 700,
    letterSpacing: '0.4px',
    lineHeight: '16px',
    color: '#1a1c1c',
  }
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
  isNew,
  isBestSeller,
  limitedEdition,
  isFavorite,
  onFavoriteToggle,
  onAddToCart
}) {
  const theme = useTheme();

  return (
    <StyledCard>
      {/* Image Area */}
      <ImageContainer>
        {isNew && (
          <BadgeLeft type="new">
            <Typography><p>NEW</p></Typography>
          </BadgeLeft>
        )}
        {isBestSeller && (
          <BadgeLeft type="bestSeller">
            <Typography><p>BEST SELLER</p></Typography>
          </BadgeLeft>
        )}

        <FavoriteButton 
          aria-label="favorite"
          onClick={(e) => {
            e.stopPropagation();
            onFavoriteToggle(id);
          }}
        >
          {isFavorite ? (
            <FavoriteIcon sx={{ color: theme.palette.secondary.main, fontSize: '20px' }} />
          ) : (
            <FavoriteBorderIcon sx={{ fontSize: '20px' }} />
          )}
        </FavoriteButton>

        {limitedEdition && (
          <BottomBadge>
            <Typography><p>Limited Edition</p></Typography>
          </BottomBadge>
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
            <ShoppingCartOutlinedIcon sx={{ fontSize: '20px' }} />
          </CartButton>
        </Box>
      </CardContent>
    </StyledCard>
  );
}
