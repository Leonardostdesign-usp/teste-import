import React, { useMemo } from 'react';
import { Box, Typography, Button, useTheme } from '@mui/material';

export default function OrderSummary({ cartProducts }) {
  const theme = useTheme();

  const subtotal = useMemo(() => {
    return cartProducts.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  }, [cartProducts]);

  const estimatedShipping = 12.50;
  const estimatedTax = subtotal * 0.08;
  const discount = subtotal > 0 ? 43.90 : 0;
  const total = subtotal + estimatedShipping + estimatedTax - discount;

  return (
    <Box
      sx={{
        width: '360px',
        backgroundColor: '#f4f3f3',
        borderRadius: '8px',
        border: '1px solid rgba(197,197,212,0.3)',
        boxShadow: '0px 2px 2px rgba(0,0,0,0.1)',
        p: '33px',
        flexShrink: 0
      }}
    >
      <Typography sx={{ fontWeight: 700, fontSize: '20px', color: theme.palette.text.primary, mb: '24px', fontFamily: 'Roboto' }}>
        Order Summary
      </Typography>
      
      <Box sx={{ display: 'flex', flexDirection: 'column', gap: '16px', mb: '25px', borderBottom: `1px solid ${theme.palette.border.default}`, pb: '25px' }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
          <Typography sx={{ fontSize: '16px', color: theme.palette.text.secondary }}>Subtotal ({cartProducts.length} items)</Typography>
          <Typography sx={{ fontSize: '16px', fontWeight: 500, color: theme.palette.text.primary }}>${subtotal.toFixed(2)}</Typography>
        </Box>
        <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
          <Typography sx={{ fontSize: '16px', color: theme.palette.text.secondary }}>Estimated Shipping</Typography>
          <Typography sx={{ fontSize: '16px', fontWeight: 500, color: theme.palette.text.primary }}>${estimatedShipping.toFixed(2)}</Typography>
        </Box>
        <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
          <Typography sx={{ fontSize: '16px', color: theme.palette.text.secondary }}>Estimated Tax</Typography>
          <Typography sx={{ fontSize: '16px', fontWeight: 500, color: theme.palette.text.primary }}>${estimatedTax.toFixed(2)}</Typography>
        </Box>
        
        {discount > 0 && (
          <Box sx={{ backgroundColor: 'rgba(63,81,181,0.1)', borderRadius: '4px', p: '16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <Box sx={{ display: 'flex', flexDirection: 'column' }}>
              <Typography sx={{ fontWeight: 700, fontSize: '12px', color: theme.palette.action.primary }}>SHOP10 applied</Typography>
              <Typography sx={{ fontSize: '10px', color: '#bac3ff', letterSpacing: '1.5px' }}>10% discount on first order</Typography>
            </Box>
            <Typography sx={{ fontWeight: 500, fontSize: '14px', color: theme.palette.action.primary }}>-${discount.toFixed(2)}</Typography>
          </Box>
        )}
      </Box>

      <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: '32px' }}>
        <Typography sx={{ fontWeight: 700, fontSize: '16px', color: theme.palette.text.primary }}>Total</Typography>
        <Typography sx={{ fontWeight: 700, fontSize: '24px', color: theme.palette.action.primary }}>${Math.max(0, total).toFixed(2)}</Typography>
      </Box>

      <Button
        fullWidth
        variant="contained"
        sx={{
          backgroundColor: theme.palette.action.primary,
          py: '16px',
          borderRadius: '12px',
          fontWeight: 500,
          fontSize: '14px',
          letterSpacing: '1.25px',
          boxShadow: '0px 10px 15px -3px rgba(0,0,0,0.1), 0px 4px 6px -4px rgba(0,0,0,0.1)',
          '&:hover': {
            backgroundColor: theme.palette.action.primaryHover
          }
        }}
      >
        Proceed to Checkout
      </Button>
    </Box>
  );
}
