import { useState } from 'react';
import { useLocation } from 'react-router-dom';
import Accordion from '@mui/material/Accordion';
import AccordionDetails from '@mui/material/AccordionDetails';
import AccordionSummary from '@mui/material/AccordionSummary';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemText from '@mui/material/ListItemText';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import SectionTitle from '../components/SectionTitle';
import prestations from '../data/prestations';

function Prestations() {
  const { state } = useLocation();
  const [ouvert, setOuvert] = useState(state?.domaine ?? false);

  const basculer = (id) => (_event, estOuvert) => setOuvert(estOuvert ? id : false);

  return (
    <>
      <SectionTitle component="h1">Prestations</SectionTitle>
      <Typography color="text.secondary" sx={{ mb: 3 }}>
        Maître MIMOUN intervient en conseil comme en contentieux dans les domaines suivants.
      </Typography>

      {prestations.map(({ id, domaine, Icon, items }) => (
        <Accordion
          key={id}
          expanded={ouvert === id}
          onChange={basculer(id)}
          disableGutters
          variant="outlined"
          sx={{ mb: 1.5, borderRadius: 1, '&::before': { display: 'none' } }}
        >
          <AccordionSummary
            expandIcon={<ExpandMoreIcon color="primary" />}
            aria-controls={`${id}-contenu`}
            id={`${id}-titre`}
          >
            <Stack direction="row" spacing={1.5} sx={{ alignItems: 'center' }}>
              <Icon color="primary" />
              <Typography variant="h6" component="h2">
                {domaine}
              </Typography>
            </Stack>
          </AccordionSummary>
          <AccordionDetails>
            <List dense disablePadding>
              {items.map(({ titre, detail }) => (
                <ListItem key={titre} disableGutters>
                  <ListItemText
                    primary={
                      <>
                        <Typography component="span" sx={{ fontWeight: 700 }}>
                          {titre}
                        </Typography>
                        {' : '}
                        {detail}
                      </>
                    }
                  />
                </ListItem>
              ))}
            </List>
          </AccordionDetails>
        </Accordion>
      ))}
    </>
  );
}

export default Prestations;
