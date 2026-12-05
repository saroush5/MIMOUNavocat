// Source unique des informations du cabinet : toute modification se fait ici.

const cabinet = {
  nom: 'Maître Dalia MIMOUN',
  titre: 'Avocat au Barreau de la Seine-Saint-Denis',
  specialites: ['Avocat généraliste', 'Divorce', 'Expulsion'],
  domaines: ['Droit de la famille', 'Droit pénal', 'Droit immobilier'],

  adresse: {
    rue: '73 rue Pierre et Marie Curie',
    codePostal: '93170',
    ville: 'BAGNOLET',
  },

  telephone: { affiche: '01.49.88.15.05', href: 'tel:+33149881505' },
  fax: '01.79.75.38.18',
  email: 'avocat@mimoun.org',
  toque: '29',

  horaires: 'Du lundi au vendredi, de 8h00 à 12h00 et de 14h00 à 18h00, sur rendez-vous uniquement',
  // Mêmes horaires au format lu par Google (à garder en accord avec la phrase ci-dessus)
  plagesHoraires: [
    { ouverture: '08:00', fermeture: '12:00' },
    { ouverture: '14:00', fermeture: '18:00' },
  ],

  coordonneesGps: { latitude: 48.8719194, longitude: 2.4244284 },
  barreau: 'Barreau de la Seine-Saint-Denis (Bobigny)',
  juridictions: ['Tribunal judiciaire de Bobigny', 'Cour d’appel de Paris'],
  villesProches: [
    'Bagnolet',
    'Montreuil',
    'Les Lilas',
    'Romainville',
    'Le Pré-Saint-Gervais',
    'Bobigny',
    'Noisy-le-Sec',
    'Pantin',
    'Paris 20e',
  ],

  dateSerment: new Date(2002, 6, 3), // 3 juillet 2002

  liens: {
    rendezVous: 'https://consultation.avocat.fr/avocat-bagnolet/dalia-mimoun-42248.html',
    googleMaps:
      'https://www.google.com/maps?ll=48.87184,2.424218&z=16&t=m&hl=fr&gl=FR&q=73+Rue+Pierre+et+Marie+Curie+93170+Bagnolet',
    waze: 'https://waze.com/ul?ll=48.8719194,2.4244284&navigate=yes',
    carteIntegree:
      'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2547.4289751952225!2d2.417450415874219!3d48.869469079291175!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47e6729435f27273%3A0x4102f63760e9ee0!2s73%20Rue%20Pierre%20et%20Marie%20Curie%2C%2093170%20Bagnolet!5e0!3m2!1sfr!2sfr!4v1631878402211!5m2!1sfr!2sfr',
  },
};

export const adresseComplete = `${cabinet.adresse.rue}, ${cabinet.adresse.codePostal} ${cabinet.adresse.ville}`;

/** Nombre d'années complètes écoulées depuis la prestation de serment. */
export function anneesExperience(aujourdhui = new Date()) {
  const serment = cabinet.dateSerment;
  let annees = aujourdhui.getFullYear() - serment.getFullYear();
  const anniversairePasse =
    aujourdhui.getMonth() > serment.getMonth() ||
    (aujourdhui.getMonth() === serment.getMonth() && aujourdhui.getDate() >= serment.getDate());
  if (!anniversairePasse) annees -= 1;
  return annees;
}

export default cabinet;
