import FamilyRestroomIcon from '@mui/icons-material/FamilyRestroom';
import GavelIcon from '@mui/icons-material/Gavel';
import HomeWorkOutlinedIcon from '@mui/icons-material/HomeWorkOutlined';

const prestations = [
  {
    id: 'famille',
    domaine: 'Droit de la famille, des personnes et de leur patrimoine',
    resume: 'Divorce, autorité parentale, pension alimentaire, état civil.',
    Icon: FamilyRestroomIcon,
    items: [
      { titre: 'État civil', detail: 'mariage, PACS, procédures en changement de nom et prénom' },
      {
        titre: 'Divorce',
        detail: 'consentement mutuel (amiable), altération du lien conjugal, faute, procédure',
      },
      {
        titre: 'Droit des mineurs',
        detail:
          'contestation et reconnaissance de paternité, filiation, autorité parentale, adoption',
      },
      {
        titre: 'Pension alimentaire, prestation compensatoire',
        detail: 'calcul, revalorisation',
      },
    ],
  },
  {
    id: 'penal',
    domaine: 'Droit pénal',
    resume: 'Assistance en garde à vue, défense des auteurs et des victimes.',
    Icon: GavelIcon,
    items: [
      {
        titre: 'Droit pénal des affaires',
        detail: 'fraude fiscale, abus de biens sociaux, prise illégale d’intérêts',
      },
      {
        titre: 'Délits et crimes',
        detail: 'vols, usage de stupéfiants, abus de faiblesse, faux…',
      },
      { titre: 'Garde à vue', detail: 'assistance lors de la garde à vue et devant le juge' },
      {
        titre: 'Droit pénal général',
        detail: 'conseil et défense des auteurs comme des victimes',
      },
      {
        titre: 'Assistance des mineurs auteurs d’infractions pénales',
        detail: 'défense et accompagnement des mineurs poursuivis devant les juridictions pénales',
      },
      {
        titre: 'Assistance éducative',
        detail: 'assistance et représentation des enfants en danger dans le cadre des procédures d’assistance éducative',
      },
      {
        titre: 'Représentation',
        detail: 'devant le tribunal de police, le tribunal correctionnel, la cour d’assises…',
      },
    ],
  },
  {
    id: 'immobilier',
    domaine: 'Droit immobilier',
    resume: 'Baux d’habitation, impayés, expulsion, congé.',
    Icon: HomeWorkOutlinedIcon,
    items: [
      {
        titre: 'Baux d’habitation',
        detail: 'rédaction de contrats de bail, recouvrement, expulsion, congé…',
      },
    ],
  },
];

export default prestations;
