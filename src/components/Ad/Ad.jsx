import React from 'react';
import { Box, styled } from '@mui/material';
import { MOCK_ADS } from '../../constants/ads';

const ads = MOCK_ADS;

const AdArea = styled(Box)(({ theme }) => ({
    position: 'relative',
    backgroundColor: theme.palette.background.subtle,
    width: '100%',
    borderRadius: '4px',
    overflow: 'hidden',
    display: 'flex',
    alignSelf: 'center',
}));

export default function Ad({ adId, height, sx, imgSx }) {
    const ad = ads.find(ad => ad.id === adId);
    if (!ad) return null;

    return (
        <AdArea sx={{ height: height, ...sx }}>
            <img
                src={ad.image}
                alt=""
                style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    ...imgSx
                }}
            />
        </AdArea>
    );
}