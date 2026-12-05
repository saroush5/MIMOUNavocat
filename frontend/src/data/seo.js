// Référencement : titre, description et mots-clés de chaque page,
// plus la fiche « cabinet d'avocat » lue par Google (données structurées schema.org).
import cabinet, { anneesExperience } from './cabinet';
import prestations from './prestations';

const villes = cabinet.villesProches;

export const motsClesCommuns = [
  'avocat Bagnolet',
  'avocat 93',
  'avocat Seine-Saint-Denis',
  'avocat Montreuil',
  'avocat Les Lilas',
  'avocat Romainville',
  'avocat Bobigny',
  'avocat Le Pré-Saint-Gervais',
  'avocat généraliste',
  'Dalia Mimoun',
  'Maître Mimoun',
];

const pages = {
  '/': {
    titre: 'Avocat à Bagnolet (93) – Maître Dalia MIMOUN | Divorce, pénal, expulsion',
    description:
      'Maître Dalia MIMOUN, avocat généraliste à Bagnolet (93) depuis 2002 : divorce, droit de la famille, droit pénal, garde à vue, expulsion et baux d’habitation. Montreuil, Les Lilas, Romainville, Bobigny.',
    motsCles: ['cabinet d’avocat Bagnolet', 'avocat Seine-Saint-Denis', 'prendre rendez-vous avocat'],
  },
  '/prestations': {
    titre: 'Prestations – Avocat divorce, pénal et immobilier à Bagnolet | Maître MIMOUN',
    description:
      'Divorce amiable ou contentieux, pension alimentaire, autorité parentale, défense pénale, garde à vue, mineurs, assistance éducative, expulsion locative : les domaines d’intervention de Maître MIMOUN à Bagnolet (93).',
    motsCles: [
      'avocat divorce Bagnolet',
      'avocat divorce Montreuil',
      'divorce par consentement mutuel 93',
      'avocat droit de la famille 93',
      'avocat pension alimentaire',
      'avocat garde d’enfant',
      'avocat pénal Bobigny',
      'avocat garde à vue 93',
      'avocat mineurs',
      'assistance éducative avocat',
      'avocat expulsion locataire 93',
      'avocat bail d’habitation',
      'avocat loyers impayés',
    ],
  },
  '/acces': {
    titre: 'Accès au cabinet – 73 rue Pierre et Marie Curie, Bagnolet | Maître MIMOUN',
    description:
      'Plan d’accès au cabinet de Maître Dalia MIMOUN, 73 rue Pierre et Marie Curie à Bagnolet : bus 115, 318, 76 et 122, itinéraire Google Maps et Waze.',
    motsCles: ['cabinet avocat Bagnolet adresse', 'avocat Bagnolet Malassis'],
  },
  '/contact': {
    titre: 'Contact et rendez-vous – Avocat à Bagnolet | Maître Dalia MIMOUN',
    description: `Contactez Maître Dalia MIMOUN, avocat à Bagnolet : ${cabinet.telephone.affiche}, ${cabinet.email}. Consultations au cabinet, par téléphone ou en visioconférence, sur rendez-vous.`,
    motsCles: ['contact avocat Bagnolet', 'rendez-vous avocat 93', 'consultation avocat'],
  },
  '/propos': {
    titre: 'À propos – Maître Dalia MIMOUN, avocat au Barreau de la Seine-Saint-Denis',
    description: `Avocat au Barreau de la Seine-Saint-Denis depuis 2002 (${anneesExperience()} ans d’expérience), Maître Dalia MIMOUN exerce à Bagnolet en conseil et en contentieux et accepte l’aide juridictionnelle.`,
    motsCles: ['avocat aide juridictionnelle Bagnolet', 'avocat aide juridictionnelle 93'],
  },
};

export function seoDeLaPage(chemin) {
  const page = pages[chemin] ?? pages['/'];
  return { ...page, motsCles: [...page.motsCles, ...motsClesCommuns].join(', ') };
}

/** Fiche schema.org « LegalService » du cabinet, lue par Google pour la recherche locale. */
export function donneesStructurees() {
  return {
    '@context': 'https://schema.org',
    '@type': 'LegalService',
    name: `${cabinet.nom} – Avocat`,
    description: pages['/'].description,
    url: window.location.origin + window.location.pathname,
    image: `${window.location.origin}${process.env.PUBLIC_URL}/logo512.png`,
    telephone: '+33149881505',
    faxNumber: cabinet.fax,
    email: cabinet.email,
    priceRange: 'Sur devis',
    address: {
      '@type': 'PostalAddress',
      streetAddress: cabinet.adresse.rue,
      postalCode: cabinet.adresse.codePostal,
      addressLocality: 'Bagnolet',
      addressRegion: 'Île-de-France',
      addressCountry: 'FR',
    },
    geo: { '@type': 'GeoCoordinates', ...cabinet.coordonneesGps },
    openingHoursSpecification: cabinet.plagesHoraires.map(({ ouverture, fermeture }) => ({
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
      opens: ouverture,
      closes: fermeture,
    })),
    areaServed: villes.map((ville) => ({ '@type': 'City', name: ville })),
    knowsAbout: prestations.flatMap(({ domaine, items }) => [
      domaine,
      ...items.map(({ titre }) => titre),
    ]),
    knowsLanguage: 'fr',
    employee: {
      '@type': 'Person',
      name: 'Dalia Mimoun',
      jobTitle: 'Avocat',
      memberOf: { '@type': 'Organization', name: cabinet.barreau },
    },
    sameAs: [cabinet.liens.rendezVous],
  };
}
