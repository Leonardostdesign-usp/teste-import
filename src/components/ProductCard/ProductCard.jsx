import React from 'react';
import { Box, Card, CardContent, CardMedia, Typography, IconButton, useTheme } from '@mui/material';
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';
import { styled } from '@mui/material/styles';
import { useNavigate } from 'react-router-dom';

const StyledCard = styled(Card)(({ theme }) => ({
  display: 'flex',
  flexDirection: 'column',
  background: theme.palette.background.paper,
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
  backgroundColor: theme.palette.background.subtle,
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
  backgroundColor: theme.palette.action.disabled,
  color: theme.palette.text.inverse,
  boxShadow: '0px 1px 1px rgba(0,0,0,0.05)',
  transition: 'background-color 0.2s, transform 0.2s',
  '&:hover': {
    backgroundColor: theme.palette.action.disabled,
    transform: 'none',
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
  onAddToCart,
}) {
  const theme = useTheme();
  const navigate = useNavigate();

  return (
    <StyledCard onClick={() => navigate('/product/' + id)}>
      {/* Área da imagem */}
      <ImageContainer>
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

      {/* Área de conteúdo */}
      <CardContent
        sx={{
          padding: '16px',
          display: 'flex',
          flexDirection: 'column',
          flexGrow: 1,
          '&:last-child': { paddingBottom: '16px' },
        }}
      >
        {/* Título e avaliação */}
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: '8px' }}>
          <Typography
            variant="h6"
            sx={{
              fontWeight: 700,
              fontSize: '16px',
              lineHeight: '20px',
              color: theme.palette.text.primary,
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

        {/* Descrição */}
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
            WebkitLineClamp: 1,
            WebkitBoxOrient: 'vertical',
          }}
        >
          {description}
        </Typography>

        {/* Preço e botão */}
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', mt: 'auto' }}>
          <Box sx={{ display: 'flex', flexDirection: 'column' }}>
            {originalPrice && (
              <Typography
                sx={{
                  color: theme.palette.text.muted,
                  fontSize: '12px',
                  lineHeight: '16px',
                  fontWeight: 400,
                }}
              >
                Promoção
              </Typography>
            )}
            <Typography
              sx={{
                fontWeight: 700,
                fontSize: '20px',
                lineHeight: '30px',
                color: theme.palette.text.promotion,
              }}
            >
              R${price.toFixed(2)}
            </Typography>
          </Box>

          {/* Botão */}
          <CartButton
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
