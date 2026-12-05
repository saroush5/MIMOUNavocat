import HomeOutlinedIcon from '@mui/icons-material/HomeOutlined';
import FolderOutlinedIcon from '@mui/icons-material/FolderOutlined';
import MapOutlinedIcon from '@mui/icons-material/MapOutlined';
import PhoneOutlinedIcon from '@mui/icons-material/PhoneOutlined';
import InfoOutlinedIcon from '@mui/icons-material/InfoOutlined';

const navigation = [
  { to: '/', label: 'Accueil', Icon: HomeOutlinedIcon },
  { to: '/prestations', label: 'Prestations', Icon: FolderOutlinedIcon },
  { to: '/acces', label: 'Accès', Icon: MapOutlinedIcon },
  { to: '/contact', label: 'Contact', Icon: PhoneOutlinedIcon },
  { to: '/propos', label: 'À propos', Icon: InfoOutlinedIcon },
];

export default navigation;
