import { createTheme, responsiveFontSizes } from '@mui/material/styles';

// Couleurs de la marque, identiques dans les deux modes (bandeau, pied de page, encart d'accueil)
const brand = {
  bordeaux: '#7b1e2b',
  bordeauxFonce: '#4a0f19',
  noir: '#121212',
};

let theme = createTheme({
  // Variables CSS + classe sur <html> : le changement de mode est instantané et sans flash
  cssVariables: { colorSchemeSelector: 'class' },
  colorSchemes: {
    light: {
      palette: {
        brand,
        primary: {
          main: brand.bordeaux,
          dark: '#5a1520',
          light: '#f4e6e8',
          contrastText: '#ffffff',
        },
        secondary: {
          main: '#1a1a1a',
          contrastText: '#ffffff',
        },
        background: {
          default: '#faf7f7',
          paper: '#ffffff',
        },
        text: {
          primary: '#1a1a1a',
          secondary: '#5b4b4e',
        },
        divider: 'rgba(123, 30, 43, 0.16)',
      },
    },
    dark: {
      palette: {
        brand,
        primary: {
          main: '#d4707c',
          dark: '#b14d5a',
          light: '#3a1a20',
          contrastText: '#1a0a0d',
        },
        secondary: {
          main: '#e8e2e3',
          contrastText: '#121212',
        },
        background: {
          default: '#0e0c0d',
          paper: '#1a1617',
        },
        text: {
          primary: '#f2eced',
          secondary: '#b9aaad',
        },
        divider: 'rgba(212, 112, 124, 0.2)',
      },
    },
  },
  shape: {
    borderRadius: 10,
  },
  typography: {
    fontFamily:
      "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif",
    h1: { fontWeight: 700 },
    h2: { fontWeight: 700 },
    h3: { fontWeight: 700 },
    button: { textTransform: 'none', fontWeight: 600 },
  },
  components: {
    MuiAppBar: {
      styleOverrides: {
        root: {
          backgroundColor: brand.noir,
          backgroundImage: 'none',
          color: '#ffffff',
          borderBottom: `4px solid ${brand.bordeaux}`,
        },
      },
    },
    MuiButton: {
      defaultProps: { disableElevation: true },
    },
    MuiCard: {
      defaultProps: { variant: 'outlined' },
    },
    MuiLink: {
      defaultProps: { underline: 'hover' },
    },
  },
});

theme = responsiveFontSizes(theme);

export default theme;
