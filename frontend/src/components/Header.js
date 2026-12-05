import { Link as RouterLink } from 'react-router-dom';
import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import MenuIcon from '@mui/icons-material/Menu';
import BalanceIcon from '@mui/icons-material/Balance';
import cabinet from '../data/cabinet';
import ThemeToggle from './ThemeToggle';

function Header({ onMenuClick }) {
  return (
    <AppBar position="sticky" elevation={0}>
      <Toolbar sx={{ minHeight: { xs: 64, md: 88 }, gap: 1 }}>
        <IconButton
          color="inherit"
          edge="start"
          aria-label="Ouvrir le menu"
          onClick={onMenuClick}
          sx={{ display: { md: 'none' } }}
        >
          <MenuIcon />
        </IconButton>
        {/* Sur ordinateur, remplace le bouton menu pour équilibrer le bouton de thème */}
        <Box sx={{ width: 40, display: { xs: 'none', md: 'block' } }} />

        <Box
          component={RouterLink}
          to="/"
          sx={{
            flex: 1,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            color: 'inherit',
            textDecoration: 'none',
            textAlign: 'center',
          }}
        >
          <Typography
            component="p"
            variant="h4"
            sx={{
              fontWeight: 700,
              fontSize: { xs: '1.15rem', sm: '1.6rem', md: '2.1rem' },
              display: 'flex',
              alignItems: 'center',
              gap: 1.5,
            }}
          >
            <BalanceIcon sx={{ display: { xs: 'none', sm: 'inline-block' } }} />
            {cabinet.nom}, Avocat
            <BalanceIcon sx={{ display: { xs: 'none', sm: 'inline-block' } }} />
          </Typography>
          <Typography
            variant="subtitle1"
            sx={{ opacity: 0.9, display: { xs: 'none', sm: 'block' } }}
          >
            {[...cabinet.specialites, ...cabinet.domaines].join(' · ')}
          </Typography>
        </Box>

        {/* À droite, symétrique au bouton menu pour garder le titre centré */}
        <Box sx={{ width: 40, display: 'flex', justifyContent: 'flex-end' }}>
          <ThemeToggle />
        </Box>
      </Toolbar>
    </AppBar>
  );
}

export default Header;
