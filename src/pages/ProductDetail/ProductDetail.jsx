import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Box, Typography, Button, IconButton, Grid, Slider, useTheme, Card, Fade } from '@mui/material';
import ChevronLeftIcon from '@mui/icons-material/ChevronLeft';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';
import { styled } from '@mui/material/styles';
import { MOCK_PRODUCTS } from '../../constants/products.js';
import Ad from '../../components/Ad/Ad.jsx'

// Styled components to match Figma and maintain consistency with the MUI theme
const ImageContainer = styled(Box)(({ theme }) => ({
  backgroundColor: '#f4f3f3',
  borderRadius: '4px',
  overflow: 'hidden',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  width: '100%',
  height: '500px',
  [theme.breakpoints.down('md')]: {
    height: '350px',
  },
}));

const ColorCircle = styled(Box, { shouldForwardProp: (prop) => prop !== 'colorHex' && prop !== 'selected' })(
  ({ colorHex, selected, theme }) => ({
    width: '40px',
    height: '40px',
    borderRadius: '12px',
    backgroundColor: colorHex,
    cursor: 'pointer',
    position: 'relative',
    transition: 'transform 0.2s ease',
    border: '2px solid transparent',
    '&:hover': {
      transform: 'scale(1.05)',
    },
    ...(selected && {
      border: `2px solid ${theme.palette.primary.main}`,
      boxShadow: '0 0 0 2px white inset',
    }),
  })
);

const SpecsCarrousel = styled(Box)(({ theme }) => ({
  backgroundColor: theme.palette.background.paper,
  border: '1px solid rgba(197, 197, 212, 0.3)',
  boxShadow: '0px 1px 1px rgba(0, 0, 0, 0.05)',
  borderRadius: '4px',
  height: '220px',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  padding: '0 24px',
  width: '100%',
}));

