import { useState } from 'react';
import emailjs from '@emailjs/browser';
import Alert from '@mui/material/Alert';
import Button from '@mui/material/Button';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CircularProgress from '@mui/material/CircularProgress';
import Grid from '@mui/material/Grid';
import Snackbar from '@mui/material/Snackbar';
import Stack from '@mui/material/Stack';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';
import SendIcon from '@mui/icons-material/Send';
import SectionTitle from '../components/SectionTitle';
import ContactInfo from '../components/ContactInfo';

const EMAILJS = {
  serviceId: process.env.REACT_APP_EMAILJS_SERVICE_ID || 'service_b93aryn',
  templateId: process.env.REACT_APP_EMAILJS_TEMPLATE_ID || 'template_bw8yozq',
  publicKey: process.env.REACT_APP_EMAILJS_PUBLIC_KEY || 'KwtXFYf8UUSVDj89A',
};

const VIDE = { name: '', email: '', phone: '', message: '' };

const validateurs = {
  name: (v) => (v.trim() ? '' : 'Merci d’indiquer votre nom.'),
  email: (v) => (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()) ? '' : 'Adresse email non valide.'),
  // Accepte 0149881505, 01 49 88 15 05, 01.49.88.15.05, +33 1 49 88 15 05…
  phone: (v) =>
    /^(?:\+33|0033|0)[1-9](?:[\s.-]?\d{2}){4}$/.test(v.trim())
      ? ''
      : 'Numéro de téléphone non valide.',
  message: (v) => (v.trim() ? '' : 'Merci d’écrire votre message.'),
};

function Contact() {
  const [valeurs, setValeurs] = useState(VIDE);
  const [erreurs, setErreurs] = useState({});
  const [envoi, setEnvoi] = useState(false);
  const [retour, setRetour] = useState({ severity: 'success', texte: '' });
  const [retourVisible, setRetourVisible] = useState(false);

  const afficherRetour = (severity, texte) => {
    setRetour({ severity, texte });
    setRetourVisible(true);
  };
  const fermerRetour = () => setRetourVisible(false);

  const valider = (champ, valeur) => {
    setErreurs((prec) => ({ ...prec, [champ]: validateurs[champ](valeur) }));
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setValeurs((prec) => ({ ...prec, [name]: value }));
    if (erreurs[name]) valider(name, value);
  };

  const handleBlur = (e) => valider(e.target.name, e.target.value);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const nouvellesErreurs = Object.fromEntries(
      Object.keys(validateurs).map((champ) => [champ, validateurs[champ](valeurs[champ])]),
    );
    setErreurs(nouvellesErreurs);
    if (Object.values(nouvellesErreurs).some(Boolean)) return;

    setEnvoi(true);
    try {
      await emailjs.send(EMAILJS.serviceId, EMAILJS.templateId, valeurs, {
        publicKey: EMAILJS.publicKey,
      });
      setValeurs(VIDE);
      afficherRetour('success', 'Votre message a été envoyé avec succès !');
    } catch (erreur) {
      // EmailJS renvoie { status, text } : on garde le détail pour le diagnostic
      const detail = erreur?.text || erreur?.message || String(erreur);
      console.error('Échec de l’envoi EmailJS', erreur?.status, detail);
      afficherRetour(
        'error',
        process.env.NODE_ENV === 'development'
          ? `Erreur EmailJS (${erreur?.status ?? '?'}) : ${detail}`
          : 'Une erreur est survenue. Veuillez réessayer plus tard ou appeler le cabinet.',
      );
    } finally {
      setEnvoi(false);
    }
  };

  const champ = (name, label, props = {}) => ({
    name,
    label,
    value: valeurs[name],
    onChange: handleChange,
    onBlur: handleBlur,
    error: Boolean(erreurs[name]),
    helperText: erreurs[name] || ' ',
    required: true,
    fullWidth: true,
    ...props,
  });

  return (
    <>
      <SectionTitle component="h1">Contact</SectionTitle>
      <Typography sx={{ mb: 3 }}>
        N’hésitez pas à contacter directement Maître Dalia MIMOUN, qui répondra à toutes vos
        questions. Dans tous les cas, les frais de consultation vous seront déduits en cas de
        procédure subséquente.
      </Typography>

      <Grid container spacing={3}>
        <Grid size={{ xs: 12, md: 5 }}>
          <Card sx={{ height: '100%' }}>
            <CardContent>
              <Typography variant="h6" component="h2" color="primary" gutterBottom>
                Coordonnées
              </Typography>
              <ContactInfo />
            </CardContent>
          </Card>
        </Grid>

        <Grid size={{ xs: 12, md: 7 }}>
          <Card>
            <CardContent>
              <Typography variant="h6" component="h2" color="primary" gutterBottom>
                Envoyer un message
              </Typography>
              <Stack component="form" noValidate onSubmit={handleSubmit} spacing={1}>
                <TextField {...champ('name', 'Nom et prénom', { autoComplete: 'name' })} />
                <TextField
                  {...champ('email', 'Email', { type: 'email', autoComplete: 'email' })}
                />
                <TextField
                  {...champ('phone', 'Téléphone', { type: 'tel', autoComplete: 'tel' })}
                />
                <TextField {...champ('message', 'Message', { multiline: true, minRows: 5 })} />
                <Button
                  type="submit"
                  variant="contained"
                  size="large"
                  disabled={envoi}
                  endIcon={envoi ? <CircularProgress size={18} color="inherit" /> : <SendIcon />}
                  sx={{ alignSelf: { xs: 'stretch', sm: 'flex-end' } }}
                >
                  {envoi ? 'Envoi en cours…' : 'Envoyer'}
                </Button>
              </Stack>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      <Snackbar
        open={retourVisible}
        autoHideDuration={6000}
        onClose={fermerRetour}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        <Alert
          severity={retour.severity}
          variant="filled"
          onClose={fermerRetour}
          sx={{ width: '100%' }}
        >
          {retour.texte}
        </Alert>
      </Snackbar>
    </>
  );
}

export default Contact;
