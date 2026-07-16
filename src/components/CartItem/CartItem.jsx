import React from 'react';
import { Box, Typography, IconButton, Button, useTheme } from '@mui/material';
import DeleteOutlineIcon from '@mui/icons-material/DeleteOutline';
import CheckCircleOutlineRoundedIcon from '@mui/icons-material/CheckCircleOutlineRounded';
import AddIcon from '@mui/icons-material/Add';
import RemoveIcon from '@mui/icons-material/Remove';

export default function CartItem({ item, onUpdateQuantity, onRemoveItem }) {
  const theme = useTheme();

  return (
    <Box
      sx={{
        display: 'flex',
        gap: '16px',
        p: '16px',
        backgroundColor: theme.palette.background.paper,
        borderRadius: '4px',
        boxShadow: '0px 2px 2px rgba(0,0,0,0.1)',
      }}
    >
      <Box
        sx={{
          width: '160px',
          height: '160px',
          backgroundColor: theme.palette.background.subtle,
          borderRadius: '4px',
          overflow: 'hidden',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          flexShrink: 0
        }}
      >
        <img
          src={item.image}
          alt={item.name}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
      </Box>
      <Box sx={{ display: 'flex', flexDirection: 'column', flex: 1, justifyContent: 'space-between' }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <Box sx={{ display: 'flex', flexDirection: 'column' }}>
            <Typography sx={{ fontWeight: 700, fontSize: '16px', color: theme.palette.text.primary, fontFamily: 'Roboto' }}>
              {item.name}
            </Typography>
            <Typography sx={{ fontSize: '12px', color: theme.palette.text.muted, fontFamily: 'Roboto', mb: '8px' }}>
              {item.description && item.description.length > 50 ? item.description.substring(0, 50) + '...' : item.description}
            </Typography>
            <Box sx={{ display: 'inline-flex', alignItems: 'center', gap: '4px', backgroundColor: '#e9e8e8', px: '8px', py: '4px', borderRadius: '12px', alignSelf: 'flex-start' }}>
              <CheckCircleOutlineRoundedIcon sx={{ fontSize: '16px', color: theme.palette.action.primary }} />
              <Typography sx={{ fontSize: '12px', color: theme.palette.action.primary, fontFamily: 'Roboto' }}>
                Temos
              </Typography>
            </Box>
          </Box>
          <Typography sx={{ fontWeight: 700, fontSize: '20px', color: theme.palette.text.promotion, fontFamily: 'Roboto' }}>
            R${item.price.toFixed(2)}
          </Typography>
        </Box>

        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mt: '16px' }}>
          <Box sx={{ display: 'flex', alignItems: 'center', border: `1px solid ${theme.palette.border.default}`, borderRadius: '4px' }}>
            <IconButton
              size="small"
              onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
              disabled={item.quantity <= 1}
            >
              <RemoveIcon fontSize="small" />
            </IconButton>
            <Typography sx={{ px: '16px', fontWeight: 500, fontSize: '14px', color: theme.palette.text.primary }}>
              {item.quantity}
            </Typography>
            <IconButton
              size="small"
              onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
            >
              <AddIcon fontSize="small" />
            </IconButton>
          </Box>
          <Button
            startIcon={<DeleteOutlineIcon />}
            onClick={() => onRemoveItem(item.id)}
            sx={{
              color: theme.palette.text.danger,
              textTransform: 'none',
              fontWeight: 500,
              fontSize: '14px',
              letterSpacing: '1.25px',
              '&:hover': {
                backgroundColor: 'rgba(186, 26, 26, 0.04)'
              }
            }}
          >
          </Button>
        </Box>
      </Box>
    </Box>
  );
}
