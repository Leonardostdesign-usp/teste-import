import React from 'react';
import { Grid, Box, Typography } from '@mui/material';
import ProductCard from '../ProductCard/ProductCard.jsx';

export default function ProductGrid({ products, onAddToCart }) {
  if (products.length === 0) {
    return (
      <Box
        sx={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          py: '80px',
          width: '100%'
        }}
      >
        <Typography
          variant="h6"
          sx={{
            color: 'text.secondary',
            fontWeight: 500,
            mb: 1
          }}
        >
          Nenhum produto encontrado
        </Typography>
        <Typography variant="body2" sx={{ color: 'text.muted' }}>
          Tente reiniciar seus filtros ou ajustar sua pesquisa.
        </Typography>
      </Box>
    );
  }

  return (
    <Grid
      container
      spacing="24px"
      sx={{
        width: '100%',
        margin: 0,
        '& .MuiGrid-item': {
          paddingLeft: '24px',
          paddingTop: '24px',
        }
      }}
    >
      {products.map((product) => (
        <Grid
          item
          key={product.id}
          xs={12}
          sm={6}
          md={4}
          sx={{ display: 'flex' }}
        >
          <ProductCard
            id={product.id}
            name={product.name}
            category={product.category}
            description={product.description}
            price={product.price}
            originalPrice={product.originalPrice}
            rating={product.rating}
            image={product.image}
            onAddToCart={onAddToCart}
          />
        </Grid>
      ))}
    </Grid>
  );
}
