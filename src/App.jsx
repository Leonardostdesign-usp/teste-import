import React, { useState, useMemo } from 'react';
import { Box, Typography, Menu, MenuItem, Button, Snackbar, Alert, useTheme } from '@mui/material';
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
import Header from './components/Header/Header.jsx';
import Footer from './components/Footer/Footer.jsx';
import SidebarFilter from './components/Filters/SidebarFilter.jsx';
import ProductGrid from './components/ProductGrid/ProductGrid.jsx';
import Pagination from './components/Pagination/Pagination.jsx';
import { MOCK_PRODUCTS } from './constants/products.js';

export default function App() {
  const theme = useTheme();

  // State Management
  const [products, setProducts] = useState(MOCK_PRODUCTS);
  const [selectedCategories, setSelectedCategories] = useState(['Headphones']); // Default category checked
  const [priceRange, setPriceRange] = useState([0, 2000]);
  const [selectedRating, setSelectedRating] = useState(4); // Default rating 4 & up checked
  const [searchVal, setSearchVal] = useState('');
  const [cartCount, setCartCount] = useState(3); // Default cart badge count
  const [favorites, setFavorites] = useState(['p1']); // Streamline Pro X Headphones starts with favorite
  const [currentPage, setCurrentPage] = useState(1);
  const [sortBy, setSortBy] = useState('Newest Arrivals');
  const [sortAnchorEl, setSortAnchorEl] = useState(null);

  // Snackbar Notification State
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });

  // Sort Menu Helpers
  const handleSortClick = (event) => {
    setSortAnchorEl(event.currentTarget);
  };

  const handleSortClose = (option) => {
    setSortAnchorEl(null);
    if (option && typeof option === 'string') {
      setSortBy(option);
      setCurrentPage(1);
    }
  };

  // Interactions State modifiers
  const handleFavoriteToggle = (id) => {
    const isFav = favorites.includes(id);
    const updatedFavs = isFav ? favorites.filter(favId => favId !== id) : [...favorites, id];
    setFavorites(updatedFavs);

    const productName = products.find(p => p.id === id)?.name || 'Product';
    setSnackbar({
      open: true,
      message: isFav ? `Removed ${productName} from favorites` : `Added ${productName} to favorites!`,
      severity: 'info'
    });
  };

  const handleAddToCart = (id) => {
    setCartCount(prev => prev + 1);
    const productName = products.find(p => p.id === id)?.name || 'Product';
    setSnackbar({
      open: true,
      message: `Added ${productName} to your cart!`,
      severity: 'success'
    });
  };

  const handleCategoryChange = (category) => {
    setSelectedCategories(prev => {
      const next = prev.includes(category)
        ? prev.filter(c => c !== category)
        : [...prev, category];
      setCurrentPage(1);
      return next;
    });
  };

  const handlePriceRangeChange = (range) => {
    setPriceRange(range);
    setCurrentPage(1);
  };

  const handleRatingChange = (rating) => {
    setSelectedRating(rating);
    setCurrentPage(1);
  };

  const handleResetFilters = () => {
    setSelectedCategories([]);
    setPriceRange([0, 2000]);
    setSelectedRating(null);
    setSearchVal('');
    setSortBy('Newest Arrivals');
    setCurrentPage(1);
    setSnackbar({
      open: true,
      message: 'All filters have been reset.',
      severity: 'info'
    });
  };

  const handlePageChange = (event, value) => {
    setCurrentPage(value);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Search input change handler
  const handleSearchChange = (val) => {
    setSearchVal(val);
    setCurrentPage(1);
  };

  // Filtered & Sorted Products calculation
  const filteredAndSortedProducts = useMemo(() => {
    // 1. Filter
    let result = products.map(product => ({
      ...product,
      isFavorite: favorites.includes(product.id)
    }));

    if (selectedCategories.length > 0) {
      result = result.filter(p => selectedCategories.includes(p.category));
    }

    result = result.filter(p => p.price >= priceRange[0] && p.price <= priceRange[1]);

    if (selectedRating !== null) {
      result = result.filter(p => p.rating >= selectedRating);
    }

    if (searchVal.trim() !== '') {
      const query = searchVal.toLowerCase();
      result = result.filter(p => 
        p.name.toLowerCase().includes(query) || 
        p.description.toLowerCase().includes(query)
      );
    }

    // 2. Sort
    if (sortBy === 'Newest Arrivals') {
      result.sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0));
    } else if (sortBy === 'Price: Low to High') {
      result.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'Price: High to Low') {
      result.sort((a, b) => b.price - a.price);
    } else if (sortBy === 'Customer Rating') {
      result.sort((a, b) => b.rating - a.rating);
    }

    return result;
  }, [products, selectedCategories, priceRange, selectedRating, searchVal, sortBy, favorites]);

  // Pagination calculation
  const ITEMS_PER_PAGE = 6;
  const totalPages = Math.ceil(filteredAndSortedProducts.length / ITEMS_PER_PAGE);

  const paginatedProducts = useMemo(() => {
    const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
    return filteredAndSortedProducts.slice(startIndex, startIndex + ITEMS_PER_PAGE);
  }, [filteredAndSortedProducts, currentPage]);

  const displayedRangeText = useMemo(() => {
    if (filteredAndSortedProducts.length === 0) return 'Showing 0 products';
    const start = (currentPage - 1) * ITEMS_PER_PAGE + 1;
    const end = Math.min(currentPage * ITEMS_PER_PAGE, filteredAndSortedProducts.length);
    return `Showing ${start}-${end} of ${filteredAndSortedProducts.length} products`;
  }, [filteredAndSortedProducts, currentPage]);

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh', backgroundColor: '#faf9f9' }}>
      {/* Navigation Header */}
      <Header
        searchVal={searchVal}
        onSearchChange={handleSearchChange}
        cartCount={cartCount}
        onCartClick={() => setSnackbar({ open: true, message: `Your cart has ${cartCount} items. Proceeding to checkout...`, severity: 'success' })}
      />

      {/* Main Content Area */}
      <Box sx={{ display: 'flex', justifyContent: 'center', width: '100%', pt: '80px', pb: '32px' }}>
        <Box 
          sx={{ 
            width: '100%', 
            maxWidth: '1280px', 
            px: '24px',
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', md: 'repeat(12, 1fr)' },
            gap: '24px',
            boxSizing: 'border-box'
          }}
        >
          {/* Left Column: Sidebar Filters */}
          <Box sx={{ gridColumn: { xs: 'span 12', md: 'span 3' } }}>
            <SidebarFilter
              selectedCategories={selectedCategories}
              onCategoryChange={handleCategoryChange}
              priceRange={priceRange}
              onPriceRangeChange={handlePriceRangeChange}
              selectedRating={selectedRating}
              onRatingChange={handleRatingChange}
              onResetFilters={handleResetFilters}
            />
          </Box>

          {/* Right Column: Grid and Pagination */}
          <Box sx={{ gridColumn: { xs: 'span 12', md: 'span 9' }, display: 'flex', flexDirection: 'column', gap: '24px' }}>
            
            {/* Header section of products grid */}
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '12px' }}>
              <Box>
                <Typography 
                  variant="h2" 
                  sx={{ 
                    fontSize: '24px', 
                    fontWeight: 700, 
                    lineHeight: '32px', 
                    color: '#1a1c1c',
                    fontFamily: 'Roboto' 
                  }}
                >
                  Premium Electronics
                </Typography>
                <Typography 
                  sx={{ 
                    fontSize: '14px', 
                    color: '#454652', 
                    lineHeight: '20px', 
                    fontFamily: 'Roboto' 
                  }}
                >
                  {displayedRangeText}
                </Typography>
              </Box>

              {/* Sorting option select */}
              <Box sx={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Typography sx={{ fontSize: '12px', color: '#757684', fontFamily: 'Roboto' }}>
                  Sort by:
                </Typography>
                <Button
                  onClick={handleSortClick}
                  endIcon={<KeyboardArrowDownIcon />}
                  sx={{
                    textTransform: 'none',
                    fontWeight: 500,
                    fontSize: '14px',
                    lineHeight: '22px',
                    color: theme.palette.primary.main,
                    fontFamily: 'Roboto',
                    padding: '8px 0px 8px 12px',
                    minWidth: 'auto',
                    '&:hover': {
                      backgroundColor: 'transparent',
                      opacity: 0.8,
                    }
                  }}
                >
                  {sortBy}
                </Button>
                <Menu
                  anchorEl={sortAnchorEl}
                  open={Boolean(sortAnchorEl)}
                  onClose={() => handleSortClose(null)}
                  elevation={3}
                  sx={{
                    '& .MuiPaper-root': {
                      borderRadius: '4px',
                      mt: '4px',
                    }
                  }}
                >
                  <MenuItem onClick={() => handleSortClose('Newest Arrivals')} selected={sortBy === 'Newest Arrivals'}>
                    Newest Arrivals
                  </MenuItem>
                  <MenuItem onClick={() => handleSortClose('Price: Low to High')} selected={sortBy === 'Price: Low to High'}>
                    Price: Low to High
                  </MenuItem>
                  <MenuItem onClick={() => handleSortClose('Price: High to Low')} selected={sortBy === 'Price: High to Low'}>
                    Price: High to Low
                  </MenuItem>
                  <MenuItem onClick={() => handleSortClose('Customer Rating')} selected={sortBy === 'Customer Rating'}>
                    Customer Rating
                  </MenuItem>
                </Menu>
              </Box>
            </Box>

            {/* Grid of Product Cards */}
            <Box sx={{ minHeight: '400px', display: 'flex' }}>
              <ProductGrid
                products={paginatedProducts}
                onFavoriteToggle={handleFavoriteToggle}
                onAddToCart={handleAddToCart}
              />
            </Box>

            {/* Pagination Controls */}
            {totalPages > 1 && (
              <Pagination
                page={currentPage}
                count={totalPages}
                onChange={handlePageChange}
              />
            )}
          </Box>
        </Box>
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