export default function ProductDetail({ onAddToCart }) {
  const theme = useTheme();
  const navigate = useNavigate();
  const { id } = useParams();

  // Find product by id
  const product = MOCK_PRODUCTS.find((p) => p.id === id);

  // States
  const [selectedColor, setSelectedColor] = useState(null);
  const [activeSpecIndex, setActiveSpecIndex] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [animateSpec, setAnimateSpec] = useState(true);

  // Scroll to top when loading a product
  useEffect(() => {
    window.scrollTo(0, 0);
    if (product) {
      setSelectedColor(product.colors && product.colors.length > 0 ? product.colors[0] : null);
      setActiveSpecIndex(0);
      setQuantity(1);
    }
  }, [id, product]);

  if (!product) {
    return (
      <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', py: 10 }}>
        <Typography variant="h5" color="text.secondary" gutterBottom>
          Produto não encontrado
        </Typography>
        <Button variant="contained" onClick={() => navigate('/')} sx={{ mt: 2 }}>
          Voltar para a Loja
        </Button>
      </Box>
    );
  }

  // Specifications navigation
  const handlePrevSpec = () => {
    setAnimateSpec(false);
    setTimeout(() => {
      setActiveSpecIndex((prev) => (prev === 0 ? product.specifications.length - 1 : prev - 1));
      setAnimateSpec(true);
    }, 150);
  };

  const handleNextSpec = () => {
    setAnimateSpec(false);
    setTimeout(() => {
      setActiveSpecIndex((prev) => (prev === product.specifications.length - 1 ? 0 : prev + 1));
      setAnimateSpec(true);
    }, 150);
  };

  const currentSpec = product.specifications?.[activeSpecIndex] || null;

  return (
    <Box sx={{ width: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', py: '48px' }}>
      <Box sx={{ width: '100%', maxWidth: '1280px', px: '24px', display: 'flex', flexDirection: 'column', gap: '48px', boxSizing: 'border-box' }}>

        {/* Product Details Section: Image and Purchase selection */}
        <Grid container spacing={8}>
          {/* Left Column: Product Image */}
          <Grid item xs={12} md={6}>
            <ImageContainer>
              <img
                src={product.image}
                alt={product.name}
                style={{
                  width: '100%',
                  height: '100%',
                }}
              />
            </ImageContainer>
          </Grid>

          {/* Right Column: Information & Controls */}
          <Grid item xs={12} md={6} sx={{ display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
            <Box sx={{ mb: 2 }}>
              <Typography
                variant="h2"
                sx={{
                  color: '#1a1c1c',
                  fontSize: { xs: '28px', md: '34px' },
                  fontWeight: 700,
                  lineHeight: '42.5px',
                  fontFamily: 'Roboto',
                  mb: 1,
                }}
              >
                {product.name}
              </Typography>

              {/* Rating and Reviews count */}
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 3 }}>
                <Typography
                  sx={{
                    fontSize: '12px',
                    fontWeight: 500,
                    color: '#454652',
                    backgroundColor: 'rgba(0, 0, 0, 0.05)',
                    padding: '2px 6px',
                    borderRadius: '4px',
                  }}
                >
                  {product.rating.toFixed(1)}
                </Typography>
                <Typography sx={{ fontSize: '12px', color: '#454652', fontFamily: 'Roboto' }}>
                  ({product.reviewsCount} avaliações)
                </Typography>
              </Box>
            </Box>

            {/* Prices */}
            <Box sx={{ display: 'flex', alignItems: 'baseline', gap: 2, mb: 3 }}>
              <Typography
                sx={{
                  fontWeight: 700,
                  fontSize: '24px',
                  lineHeight: '32px',
                  color: theme.palette.text.promotion || '#cb4070',
                }}
              >
                R${product.price.toFixed(2)}
              </Typography>
              {product.originalPrice && (
                <Typography
                  sx={{
                    color: '#757684',
                    fontSize: '16px',
                    lineHeight: '24px',
                    textDecoration: 'line-through',
                  }}
                >
                  R${product.originalPrice.toFixed(2)}
                </Typography>
              )}
            </Box>

            {/* Product Description */}
            <Typography
              sx={{
                color: '#454652',
                fontSize: '14px',
                lineHeight: '22.75px',
                fontFamily: 'Roboto',
                mb: 4,
              }}
            >
              {product.description}
            </Typography>

            {/* Color Selection */}
            {product.colors && product.colors.length > 0 && (
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
                <Typography
                  sx={{
                    fontWeight: 700,
                    fontSize: '14px',
                    lineHeight: '22px',
                    color: '#1a1c1c',
                    fontFamily: 'Roboto',
                  }}
                >
                  Color: {selectedColor?.name || ''}
                </Typography>
                <Box sx={{ display: 'flex', gap: 2, height: '44px', alignItems: 'center' }}>
                  {product.colors.map((color, idx) => (
                    <ColorCircle
                      key={idx}
                      colorHex={color.hex}
                      selected={selectedColor?.name === color.name}
                      onClick={() => setSelectedColor(color)}
                    />
                  ))}
                </Box>
              </Box>
            )}
          </Grid>
        </Grid>

        {/* Seção técnica */}
        <Box sx={{ width: '100%', display: 'flex', flexDirection: 'row', gap: 3, borderTop: `1px solid ${theme.palette.divider}`, borderBottom: `1px solid ${theme.palette.divider}`, pt: '32px', pb: '32px' }}>

          {/* Anúncio relógio */}
          <Box sx={{ width: '350px', px: '24px', alignSelf: 'center', boxSizing: 'border-box' }}>
            <Ad adId={'ad6'} height={"auto"} />
          </Box>

          {/* Carrousel */}
          {product.specifications && product.specifications.length > 0 && (
            <Box sx={{ pt: '12px', width: '100%' }}>
              <Typography
                variant="h2"
                sx={{
                  color: '#1a1c1c',
                  fontSize: '24px',
                  fontWeight: 700,
                  lineHeight: '32px',
                  mb: 3,
                  fontFamily: 'Roboto',
                }}
              >
                Especificações técnicas
              </Typography>

              <SpecsCarrousel>
                <IconButton onClick={handlePrevSpec} sx={{ color: '#1a1c1c' }}>
                  <ChevronLeftIcon />
                </IconButton>

                <Fade in={animateSpec} timeout={150}>
                  <Box sx={{ display: 'flex', gap: 4, alignItems: 'center', justifyContent: 'center' }}>
                    <Typography
                      sx={{
                        fontFamily: 'Roboto',
                        fontSize: '14px',
                        color: '#454652',
                        fontWeight: 400,
                      }}
                    >
                      {currentSpec?.label}
                    </Typography>
                    <Typography
                      sx={{
                        fontFamily: 'Roboto',
                        fontSize: '14px',
                        color: '#1a1c1c',
                        fontWeight: 500,
                      }}
                    >
                      {currentSpec?.value}
                    </Typography>
                  </Box>
                </Fade>

                <IconButton onClick={handleNextSpec} sx={{ color: '#1a1c1c' }}>
                  <ChevronRightIcon />
                </IconButton>
              </SpecsCarrousel>
            </Box>
          )}
        </Box>

        {/* Anúncio final */}
        <Box sx={{ width: '100%', alignSelf: 'center', boxSizing: 'border-box' }}>
          <Ad adId={'ad5'} height={"Auto"} />
        </Box>

        {/* Área de compra */}
        <Box sx={{ display: 'flex', gap: 3, alignItems: 'center', justifyContent: 'center', py: 2 }}>
          {/* Controle de quantidade */}
          <Box sx={{ width: '200px', px: '8px' }}>
            <Slider
              value={quantity}
              min={1}
              max={99}
              step={1}
              onChange={(_, v) => setQuantity(v)}
              valueLabelDisplay="auto"
              aria-labelledby="quantity-slider"
            />
            <Box sx={{ display: 'flex', justifyContent: 'center', width: '100%', mt: '4px' }}>
              <Typography sx={{ fontSize: '12px', color: theme.palette.text.muted, fontWeight: 400 }}>
                {quantity} {quantity === 1 ? 'item' : 'itens'}
              </Typography>
            </Box>
          </Box>

          {/* Botão de compra */}
          <Button
            variant="text"
            startIcon={<FavoriteBorderIcon />}
            onClick={() => onAddToCart(product.id, quantity)}
            sx={{
              height: '48px',
              px: 3,
              fontWeight: 500,
              fontSize: '14px',
              letterSpacing: '1.25px',
              textTransform: 'uppercase',
              color: theme.palette.primary.main || '#24389c',
              '&:hover': {
                backgroundColor: 'rgba(36, 56, 156, 0.04)',
              },
            }}
          >
            COMPRAR
          </Button>
        </Box>

      </Box>
    </Box >
  );
}
