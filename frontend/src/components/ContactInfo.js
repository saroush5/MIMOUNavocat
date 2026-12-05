import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemIcon from '@mui/material/ListItemIcon';
import ListItemText from '@mui/material/ListItemText';
import Link from '@mui/material/Link';
import PlaceIcon from '@mui/icons-material/Place';
import CallIcon from '@mui/icons-material/Call';
import PrintIcon from '@mui/icons-material/Print';
import EmailOutlinedIcon from '@mui/icons-material/EmailOutlined';
import BadgeOutlinedIcon from '@mui/icons-material/BadgeOutlined';
import ScheduleOutlinedIcon from '@mui/icons-material/ScheduleOutlined';
import cabinet, { adresseComplete } from '../data/cabinet';

const lignes = [
  { Icon: PlaceIcon, label: 'Adresse', value: adresseComplete },
  {
    Icon: CallIcon,
    label: 'Téléphone',
    value: <Link href={cabinet.telephone.href}>{cabinet.telephone.affiche}</Link>,
  },
  { Icon: PrintIcon, label: 'Fax', value: cabinet.fax },
  {
    Icon: EmailOutlinedIcon,
    label: 'Email',
    value: <Link href={`mailto:${cabinet.email}`}>{cabinet.email}</Link>,
  },
  { Icon: BadgeOutlinedIcon, label: 'Toque', value: cabinet.toque },
  { Icon: ScheduleOutlinedIcon, label: 'Horaires', value: cabinet.horaires },
];

function ContactInfo() {
  return (
    <List dense disablePadding>
      {lignes.map(({ Icon, label, value }) => (
        <ListItem key={label} disableGutters alignItems="flex-start">
          <ListItemIcon sx={{ minWidth: 36, mt: 0.5, color: 'primary.main' }}>
            <Icon fontSize="small" />
          </ListItemIcon>
          <ListItemText
            primary={label}
            secondary={value}
            slotProps={{
              primary: { variant: 'caption', color: 'text.secondary' },
              secondary: { variant: 'body1', color: 'text.primary', component: 'div' },
            }}
          />
        </ListItem>
      ))}
    </List>
  );
}

export default ContactInfo;
