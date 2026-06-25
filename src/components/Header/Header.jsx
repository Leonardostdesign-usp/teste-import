import React, { useState } from 'react';
import { Box, Typography, InputBase, Badge, IconButton, useTheme } from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import ShoppingCartOutlinedIcon from '@mui/icons-material/ShoppingCartOutlined';
import PersonOutlineIcon from '@mui/icons-material/PersonOutline';
import { styled } from '@mui/material/styles';

const SearchContainer = styled(Box)(({ theme }) => ({
  position: 'relative',
  border: `1px solid ${theme.palette.text.muted}`,
  borderRadius: '2px',
  backgroundColor: theme.palette.background.paper,
  width: '256px',
  height: '36px',
  display: 'flex',
  alignItems: 'center',
  paddingLeft: '33px',
  paddingRight: '17px',
  transition: 'border-color 0.2s ease-in-out',
  '&:hover': {
    borderColor: theme.palette.text.primary,
  },
  '&:focus-within': {
    borderColor: theme.palette.primary.main,
  },
}));

const SearchIconWrapper = styled(Box)(({ theme }) => ({
  position: 'absolute',
  left: '8px',
  height: '100%',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  color: '#757684',
  pointerEvents: 'none',
}));

const StyledInputBase = styled(InputBase)(({ theme }) => ({
  color: theme.palette.text.primary,
  width: '100%',
  '& .MuiInputBase-input': {
    fontSize: '14px',
    padding: 0,
    '&::placeholder': {
      color: '#6b7280',
      opacity: 1,
    },
  },
}));

const NavLink = styled(Box, { shouldForwardProp: (prop) => prop !== 'active' })(({ theme, active }) => ({
  cursor: 'pointer',
  paddingBottom: '6px',
  borderBottom: active ? `2px solid ${theme.palette.primary.main}` : '2px solid transparent',
  color: active ? theme.palette.primary.main : '#454652',
  fontWeight: active ? 700 : 500,
  fontSize: '14px',
  lineHeight: '22px',
  fontFamily: 'Roboto',
  letterSpacing: '0.1px',
  transition: 'all 0.2s ease-in-out',
  '&:hover': {
    color: theme.palette.primary.main,
  },
}));

export default function Header({ searchVal, onSearchChange, cartCount, onCartClick }) {
  const theme = useTheme();
  const [activeTab, setActiveTab] = useState('Shop');

  const tabs = ['Shop', 'Deals', 'Orders'];

  return (
    <Box
      component="header"
      sx={{
        width: '100%',
        backgroundColor: theme.palette.background.default,
        boxShadow: '0px 1px 1px rgba(0,0,0,0.05)',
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
        {/* Left Side: Brand Logo and Navigation links */}
        <Box sx={{ display: 'flex', alignItems: 'center', gap: '32px' }}>
          <Typography
            variant="h3"
            sx={{
              color: theme.palette.primary.main,
              fontSize: '20px',
              fontWeight: 700,
              lineHeight: '30px',
              fontFamily: 'Roboto',
              cursor: 'pointer',
              userSelect: 'none',
            }}
          >
            ShopStream
          </Typography>
          
          <Box sx={{ display: 'flex', gap: '24px', alignItems: 'center' }}>
            {tabs.map((tab) => (
              <NavLink
                key={tab}
                active={activeTab === tab}
                onClick={() => setActiveTab(tab)}
              >
                {tab}
              </NavLink>
            ))}
          </Box>
        </Box>

        {/* Right Side: Search and Actions */}
        <Box sx={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <SearchContainer>
            <SearchIconWrapper>
              <SearchIcon sx={{ fontSize: '15px' }} />
            </SearchIconWrapper>
            <StyledInputBase
              placeholder="Search premium tech..."
              inputProps={{ 'aria-label': 'search' }}
              value={searchVal}
              onChange={(e) => onSearchChange(e.target.value)}
            />
          </SearchContainer>

          <Box sx={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
            {/* Shopping Cart Icon with Badge */}
            <IconButton 
              aria-label="cart" 
              onClick={onCartClick}
              sx={{ 
                padding: '4px',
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
                sx={{
                  '& .MuiBadge-badge': {
                    backgroundColor: theme.palette.secondary.main,
                    color: theme.palette.primary.contrastText,
                    fontSize: '10px',
                    height: '16px',
                    minWidth: '16px',
                    padding: '0 4px',
                    fontWeight: 400,
                    top: -2,
                    right: -2,
                  }
                }}
              >
                <ShoppingCartOutlinedIcon sx={{ width: '19.98px', height: '20px' }} />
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
                  backgroundColor: 'rgba(0, 0, 0, 0.04)',
                }
              }}
            >
              <PersonOutlineIcon sx={{ width: '20px', height: '20px' }} />
            </IconButton>
          </Box>
        </Box>
      </Box>
    </Box>
  );
}
