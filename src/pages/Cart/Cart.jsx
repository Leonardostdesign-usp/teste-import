import React, { useMemo } from 'react';
import { Box, Typography, useTheme } from '@mui/material';
import ProductGrid from '../../components/ProductGrid/ProductGrid.jsx';
import CartItem from '../../components/CartItem/CartItem.jsx';
import OrderSummary from '../../components/OrderSummary/OrderSummary.jsx';
import { MOCK_PRODUCTS } from '../../constants/products.js';

export default function Cart({ cartItems, onUpdateQuantity, onRemoveItem, onAddToCart }) {
  const theme = useTheme();

  const cartProducts = useMemo(() => {
    return cartItems.map(item => {
      const product = MOCK_PRODUCTS.find(p => p.id === item.id);
      return { ...product, quantity: item.quantity };
    });
  }, [cartItems]);

  // Complete Your Setup items
  const recommendedProducts = useMemo(() => {
    return MOCK_PRODUCTS.slice(3, 7); // Taking some products for the setup section
  }, []);

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', width: '100%', pt: '80px', pb: '64px' }}>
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
          Shopping Cart
        </Typography>

        <Box sx={{ display: 'flex', flexDirection: { xs: 'column', md: 'row' }, gap: '48px', alignItems: 'flex-start' }}>
          
          {/* Cart Items List */}
          <Box sx={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '16px', minWidth: 0, width: '100%' }}>
            {cartProducts.length === 0 ? (
              <Typography sx={{ color: theme.palette.text.muted }}>Your cart is empty.</Typography>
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

          {/* Order Summary */}
          <OrderSummary cartProducts={cartProducts} />
        </Box>

        {/* Recommendation Section */}
        <Box sx={{ mt: '40px', display: 'flex', flexDirection: 'column', gap: '24px' }}>
          <Typography sx={{ fontWeight: 700, fontSize: '24px', color: theme.palette.text.primary }}>
            Complete Your Setup
          </Typography>
          <Box sx={{ display: 'flex' }}>
            <ProductGrid products={recommendedProducts} onAddToCart={onAddToCart} />
          </Box>
        </Box>
      </Box>
    </Box>
  );
}
