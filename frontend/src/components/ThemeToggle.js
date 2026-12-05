import { useColorScheme } from '@mui/material/styles';
import IconButton from '@mui/material/IconButton';
import Tooltip from '@mui/material/Tooltip';
import DarkModeIcon from '@mui/icons-material/DarkMode';
import LightModeIcon from '@mui/icons-material/LightMode';

function ThemeToggle() {
  const { mode, systemMode, setMode } = useColorScheme();

  if (!mode) {
    return <IconButton color="inherit" disabled aria-hidden sx={{ visibility: 'hidden' }} />;
  }

  const sombre = (mode === 'system' ? systemMode : mode) === 'dark';
  const libelle = sombre ? 'Passer en mode clair' : 'Passer en mode sombre';

  return (
    <Tooltip title={libelle}>
      <IconButton
        color="inherit"
        aria-label={libelle}
        onClick={() => setMode(sombre ? 'light' : 'dark')}
      >
        {sombre ? <LightModeIcon /> : <DarkModeIcon />}
      </IconButton>
    </Tooltip>
  );
}

export default ThemeToggle;
