import { createTheme, responsiveFontSizes } from '@mui/material/styles';

let theme = createTheme({
  palette: {
    primary: {
      main: '#007bff',
      dark: '#0056b3',
      light: '#e7f2ff',
      contrastText: '#ffffff',
    },
    background: {
      default: '#f7faff',
      paper: '#ffffff',
    },
    text: {
      primary: '#1c2733',
      secondary: '#4a5868',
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
