import React, { useState } from 'react';
import { Box, Typography, InputBase, Badge, IconButton, useTheme } from '@mui/material';
import PersonOutlineIcon from '@mui/icons-material/PersonOutline';
import ContrastRoundedIcon from '@mui/icons-material/ContrastRounded';
import { styled } from '@mui/material/styles';

const SearchContainer = styled(Box)(({ theme }) => ({
  position: 'relative',
  border: `1px solid ${theme.palette.border.default}`,
  borderRadius: '2px',
  backgroundColor: theme.palette.background.paper,
  width: '256px',
  height: '36px',
  display: 'flex',
  alignItems: 'center',
  paddingLeft: '17px',
  paddingRight: '17px',
  transition: 'border-color 0.2s ease-in-out',
  '&:hover': {
    borderColor: theme.palette.border.strong,
  },
}));

const StyledInputBase = styled(InputBase)(({ theme }) => ({
  color: theme.palette.text.primary,
  width: '100%',
  '& .MuiInputBase-input': {
    fontSize: '14px',
    padding: 0,
    '&::placeholder': {
      color: theme.palette.text.muted,
      opacity: 1,
    },
  },
}));

const NavLink = styled(Box, { shouldForwardProp: (prop) => prop !== 'active' })(({ theme, active }) => ({
  cursor: 'pointer',
  borderBottom: active ? `2px solid ${theme.palette.primary.main}` : '0px solid transparent',
  color: active ? theme.palette.primary.main : theme.palette.text.secondary,
  fontWeight: active ? 700 : 500,
  fontSize: '14px',
  lineHeight: '22px',
  fontFamily: 'Roboto',
  letterSpacing: '0.1px',
  transition: 'all 0.2s ease-in-out',
  '&:hover': {
    color: theme.palette.action.primary,
  },
}));


export default function Header({ searchVal, onSearchChange, cartCount, onCartClick, onShopClick }) {
  const theme = useTheme();

  const [activeTab, setActiveTab] = useState('Loja');

  const tabs = ['Loja', 'Sobre', 'Pedidos'];

  return (
    <Box
      component="header"
      sx={{
        width: '100%',
        backgroundColor: theme.palette.background.default,
        position: 'sticky',
        top: 0,
        zIndex: 1100,
        display: 'flex',
        justifyContent: 'center',
      }}
    >
      <Box
        sx={{
          width: '100%',
          maxWidth: '1280px',
          padding: '16px 24px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        {/* Lado esquerdo: Pesquisa e ações */}
        <Box sx={{ display: 'flex', alignItems: 'center', gap: '16px' }}>

          {/* Campo de pesquisa */}
          <SearchContainer>
            <StyledInputBase
              placeholder="Compre aqui!"
              inputProps={{ 'aria-label': 'search' }}
              value={searchVal}
              onChange={(e) => onSearchChange(e.target.value)}
              sx={{
                '& .MuiInputBase-input': {
                  textAlign: searchVal ? 'left' : 'center',
                },
              }}
            />
          </SearchContainer>

          {/* Carrinho */}
          <Box sx={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
            <IconButton
              aria-label="cart"
              onClick={onCartClick}
              sx={{
                padding: '6px',
                borderRadius: '12px',
                color: theme.palette.text.primary,
                transition: 'background-color 0.2s',
                '&:hover': {
                  backgroundColor: 'rgba(0, 0, 0, 0.04)',
                }
              }}
            >
              <Badge
                badgeContent={cartCount}
                showZero
                sx={{
                  '& .MuiBadge-badge': {
                    backgroundColor: theme.palette.background.highlight,
                    position: 'relative',
                    color: theme.palette.text.inverse,
                    fontSize: '10px',
                    height: '16px',
                    minWidth: '16px',
                    padding: '0 4px',
                    fontWeight: 400,
                    top: 8,
                    right: 8,
                  }
                }}
              >
              </Badge>
            </IconButton>

            {/* Profile Icon */}
            <IconButton
              aria-label="profile"
              sx={{
                padding: '4px',
                borderRadius: '12px',
                color: theme.palette.text.primary,
                transition: 'background-color 0.2s',
                '&:hover': {
                  backgroundColor: theme.palette.background.subtle,
                }
              }}
            >
              <PersonOutlineIcon sx={{ width: '20px', height: '20px' }} />
            </IconButton>

            <IconButton
              aria-label="dark-mode"
              //onClick={}
              sx={{
                padding: '4px',
                borderRadius: '12px',
                color: theme.palette.text.primary,
                transition: 'background-color 0.2s',
              }}
            >
              <ContrastRoundedIcon sx={{ width: '20px', height: '20px' }} />
            </IconButton>
          </Box>
        </Box>

        {/* Lado direito: Logo e seções */}
        {/* Seções */}
        <Box sx={{ display: 'flex', alignItems: 'center', gap: '32px' }}>
          <Box sx={{ display: 'flex', gap: '24px', alignItems: 'center' }}>
            {tabs.map((tab) => (
              <NavLink
                key={tab}
                active={activeTab === tab}
                onClick={() => {
                  setActiveTab(tab);
                  if (tab === 'Loja') {
                    onShopClick();
                    setActiveTab(tab);
                  }
                }}
              >
                {tab}
              </NavLink>
            ))}
          </Box>

          {/* Logo */}
          <Box sx={{ display: 'flex', alignItems: 'center', gap: '32px' }}>
            <Typography
              variant="h3"
              sx={{
                color: theme.palette.primary.main,
                fontSize: '20px',
                fontWeight: 700,
                lineHeight: '30px',
                fontFamily: 'Roboto',
                //cursor: 'pointer', //Sem cursor para reforçar falta de interatividade
                userSelect: 'none',
              }}
            >
              ShopStream
            </Typography>
          </Box>
        </Box>
      </Box>
    </Box >
  );
}
