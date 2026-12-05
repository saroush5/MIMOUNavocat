import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';

/** Titre de section bordeaux suivi d'un trait qui occupe la largeur restante. */
function SectionTitle({ children, component = 'h2', sx }) {
  return (
    <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2, ...sx }}>
      <Typography
        variant="h4"
        component={component}
        color="primary"
        sx={{ flexShrink: 0, fontWeight: 700 }}
      >
        {children}
      </Typography>
      <Box aria-hidden sx={{ flex: 1, height: 2, bgcolor: 'primary.main', borderRadius: 1 }} />
    </Box>
  );
}

export default SectionTitle;
