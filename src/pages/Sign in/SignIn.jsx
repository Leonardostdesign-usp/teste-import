import React from 'react';
import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { Box, useTheme } from '@mui/material';
import RegisterCard from '../../components/RegisterCard/RegisterCard.jsx';
import Ad from '../../components/Ad/Ad.jsx';

export default function SignIn({ setCartItems }) {
    const location = useLocation(); // Para retornar ao topo quando entrar na página

    useEffect(() => {
        if (location.pathname === '/signin') {
            window.scrollTo(0, 0);
        }
    }, [location]);

    return (
        <Box sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', md: 'repeat(12, 1fr)' },
            gap: '24px',
            width: '100%',
            maxWidth: '1280px',
            alignSelf: 'center',
            p: '24px',
            boxSizing: 'border-box',
            height: '100%',
        }}>

            <RegisterCard setCartItems={setCartItems} />
            <Ad
                adId={'ad3'}
                height={'100%'}
                sx={{
                    gridColumn: { xs: 'span 12', md: 'span 8' }
                }}
            />

        </Box>
    );
}
