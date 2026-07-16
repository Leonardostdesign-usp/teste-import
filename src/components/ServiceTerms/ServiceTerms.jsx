import React, { useState, useEffect, useRef } from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Typography,
  Box,
  IconButton,
  useTheme
} from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';

export default function ServiceTerms({ open, onClose, onAccept }) {
  const theme = useTheme();
  const [hasRead, setHasRead] = useState(false);
  const contentRef = useRef(null);

  // Reset progress when modal opens
  useEffect(() => {
    if (open) {
      setHasRead(false);
      // Wait for Dialog to render, then check if content is scrollable.
      // If the content is somehow already fully visible, allow acceptance immediately.
      setTimeout(() => {
        if (contentRef.current) {
          const { scrollHeight, clientHeight } = contentRef.current;
          if (scrollHeight <= clientHeight) {
            setHasRead(true);
          }
        }
      }, 100);
    }
  }, [open]);

  const handleScroll = (e) => {
    const target = e.currentTarget;
    if (target) {
      const { scrollTop, scrollHeight, clientHeight } = target;
      // We allow a small error margin of 5px to avoid issues with browser zoom/subpixel rendering.
      if (scrollHeight - scrollTop <= clientHeight + 5) {
        setHasRead(true);
      }
    }
  };

  return (
    <Dialog
      open={open}
      onClose={onClose}
      scroll="paper"
      maxWidth="sm"
      fullWidth
      PaperProps={{
        sx: {
          borderRadius: '8px',
          boxShadow: '0 12px 40px rgba(0, 0, 0, 0.15)',
          background: theme.palette.background.paper,
        }
      }}
    >
      {/* Header */}
      <DialogTitle
        sx={{
          m: 0,
          p: 2,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          borderBottom: `1px solid ${theme.palette.divider}`,
          fontWeight: 700,
          fontFamily: 'Roboto',
          fontSize: '20px',
          color: theme.palette.text.primary,
        }}
      >
        Termos de Serviço
        <IconButton
          aria-label="close"
          onClick={onClose}
          sx={{
            color: theme.palette.text.secondary,
            '&:hover': {
              color: theme.palette.text.primary,
            }
          }}
        >
          <CloseIcon />
        </IconButton>
      </DialogTitle>

      {/* Content */}
      <DialogContent
        ref={contentRef}
        onScroll={handleScroll}
        dividers
        sx={{
          py: 3,
          px: 4,
          maxHeight: '350px',
          overflowY: 'auto',
          backgroundColor: '#fafafa',
          // Sleek custom scrollbar
          '&::-webkit-scrollbar': {
            width: '6px',
          },
          '&::-webkit-scrollbar-track': {
            backgroundColor: 'transparent',
          },
          '&::-webkit-scrollbar-thumb': {
            backgroundColor: 'rgba(0, 0, 0, 0.12)',
            borderRadius: '4px',
            '&:hover': {
              backgroundColor: 'rgba(0, 0, 0, 0.24)',
            },
          },
        }}
      >
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <Typography variant="subtitle1" sx={{ fontWeight: 600, color: theme.palette.text.primary }}>
            Última atualização: 16 de Julho de 2026
          </Typography>

          <Typography sx={{ fontSize: '14px', lineHeight: '24px', color: theme.palette.text.secondary }}>
            Bem-vindo ao aplicativo do Restaurante Nakamura. Ao criar uma conta e utilizar nossa plataforma de pedidos, você concorda expressamente com os Termos de Serviço abaixo descritos. Por favor, leia com atenção todas as disposições aplicáveis antes de finalizar o seu cadastro.
          </Typography>

          <Typography sx={{ fontSize: '15px', fontWeight: 600, color: theme.palette.text.primary }}>
            1. Aceitação dos Termos e Condições
          </Typography>
          <Typography sx={{ fontSize: '14px', lineHeight: '24px', color: theme.palette.text.secondary }}>
            Ao acessar ou usar nossos serviços, você confirma que leu, compreendeu e concorda em estar vinculado a estes termos. Se você não concorda com qualquer parte destes Termos de Serviço, você não terá o direito de criar uma conta ou utilizar os serviços do Restaurante Nakamura.
          </Typography>

          <Typography sx={{ fontSize: '15px', fontWeight: 600, color: theme.palette.text.primary }}>
            2. Cadastro de Usuário e Segurança
          </Typography>
          <Typography sx={{ fontSize: '14px', lineHeight: '24px', color: theme.palette.text.secondary }}>
            Para realizar pedidos, você deverá fornecer informações verídicas, completas e atualizadas. Você é o único responsável pela guarda e confidencialidade da sua senha de acesso, bem como por todas as atividades realizadas na sua conta. Caso suspeite de qualquer uso não autorizado, notifique-nos imediatamente.
          </Typography>

          <Typography sx={{ fontSize: '15px', fontWeight: 600, color: theme.palette.text.primary }}>
            3. Pedidos, Preços e Disponibilidade
          </Typography>
          <Typography sx={{ fontSize: '14px', lineHeight: '24px', color: theme.palette.text.secondary }}>
            Todos os itens apresentados no cardápio estão sujeitos à disponibilidade do estoque de ingredientes. Os preços estão expressos em Real brasileiro (R$) e estão sujeitos a alterações sem aviso prévio. Reservamo-nos o direito de recusar qualquer pedido por qualquer motivo legal aplicável.
          </Typography>

          <Typography sx={{ fontSize: '15px', fontWeight: 600, color: theme.palette.text.primary }}>
            4. Política de Cancelamento e Reembolso
          </Typography>
          <Typography sx={{ fontSize: '14px', lineHeight: '24px', color: theme.palette.text.secondary }}>
            Pedidos já em preparação na cozinha ou despachados para entrega não poderão ser cancelados ou reembolsados. Em caso de atraso injustificado ou problemas na qualidade do prato entregue, o usuário poderá entrar em contato com o suporte para receber créditos ou reembolso conforme análise técnica de cada caso.
          </Typography>

          <Typography sx={{ fontSize: '15px', fontWeight: 600, color: theme.palette.text.primary }}>
            5. Privacidade e Proteção de Dados (LGPD)
          </Typography>
          <Typography sx={{ fontSize: '14px', lineHeight: '24px', color: theme.palette.text.secondary }}>
            Coletamos e processamos seus dados pessoais de acordo com a Lei Geral de Proteção de Dados (LGPD). Seus dados de contato e endereço de entrega serão compartilhados exclusivamente para a execução do serviço e para o envio de comunicações promocionais autorizadas.
          </Typography>

          <Typography sx={{ fontSize: '15px', fontWeight: 600, color: theme.palette.text.primary }}>
            6. Limitação de Responsabilidade e Propriedade Intelectual
          </Typography>
          <Typography sx={{ fontSize: '14px', lineHeight: '24px', color: theme.palette.text.secondary }}>
            O Restaurante Nakamura não se responsabiliza por falhas de conectividade ou indisponibilidade temporária do servidor. Todo o conteúdo textual, fotográfico e de design presente no aplicativo é de nossa propriedade exclusiva e protegido pelas leis vigentes de direitos autorais.
          </Typography>
        </Box>
      </DialogContent>

      {/* Footer Actions */}
      <DialogActions
        sx={{
          p: 2,
          borderTop: `1px solid ${theme.palette.divider}`,
          justifyContent: 'space-between',
          alignItems: 'center',
          backgroundColor: theme.palette.background.paper,
        }}
      >
        <Button
          onClick={onClose}
          sx={{
            color: theme.palette.text.secondary,
            textTransform: 'none',
            fontWeight: 500,
            '&:hover': {
              backgroundColor: 'rgba(0, 0, 0, 0.04)',
            }
          }}
        >
          Cancelar
        </Button>

        {hasRead ? (
          <Button
            onClick={onAccept}
            variant="contained"
            color="primary"
            sx={{
              textTransform: 'none',
              fontWeight: 600,
              px: 3,
              borderRadius: '4px',
              boxShadow: 'none',
              animation: 'fadeIn 0.3s ease-in-out',
              '@keyframes fadeIn': {
                from: { opacity: 0, transform: 'scale(0.95)' },
                to: { opacity: 1, transform: 'scale(1)' }
              }
            }}
          >
            Aceito
          </Button>
        ) : (
          <Typography
            sx={{
              fontSize: '13px',
              color: theme.palette.text.muted,
              fontStyle: 'italic',
              pr: 2,
              animation: 'pulse 1.5s infinite ease-in-out',
              '@keyframes pulse': {
                '0%, 100%': { opacity: 0.6 },
                '50%': { opacity: 1 }
              }
            }}
          >
            Role até o final para aceitar
          </Typography>
        )}
      </DialogActions>
    </Dialog>
  );
}
