import { Link as RouterLink } from 'react-router-dom';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Card from '@mui/material/Card';
import CardActionArea from '@mui/material/CardActionArea';
import CardContent from '@mui/material/CardContent';
import Grid from '@mui/material/Grid';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import EventAvailableIcon from '@mui/icons-material/EventAvailable';
import CallIcon from '@mui/icons-material/Call';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import cabinet from '../data/cabinet';
import prestations from '../data/prestations';

function Accueil() {
  return (
    <Stack spacing={4}>
      <Box
        sx={{
          p: { xs: 3, md: 5 },
          borderRadius: 2,
          color: 'common.white',
          background: (theme) =>
            `linear-gradient(135deg, ${theme.vars.palette.brand.bordeaux} 0%, ${theme.vars.palette.brand.bordeauxFonce} 55%, ${theme.vars.palette.brand.noir} 100%)`,
        }}
      >
        <Grid container spacing={3} sx={{ alignItems: 'center' }}>
          <Grid size={{ xs: 12, md: 8 }}>
            <Typography variant="h3" component="h1" gutterBottom>
              Cabinet d’avocat à Bagnolet
            </Typography>
            <Typography variant="body1" sx={{ fontSize: '1.1rem', mb: 3, opacity: 0.95 }}>
              Maître Dalia MIMOUN exerce en tant qu’avocat au Barreau de la Seine-Saint-Denis, où
              elle a établi sa propre structure afin de consacrer son engagement quotidien au
              service de ses clients. Son cabinet est idéalement situé au cœur de BAGNOLET.
            </Typography>
            <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
              <Button
                variant="contained"
                color="inherit"
                size="large"
                startIcon={<EventAvailableIcon />}
                href={cabinet.liens.rendezVous}
                target="_blank"
                rel="noopener noreferrer"
                sx={{ color: 'brand.bordeaux', bgcolor: 'common.white' }}
              >
                Planifier un rendez-vous
              </Button>
              <Button
                variant="outlined"
                color="inherit"
                size="large"
                startIcon={<CallIcon />}
                href={cabinet.telephone.href}
              >
                {cabinet.telephone.affiche}
              </Button>
            </Stack>
          </Grid>
          <Grid size={{ xs: 12, md: 4 }} sx={{ display: 'flex', justifyContent: 'center' }}>
            <Box
              component="img"
              src={`${process.env.PUBLIC_URL}/bob.png`}
              alt="Logo du Barreau de Seine-Saint-Denis"
              sx={{ width: '100%', maxWidth: 260, bgcolor: 'common.white', borderRadius: 2, p: 2 }}
            />
          </Grid>
        </Grid>
      </Box>

      <Box>
        <Typography variant="h5" component="h2" color="primary" gutterBottom>
          Domaines d’intervention
        </Typography>
        <Grid container spacing={2}>
          {prestations.map(({ id, domaine, resume, Icon }) => (
            <Grid key={id} size={{ xs: 12, sm: 4 }}>
              <Card sx={{ height: '100%' }}>
                <CardActionArea
                  component={RouterLink}
                  to="/prestations"
                  state={{ domaine: id }}
                  sx={{ height: '100%' }}
                >
                  <CardContent>
                    <Icon color="primary" sx={{ fontSize: 40, mb: 1 }} />
                    <Typography variant="h6" component="h3" gutterBottom>
                      {domaine}
                    </Typography>
                    <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                      {resume}
                    </Typography>
                    <Typography
                      variant="body2"
                      color="primary"
                      sx={{ display: 'flex', alignItems: 'center', gap: 0.5, fontWeight: 600 }}
                    >
                      En savoir plus <ArrowForwardIcon fontSize="small" />
                    </Typography>
                  </CardContent>
                </CardActionArea>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Box>

      <Box component="section">
        <Typography variant="h5" component="h2" color="primary" gutterBottom>
          Un avocat de proximité en Seine-Saint-Denis
        </Typography>
        <Typography sx={{ textAlign: 'justify' }}>
          Installée à Bagnolet depuis 2002, Maître Dalia MIMOUN accompagne les particuliers de{' '}
          {cabinet.villesProches.slice(0, -1).join(', ')} et {cabinet.villesProches[cabinet.villesProches.length - 1]}. Avocat
          généraliste au {cabinet.barreau}, elle intervient notamment devant le{' '}
          {cabinet.juridictions.join(' et la ')} : divorce et séparation, garde des enfants,
          pension alimentaire, défense pénale et garde à vue, mineurs, expulsion et litiges entre
          propriétaires et locataires. Consultations au cabinet, par téléphone ou en
          visioconférence ; l’aide juridictionnelle est acceptée.
        </Typography>
      </Box>
    </Stack>
  );
}

export default Accueil;
