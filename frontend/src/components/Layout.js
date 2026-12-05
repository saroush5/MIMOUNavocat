import { useEffect, useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Drawer from '@mui/material/Drawer';
import Paper from '@mui/material/Paper';
import Header from './Header';
import Navigation from './Navigation';
import Footer from './Footer';
import Seo from './Seo';

function Layout() {
  const [menuOuvert, setMenuOuvert] = useState(false);
  const { pathname } = useLocation();

  // Revenir en haut de page à chaque changement de page
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <Box sx={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Seo />
      <Header onMenuClick={() => setMenuOuvert(true)} />

      <Container maxWidth="lg" sx={{ flex: 1, py: { xs: 3, md: 5 } }}>
        <Box sx={{ display: 'flex', gap: 4, alignItems: 'flex-start' }}>
          <Paper
            variant="outlined"
            sx={{
              display: { xs: 'none', md: 'block' },
              width: 230,
              flexShrink: 0,
              position: 'sticky',
              top: 120,
            }}
          >
            <Navigation />
          </Paper>

          <Box component="main" sx={{ flex: 1, minWidth: 0 }}>
            <Outlet />
          </Box>
        </Box>
      </Container>

      <Footer />

      <Drawer
        open={menuOuvert}
        onClose={() => setMenuOuvert(false)}
        sx={{ display: { md: 'none' } }}
        slotProps={{ paper: { sx: { width: 260, pt: 2 } } }}
      >
        <Navigation onNavigate={() => setMenuOuvert(false)} />
      </Drawer>
    </Box>
  );
}

export default Layout;
