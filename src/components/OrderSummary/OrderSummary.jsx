import React, { useMemo } from 'react';
import { Box, Typography, Button, useTheme } from '@mui/material';
import ArrowForwardRoundedIcon from '@mui/icons-material/ArrowForwardRounded';
import { useNavigate } from 'react-router-dom';

export default function OrderSummary({ cartProducts }) {
  const theme = useTheme();
  const navigate = useNavigate();

  const subtotal = useMemo(() => {
    return cartProducts.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  }, [cartProducts]);

  const estimatedShipping = 12.50;
  const estimatedTax = subtotal * 0.08;
  const total = subtotal + estimatedShipping + estimatedTax;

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
      <Box sx={{ display: 'flex', flexDirection: 'column', gap: '16px', mb: '25px', borderBottom: `1px solid ${theme.palette.border.default}`, pb: '25px' }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
          <Typography sx={{ fontSize: '16px', color: theme.palette.text.secondary }}>Subtotal ({cartProducts.length} items)</Typography>
          <Typography sx={{ fontSize: '16px', fontWeight: 500, color: theme.palette.text.promotion }}>R${subtotal.toFixed(2)}</Typography>
        </Box>
        <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
          <Typography sx={{ fontSize: '16px', color: theme.palette.text.secondary }}>Frete</Typography>
          <Typography sx={{ fontSize: '16px', fontWeight: 500, color: theme.palette.text.promotion }}>R${estimatedShipping.toFixed(2)}</Typography>
        </Box>
        <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
          <Typography sx={{ fontSize: '16px', color: theme.palette.text.secondary }}>Impostos</Typography>
          <Typography sx={{ fontSize: '16px', fontWeight: 500, color: theme.palette.text.promotion }}>R${estimatedTax.toFixed(2)}</Typography>
        </Box>
      </Box>

      <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: '32px' }}>
        <Typography sx={{ fontWeight: 700, fontSize: '16px', color: theme.palette.text.primary }}>Total</Typography>
        <Typography sx={{ fontWeight: 700, fontSize: '24px', color: theme.palette.text.promotion }}>R${Math.max(0, total).toFixed(2)}</Typography>
      </Box>

      <Button
        onClick={() => navigate('/signin')}
        fullWidth
        variant="text"
        sx={{
          padding: '0px',
          borderRadius: '0px',
          fontWeight: 500,
          fontSize: '14px',
          letterSpacing: '0px',
          textTransform: 'none',
          justifyContent: 'flex-start',
          color: theme.palette.text.secondary,
          gap: '8px',
          '&:hover': {
            backgroundColor: 'transparent',
            textDecoration: 'underline'
          }
        }}
      >
        Finalizar
        <ArrowForwardRoundedIcon sx={{ width: '16px' }} />
      </Button>
    </Box>
  );
}
