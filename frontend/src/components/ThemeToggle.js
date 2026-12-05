import { useColorScheme } from '@mui/material/styles';
import IconButton from '@mui/material/IconButton';
import Tooltip from '@mui/material/Tooltip';
import DarkModeIcon from '@mui/icons-material/DarkMode';
import LightModeIcon from '@mui/icons-material/LightMode';

/** Bouton clair / sombre. Le choix est mémorisé par MUI (localStorage). */
function ThemeToggle() {
  const { mode, systemMode, setMode } = useColorScheme();

  // mode vaut undefined au tout premier rendu : on réserve la place sans rien afficher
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
