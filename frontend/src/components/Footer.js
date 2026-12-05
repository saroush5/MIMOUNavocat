import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Link from '@mui/material/Link';
import Typography from '@mui/material/Typography';
import cabinet, { adresseComplete } from '../data/cabinet';

function Footer() {
  const annee = new Date().getFullYear();

  return (
    <Box component="footer" sx={{
        bgcolor: 'brand.noir',
        color: 'common.white',
        borderTop: 4,
        borderColor: 'brand.bordeaux',
        py: 3,
      }}>
      <Container maxWidth="lg" sx={{ textAlign: 'center' }}>
        <Typography variant="body2" sx={{ fontWeight: 700 }}>
          {cabinet.nom}
        </Typography>
        <Typography variant="body2">{adresseComplete}</Typography>
        <Typography variant="body2">
          <Link href={cabinet.telephone.href} color="inherit">
            {cabinet.telephone.affiche}
          </Link>
          {' · '}
          <Link href={`mailto:${cabinet.email}`} color="inherit">
            {cabinet.email}
          </Link>
        </Typography>
        <Typography variant="caption" component="p" sx={{ mt: 1, opacity: 0.85 }}>
          Tous droits réservés | Dalia Mimoun © {annee}
        </Typography>
      </Container>
    </Box>
  );
}

export default Footer;
