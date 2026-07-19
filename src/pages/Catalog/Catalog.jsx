import React, { useState, useMemo } from 'react';
import { Box, Typography, Menu, MenuItem, Button, Slider, useTheme } from '@mui/material';
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
import SidebarFilter from '../../components/Filters/SidebarFilter.jsx';
import ProductGrid from '../../components/ProductGrid/ProductGrid.jsx';
import { MOCK_PRODUCTS } from '../../constants/products.js';
import Ad from '../../components/Ad/Ad.jsx'

export default function Catalog({ searchVal, onAddToCart }) {
  const theme = useTheme();

  // State Management
  const [products, setProducts] = useState(MOCK_PRODUCTS); //Prepara para futuras adições de produtos, mesmo que não tenha agora
  const [selectedCategories, setSelectedCategories] = useState(['Tecnologia']);
  const [priceRange, setPriceRange] = useState([0, 1000000]);
  const [selectedRating, setSelectedRating] = useState(4);

  const [currentPage, setCurrentPage] = useState(1);
  const [sortBy, setSortBy] = useState('Baixo pra alto');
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
    setPriceRange([0, 1000000]);
    setSelectedRating(null);
    setSortBy('Baixo pra alto');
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

    if (sortBy === 'Baixo pra alto') {
      result.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'Alto pra baixo') {
      result.sort((a, b) => b.price - a.price);
    } else if (sortBy === 'Rank') {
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
    if (filteredAndSortedProducts.length === 0) return '0 produtos';
    const start = (currentPage - 1) * ITEMS_PER_PAGE + 1;
    const end = Math.min(currentPage * ITEMS_PER_PAGE, filteredAndSortedProducts.length);
    return `${start}-${end} de ${filteredAndSortedProducts.length} produtos`;
  }, [filteredAndSortedProducts, currentPage]);

  return (
    <Box sx={{ display: 'flex', justifyContent: 'center', width: '100%', pt: '48px', pb: '48px' }}>
      <Box sx={{ gap: '32px', display: 'flex', flexDirection: 'column', width: '100%', maxWidth: '1280px' }}> {/*Para anúncio*/}
        {/* Anúncio Tigrinho */}
        <Box sx={{ width: '100%', px: '24px', alignSelf: 'center', boxSizing: 'border-box' }}>
          <Ad adId={'ad4'} height={"300px"} />
        </Box>

        <Box //Grid
          sx={{
            width: '100%',
            maxWidth: '1280px',
            px: '24px',
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', md: 'repeat(12, 1fr)' }, //Usa sistema de breakpoints do MUI
            gap: '24px',
            boxSizing: 'border-box'
          }}
        >

          {/* Filtros */}
          <Box sx={{ gridColumn: { xs: 'span 12', md: 'span 3' }, display: 'flex', flexDirection: 'column', gap: '32px' }}>
            <SidebarFilter
              selectedCategories={selectedCategories}
              onCategoryChange={handleCategoryChange}
              priceRange={priceRange}
              onPriceRangeChange={handlePriceRangeChange}
              selectedRating={selectedRating}
              onRatingChange={handleRatingChange}
              onResetFilters={handleResetFilters}
            />

            {/* Anúncio Bet Nacional */}
            <Ad adId={'ad2'} height={"auto"} />
          </Box>

          {/* Produtos e Paginação */}
          <Box sx={{ gridColumn: { xs: 'span 12', md: 'span 9' }, display: 'flex', flexDirection: 'column', gap: '24px' }}>

            {/* Título do grid */}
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
                  Melhores eletrônicos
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
                  <MenuItem onClick={() => handleSortClose('Baixo pra alto')} selected={sortBy === 'Baixo pra alto'}>
                    Alto pra baixo
                  </MenuItem>
                  <MenuItem onClick={() => handleSortClose('Alto pra baixo')} selected={sortBy === 'Alto pra baixo'}>
                    Baixo pra alto
                  </MenuItem>
                  <MenuItem onClick={() => handleSortClose('Rank')} selected={sortBy === 'Rank'}>
                    Rank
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

            <Ad adId={'ad1'} height={"300px"} />

            {/* Pagination Controls */}
            {totalPages > 1 && (
              <Box sx={{ width: '100%', display: 'flex', justifyContent: 'center' }}>
                <Slider
                  value={currentPage}
                  min={1}
                  max={totalPages}
                  step={1}
                  onChange={(_, v) => handlePageChange(null, v)}
                  sx={{
                    width: '50%'
                  }}
                />
              </Box>
            )}
          </Box>
        </Box>
        {/*<Box sx={{ width: '100%', px: '24px', alignSelf: 'center', boxSizing: 'border-box' }}>
          <Ad adId={'ad1'} height={"300px"} />
        </Box>*/}
      </Box>
    </Box>
  );
}
