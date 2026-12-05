import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Chip from '@mui/material/Chip';
import Grid from '@mui/material/Grid';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemIcon from '@mui/material/ListItemIcon';
import ListItemText from '@mui/material/ListItemText';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import PlaceIcon from '@mui/icons-material/Place';
import DirectionsBusIcon from '@mui/icons-material/DirectionsBus';
import DirectionsIcon from '@mui/icons-material/Directions';
import NavigationIcon from '@mui/icons-material/Navigation';
import SectionTitle from '../components/SectionTitle';
import cabinet, { adresseComplete } from '../data/cabinet';
import transports from '../data/transports';

function Acces() {
  return (
    <>
      <SectionTitle component="h1">Accès</SectionTitle>

      <Grid container spacing={3}>
        <Grid size={{ xs: 12, md: 6 }}>
          <Card sx={{ height: '100%' }}>
            <CardContent>
              <Stack direction="row" spacing={1} sx={{ alignItems: 'flex-start', mb: 2 }}>
                <PlaceIcon color="primary" />
                <Typography>
                  Le cabinet de Maître Dalia MIMOUN est idéalement situé au{' '}
                  <strong>{adresseComplete}</strong>.
                </Typography>
              </Stack>

              <Typography variant="h6" component="h2" gutterBottom>
                Transports en commun
              </Typography>
              <List dense disablePadding>
                {transports.map(({ ligne, couleur, texte, arrets }) => (
                  <ListItem key={ligne} disableGutters>
                    <ListItemIcon sx={{ minWidth: 92, alignItems: 'center', gap: 0.5 }}>
                      <DirectionsBusIcon fontSize="small" />
                      <Chip
                        label={ligne}
                        size="small"
                        aria-label={`Bus ${ligne}`}
                        sx={{ bgcolor: couleur, color: texte, fontWeight: 700, minWidth: 48 }}
                      />
                    </ListItemIcon>
                    <ListItemText
                      primary={`Arrêt${arrets.length > 1 ? 's' : ''} : ${arrets.join(' ou ')}`}
                    />
                  </ListItem>
                ))}
              </List>

              <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1.5} sx={{ mt: 3 }}>
                <Button
                  variant="contained"
                  startIcon={<DirectionsIcon />}
                  href={cabinet.liens.googleMaps}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Google Maps
                </Button>
                <Button
                  variant="outlined"
                  startIcon={<NavigationIcon />}
                  href={cabinet.liens.waze}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Waze
                </Button>
              </Stack>
            </CardContent>
          </Card>
        </Grid>

        <Grid size={{ xs: 12, md: 6 }}>
          <Box
            component="iframe"
            title="Plan d’accès au cabinet"
            src={cabinet.liens.carteIntegree}
            loading="lazy"
            allowFullScreen
            sx={{
              width: '100%',
              height: '100%',
              minHeight: 320,
              aspectRatio: { xs: '4 / 3', md: 'auto' },
              border: 1,
              borderColor: 'divider',
              borderRadius: 2,
              bgcolor: 'primary.light',
              display: 'block',
            }}
          />
        </Grid>
      </Grid>
    </>
  );
}

export default Acces;
