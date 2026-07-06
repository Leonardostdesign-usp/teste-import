import React, { useState, useMemo } from 'react';
import { Box, Typography, Menu, MenuItem, Button, useTheme } from '@mui/material';
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
import SidebarFilter from '../../components/Filters/SidebarFilter.jsx';
import ProductGrid from '../../components/ProductGrid/ProductGrid.jsx';
import Pagination from '../../components/Pagination/Pagination.jsx';
import { MOCK_PRODUCTS } from '../../constants/products.js';

export default function Catalog({ searchVal, onAddToCart }) {
  const theme = useTheme();

  // State Management
  const [products] = useState(MOCK_PRODUCTS);
  const [selectedCategories, setSelectedCategories] = useState(['Headphones']);
  const [priceRange, setPriceRange] = useState([0, 2000]);
  const [selectedRating, setSelectedRating] = useState(4);

  const [currentPage, setCurrentPage] = useState(1);
  const [sortBy, setSortBy] = useState('Price: Low to High');
  const [sortAnchorEl, setSortAnchorEl] = useState(null);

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
    setSortBy('Price: Low to High');
    setCurrentPage(1);
  };

  const handlePageChange = (event, value) => {
    setCurrentPage(value);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Filtered & Sorted Products calculation
  const filteredAndSortedProducts = useMemo(() => {
    let result = [...products];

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

    if (sortBy === 'Price: Low to High') {
      result.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'Price: High to Low') {
      result.sort((a, b) => b.price - a.price);
    } else if (sortBy === 'Customer Rating') {
      result.sort((a, b) => b.rating - a.rating);
    }

    return result;
  }, [products, selectedCategories, priceRange, selectedRating, searchVal, sortBy]);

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
                  color: theme.palette.text.primary,
                  fontFamily: 'Roboto'
                }}
              >
                Premium Electronics
              </Typography>
              <Typography
                sx={{
                  fontSize: '14px',
                  color: theme.palette.text.secondary,
                  lineHeight: '20px',
                  fontFamily: 'Roboto'
                }}
              >
                {displayedRangeText}
              </Typography>
            </Box>

            {/* Sorting option select */}
            <Box sx={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Typography sx={{ fontSize: '12px', color: theme.palette.text.muted, fontFamily: 'Roboto' }}>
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
                  color: theme.palette.action.primary,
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
              onAddToCart={onAddToCart}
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
  );
}
