import React from 'react';
import { Box, Pagination as MuiPagination } from '@mui/material';

export default function Pagination({ page, count, onChange }) {
  return (
    <Box 
      sx={{ 
        display: 'flex', 
        justifyContent: 'center', 
        pt: '40px',
        pb: '8px',
        width: '100%'
      }}
    >
      <MuiPagination
        count={count}
        page={page}
        onChange={onChange}
        variant="outlined"
        shape="rounded"
        size="large"
        showFirstButton={false}
        showLastButton={false}
      />
    </Box>
  );
}
