import React, { useMemo } from 'react';
import { Box, Typography, useTheme } from '@mui/material';
import CartItem from '../../components/CartItem/CartItem.jsx';
import OrderSummary from '../../components/OrderSummary/OrderSummary.jsx';
import { MOCK_PRODUCTS } from '../../constants/products.js';
import Ad from '../../components/Ad/Ad.jsx'

export default function Cart({ cartItems, onUpdateQuantity, onRemoveItem }) {
  const theme = useTheme();

  const cartProducts = useMemo(() => {
    return cartItems.map(item => {
      const product = MOCK_PRODUCTS.find(p => p.id === item.id);
      return { ...product, quantity: item.quantity };
    });
  }, [cartItems]);

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', width: '100%', pt: '48px', pb: '64px' }}>
      <Box sx={{ width: '100%', maxWidth: '1280px', px: '24px', display: 'flex', flexDirection: 'column', gap: '24px' }}>

        <Typography
          variant="h1"
          sx={{
            fontSize: '34px',
            fontWeight: 700,
            lineHeight: '42px',
            color: theme.palette.text.primary,
            fontFamily: 'Roboto',
            mb: '24px'
          }}
        >
          Selecionados
        </Typography>

        <Box sx={{ width: '100%', alignSelf: 'center', boxSizing: 'border-box' }}>
          <Ad adId={'ad1'} height={"300px"} />
        </Box>

        <Box sx={{ display: 'flex', flexDirection: { xs: 'column', md: 'row' }, gap: '48px', alignItems: 'flex-start' }}>

          {/* Itens */}
          <Box sx={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '16px', minWidth: 0, width: '100%' }}>
            {cartProducts.length === 0 ? (
              <Typography sx={{ color: theme.palette.text.muted }}>Vazio.</Typography>
            ) : (
              cartProducts.map((item) => (
                <CartItem
                  key={item.id}
                  item={item}
                  onUpdateQuantity={onUpdateQuantity}
                  onRemoveItem={onRemoveItem}
                />
              ))
            )}
          </Box>

          {/* Componente "Order Summary" */}
          <OrderSummary cartProducts={cartProducts} />
        </Box>
      </Box>
    </Box>
  );
}
