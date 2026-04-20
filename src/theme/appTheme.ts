import { createTheme } from '@mui/material/styles';

declare module '@mui/material/styles' {
  interface Palette {
    glass: {
      main: string;
      border: string;
    };
  }
  interface PaletteOptions {
    glass?: {
      main: string;
      border: string;
    };
  }
}

export const appTheme = createTheme({
  palette: {
    mode: 'dark',
    primary: {
      main: '#2dd4bf',
      light: '#5eead4',
      dark: '#0d9488',
      contrastText: '#042f2e',
    },
    secondary: {
      main: '#f59e0b',
      light: '#fbbf24',
      dark: '#d97706',
      contrastText: '#1c1917',
    },
    background: {
      default: '#070a12',
      paper: 'rgba(18, 24, 38, 0.72)',
    },
    text: {
      primary: '#f1f5f9',
      secondary: '#94a3b8',
    },
    divider: 'rgba(148, 163, 184, 0.14)',
    glass: {
      main: 'rgba(15, 23, 42, 0.55)',
      border: 'rgba(148, 163, 184, 0.22)',
    },
  },
  shape: {
    borderRadius: 14,
  },
  typography: {
    fontFamily: '"Plus Jakarta Sans", "Roboto", "Helvetica", "Arial", sans-serif',
    h1: {
      fontFamily: '"Syne", "Plus Jakarta Sans", sans-serif',
      fontWeight: 800,
      letterSpacing: '-0.03em',
      lineHeight: 1.1,
    },
    h2: {
      fontFamily: '"Syne", "Plus Jakarta Sans", sans-serif',
      fontWeight: 800,
      letterSpacing: '-0.02em',
    },
    h3: {
      fontFamily: '"Syne", "Plus Jakarta Sans", sans-serif',
      fontWeight: 700,
    },
    h4: {
      fontWeight: 700,
    },
    h5: {
      fontWeight: 600,
    },
    h6: {
      fontWeight: 600,
    },
    button: {
      textTransform: 'none',
      fontWeight: 600,
      letterSpacing: '0.02em',
    },
  },
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        body: {
          backgroundColor: '#070a12',
          backgroundImage: [
            'radial-gradient(ellipse 120% 90% at 50% -25%, rgba(45, 212, 191, 0.2), transparent 55%)',
            'radial-gradient(ellipse 70% 50% at 100% 20%, rgba(139, 92, 246, 0.14), transparent 50%)',
            'radial-gradient(ellipse 55% 45% at 0% 85%, rgba(245, 158, 11, 0.1), transparent 45%)',
            'radial-gradient(ellipse 50% 35% at 80% 90%, rgba(56, 189, 248, 0.08), transparent 40%)',
          ].join(', '),
          backgroundAttachment: 'fixed',
          backgroundRepeat: 'no-repeat',
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          backgroundImage: 'none',
        },
      },
    },
    MuiButton: {
      defaultProps: {
        disableElevation: true,
      },
      styleOverrides: {
        root: {
          borderRadius: 12,
          paddingInline: 22,
        },
        containedPrimary: {
          background: 'linear-gradient(135deg, #14b8a6 0%, #0d9488 55%, #0f766e 100%)',
          '&:hover': {
            background: 'linear-gradient(135deg, #2dd4bf 0%, #14b8a6 50%, #0d9488 100%)',
          },
        },
      },
    },
    MuiAppBar: {
      styleOverrides: {
        root: {
          background: 'linear-gradient(90deg, rgba(7,10,18,0.92) 0%, rgba(15,23,42,0.88) 45%, rgba(15,23,42,0.72) 100%)',
          backdropFilter: 'blur(16px)',
          borderBottom: '1px solid rgba(148, 163, 184, 0.12)',
          boxShadow: '0 8px 32px rgba(0,0,0,0.35)',
        },
      },
    },
  },
});
