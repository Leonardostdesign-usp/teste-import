import React, { useState, useMemo } from 'react';
import { Box, Snackbar, Alert } from '@mui/material';
import { Routes, Route, useNavigate } from 'react-router-dom'; //React Router
import Header from './components/Header/Header.jsx';
import Footer from './components/Footer/Footer.jsx';
import Catalog from './pages/Catalog/Catalog.jsx';
import Cart from './pages/Cart/Cart.jsx';
import { MOCK_PRODUCTS } from './constants/products.js';

/*
O App() tem 3 funções principais:
1. Gerenciamento de estado global
2. Orquestração de rotas e layout base
3. Central de feedback visual (snackbar)
*/

export default function App() {
  // State Management
  const navigate = useNavigate();
  const [searchVal, setSearchVal] = useState('');

  // Cart state: array of { id, quantity }
  const [cartItems, setCartItems] = useState([
    { id: 'p1', quantity: 1 },
    { id: 'p2', quantity: 1 } // Itens padrão
  ]);

  // Snackbar Notification State
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });

  // Derived state for the header badge
  const cartCount = useMemo(() => {
    return cartItems.reduce((total, item) => total + item.quantity, 0);
  }, [cartItems]);

  // Search input change handler
  const handleSearchChange = (val) => {
    setSearchVal(val);
  };

  // Cart Interactions
  const handleAddToCart = (id) => {
    setCartItems(prev => {
      const existing = prev.find(item => item.id === id);
      if (existing) {
        return prev.map(item => item.id === id ? { ...item, quantity: item.quantity + 1 } : item);
      }
      return [...prev, { id, quantity: 1 }];
    });

    const productName = MOCK_PRODUCTS.find(p => p.id === id)?.name || 'Product';
    setSnackbar({
      open: true,
      message: `Added ${productName} to your cart!`,
      severity: 'success'
    });
  };

  const handleUpdateQuantity = (id, quantity) => {
    if (quantity <= 0) return;
    setCartItems(prev => prev.map(item => item.id === id ? { ...item, quantity } : item));
  };

  const handleRemoveItem = (id) => {
    setCartItems(prev => prev.filter(item => item.id !== id));

    const productName = MOCK_PRODUCTS.find(p => p.id === id)?.name || 'Product';
    setSnackbar({
      open: true,
      message: `Removed ${productName} from your cart.`,
      severity: 'info'
    });
  };

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh', backgroundColor: '#faf9f9' }}>
      {/* Navigation Header */}
      <Header
        searchVal={searchVal}
        onSearchChange={handleSearchChange}
        cartCount={cartCount}
        onCartClick={() => navigate('/cart')}
        onShopClick={() => navigate('/')}
      />

      {/* Main Content Area - Routing */}
      <Box sx={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
        <Routes>
          <Route
            path="/"
            element={
              <Catalog
                searchVal={searchVal}
                onAddToCart={handleAddToCart}
              />
            }
          />
          <Route
            path="/cart"
            element={
              <Cart
                cartItems={cartItems}
                onUpdateQuantity={handleUpdateQuantity}
                onRemoveItem={handleRemoveItem}
                onAddToCart={handleAddToCart}
              />
            }
          />
        </Routes>
      </Box>

      {/* Footer component */}
      <Footer />

      {/* Interactive Feedback Toast */}
      <Snackbar
        open={snackbar.open}
        autoHideDuration={4000}
        onClose={() => setSnackbar(prev => ({ ...prev, open: false }))}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'left' }}
      >
        <Alert
          onClose={() => setSnackbar(prev => ({ ...prev, open: false }))}
          severity={snackbar.severity}
          variant="filled"
          sx={{ width: '100%', borderRadius: '4px' }}
        >
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Box>
  );
}
