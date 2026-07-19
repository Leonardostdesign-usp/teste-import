import { createTheme } from '@mui/material/styles';
import { semanticTokens } from './semantic.js';
import { typography } from './typography.js';

const theme = createTheme({
  palette: { //Dá pra eu trocar tudo aqui pelos primitives e foda-se
    primary: {
      main: semanticTokens.action.primary,
      //contrastText: semanticTokens.text.inverse,
    },
    background: {
      default: semanticTokens.background.default,
      paper: semanticTokens.background.surface,
      subtle: semanticTokens.background.subtle,
      disabled: semanticTokens.background.disabled,
      highlight: semanticTokens.background.highlight,
      footer: semanticTokens.background.footer,
      darkMode: semanticTokens.background.darkMode,
    },
    border: {
      subtle: semanticTokens.border.subtle,
      default: semanticTokens.border.default,
      strong: semanticTokens.border.strong,
    },
    text: {
      primary: semanticTokens.text.primary,
      secondary: semanticTokens.text.secondary,
      muted: semanticTokens.text.muted,
      inverse: semanticTokens.text.inverse,
      promotion: semanticTokens.text.promotion,
      danger: semanticTokens.text.promotion,
    },
    action: {
      primary: semanticTokens.action.primary,
      primaryHover: semanticTokens.action.primaryHover,
      primaryPressed: semanticTokens.action.primaryPressed,
      secondary: semanticTokens.action.secondary,
      secondaryHover: semanticTokens.action.secondaryHover,
    },
    divider: semanticTokens.border.default,
  },
  typography: {
    fontFamily: typography.fontFamily,
    h2: typography.h2,
    h3: typography.h3,
    subtitle1: typography.subtitle1,
    body1: typography.body1,
    body2: typography.body2,
    button: typography.button,
  },
  shape: {
    borderRadius: 4,
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 2,
          padding: '8px 16px',
          boxShadow: 'none',
          '&:hover': {
            boxShadow: 'none',
          },
        },
        containedPrimary: {
          backgroundColor: semanticTokens.action.primary,
          '&:hover': {
            backgroundColor: semanticTokens.action.primaryHover,
          },
          '&:active': {
            backgroundColor: semanticTokens.action.primaryPressed,
          },
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 4,
          boxShadow: '0px 2px 1px -1px rgba(0,0,0,0.2), 0px 1px 1px 0px rgba(0,0,0,0.14), 0px 1px 3px 0px rgba(0,0,0,0.12)',
          backgroundColor: semanticTokens.background.surface,
        },
      },
    },
    MuiCheckbox: {
      styleOverrides: {
        root: {
          padding: 0,
          color: '#757684',
          borderRadius: 2,
          '&.Mui-checked': {
            color: semanticTokens.action.primary,
          },
        },
      },
    },
    MuiRadio: {
      styleOverrides: {
        root: {
          padding: 0,
          color: '#6b7280',
          '&.Mui-checked': {
            color: semanticTokens.action.primary,
          },
        },
      },
    },
    MuiSlider: {
      styleOverrides: {
        root: {
          color: semanticTokens.action.primary,
          height: 4,
          padding: '13px 0',
        },
        thumb: {
          height: 16,
          width: 16,
          backgroundColor: semanticTokens.action.primary,
          border: '2px solid currentColor',
          '&:focus, &:hover, &.Mui-active, &.Mui-focusVisible': {
            boxShadow: 'inherit',
          },
        },
        track: {
          height: 4,
          borderRadius: 4,
        },
        rail: {
          height: 4,
          borderRadius: 4,
          backgroundColor: '#e3e2e2',
          opacity: 1,
        },
      },
    },
    MuiPaginationItem: {
      styleOverrides: {
        root: {
          borderRadius: 2,
          border: '1px solid #757684',
          margin: '0 4px',
          width: 40,
          height: 40,
          fontSize: '16px',
          fontWeight: 400,
          color: semanticTokens.text.primary,
          '&.Mui-selected': {
            backgroundColor: semanticTokens.action.primary,
            color: semanticTokens.text.inverse,
            fontWeight: 700,
            border: 'none',
            '&:hover': {
              backgroundColor: semanticTokens.action.primaryHover,
            },
          },
          '&.Mui-disabled': {
            opacity: 0.3,
            border: '1px solid #757684',
          },
        },
      },
    },
  },
});

export default theme;
