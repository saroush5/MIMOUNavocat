import React from 'react';
import { createRoot } from 'react-dom/client';
import { ThemeProvider } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import GlobalStyles from '@mui/material/GlobalStyles';
import theme from './theme';
import App from './App';

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <ThemeProvider theme={theme}>
      <CssBaseline />
      {/* Masque le badge « Powered by Netlify » ajouté automatiquement par l'hébergeur */}
      <GlobalStyles styles={{ '#nl-badge-frame': { display: 'none !important' } }} />
      <App />
    </ThemeProvider>
  </React.StrictMode>,
);
