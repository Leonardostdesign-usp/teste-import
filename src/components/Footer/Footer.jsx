import React from 'react';
import { Box, Typography, Link, useTheme } from '@mui/material';
import LanguageIcon from '@mui/icons-material/Language';
import ShareIcon from '@mui/icons-material/Share';
import RssFeedIcon from '@mui/icons-material/RssFeed';
import { styled } from '@mui/material/styles';

const FooterLink = styled(Link)(({ theme }) => ({
  color: theme.palette.text.secondary,
  fontSize: '12px',
  lineHeight: '16px',
  fontFamily: 'Roboto',
  fontWeight: 400,
  letterSpacing: '0.4px',
  textDecoration: 'none',
  cursor: 'pointer',
  transition: 'color 0.2s ease-in-out',
  '&:hover': {
    color: theme.palette.primary.main,
  },
}));

const SocialIconButton = styled(Box)(({ theme }) => ({
  color: theme.palette.text.secondary,
  cursor: 'pointer',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  transition: 'color 0.2s ease-in-out, transform 0.2s ease-in-out',
  '&:hover': {
    color: theme.palette.primary.main,
    transform: 'scale(1.1)',
  },
}));

export default function Footer() {
  const theme = useTheme();

  return (
    <Box
      component="footer"
      sx={{
        width: '100%',
        backgroundColor: theme.palette.background.footer,
        borderTop: `1px solid ${theme.palette.divider}`,
        padding: '33px 24px 32px 24px',
        boxSizing: 'border-box',
        display: 'flex',
        justifyContent: 'center',
        mt: 'auto',
      }}
    >
      <Box
        sx={{
          width: '100%',
          maxWidth: '1280px',
          display: 'flex',
          flexDirection: { xs: 'column', md: 'row' },
          gap: { xs: '24px', md: '0px' },
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        {/* Lado esquerdo: Marca e Copyright */}
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: '4px', alignItems: { xs: 'center', md: 'flex-start' } }}>
          <Typography
            sx={{
              fontWeight: 700,
              fontSize: '16px',
              lineHeight: '28px',
              color: theme.palette.text.primary,
              fontFamily: 'Roboto',
              letterSpacing: '0.15px',
            }}
          >
            ShopStream
          </Typography>
          <Typography
            sx={{
              fontWeight: 400,
              fontSize: '12px',
              lineHeight: '16px',
              color: theme.palette.text.secondary,
              fontFamily: 'Roboto',
              letterSpacing: '0.4px',
            }}
          >
            © 2024 ShopStream. Todos os direitos reservados.
          </Typography>
        </Box>

        {/* Centro: Links legais */}
        <Box
          sx={{
            display: 'flex',
            gap: { xs: '16px', sm: '24px' },
            flexWrap: 'wrap',
            justifyContent: 'center',
            alignItems: 'center',
          }}
        >
          <FooterLink>Política de Privacidade</FooterLink>
          <FooterLink>Termos de Serviço</FooterLink>
          <FooterLink>Suporte</FooterLink>
          <FooterLink>Contato</FooterLink>
        </Box>

        {/* Lado direito: Ícones de redes sociais */}
        <Box sx={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
          <SocialIconButton>
            <LanguageIcon sx={{ fontSize: '20px' }} />
          </SocialIconButton>
          <SocialIconButton>
            <ShareIcon sx={{ fontSize: '18px' }} />
          </SocialIconButton>
          <SocialIconButton>
            <RssFeedIcon sx={{ fontSize: '17px' }} />
          </SocialIconButton>
        </Box>
      </Box>
    </Box>
  );
}
