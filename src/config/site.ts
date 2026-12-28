/**
 * ────────────────────────────────────────────────────────────
 *  CONFIGURATION GÉNÉRALE DU SITE
 *  Tout ce qui est « global » se modifie ici, à un seul endroit.
 * ────────────────────────────────────────────────────────────
 */

export const site = {
  name: 'ARCL',
  fullName: 'Association Robotique Centrale Lille',
  // Les textes visibles sont écrits dans les deux langues : { fr: '…', en: '…' }
  tagline: {
    fr: 'L’équipe de robotique de Centrale Lille.',
    en: 'The Centrale Lille robotics team.',
  },
  description: {
    fr: "L’ARCL est l’association de robotique de Centrale Lille. On y prépare la Coupe de France de Robotique, où des robots autonomes s’affrontent en matchs de 100 secondes.",
    en: 'ARCL is the robotics association of Centrale Lille. Here, we are preparing for the French Robotics Cup, where autonomous robots play 100-second matches.',
  },

  email: 'pingouincentralebot@gmail.com',
  address: ['Centrale Lille Institut', 'Cité Scientifique – CS 20048', '59651 Villeneuve-d’Ascq Cedex'],

  // Réseaux sociaux : supprimer une ligne pour masquer l'icône
  socials: [
    { label: 'Instagram', url: 'https://www.instagram.com/arcl_centrale_lille/' },
    { label: 'LinkedIn', url: 'https://www.linkedin.com/company/arclille/posts/' },
    { label: 'YouTube', url: 'https://www.youtube.com/@LequipeARCL' },
  ],

  // Plaquette sponsoring : déposer le PDF dans /public puis indiquer son nom.
  // Laisser vide ('') pour masquer le bouton de téléchargement.
  sponsorDeck: '',

  // Menu principal (l'ordre ici = l'ordre affiché). `page` renvoie aux
  // adresses définies dans src/i18n/index.ts (une par langue).
  nav: [
    { page: 'robot', label: { fr: 'Le robot', en: 'The robot' } },
    { page: 'news', label: { fr: 'Actualités', en: 'News' } },
    { page: 'team', label: { fr: 'Équipe', en: 'Team' } },
    { page: 'gallery', label: { fr: 'Galerie', en: 'Gallery' } },
    { page: 'contact', label: { fr: 'Contact', en: 'Contact' } },
  ],
  navCta: { page: 'sponsors', label: { fr: 'Devenir partenaire', en: 'Become a partner' } },

  // Chiffres clés affichés sur l'accueil et la page sponsors
  stats: [
    { value: '25+', label: { fr: 'étudiants ingénieurs', en: 'engineering students' } },
    { value: '4', label: { fr: 'pôles techniques', en: 'technical teams' } },
    { value: '1', label: { fr: 'robot en conception', en: 'robot in design' } },
    { value: '2027', label: { fr: 'objectif Coupe de France', en: 'French Robotics Cup target' } },
  ],

  // Pôles de l'association (la clé est utilisée dans team/membres.yaml)
  poles: [
    { key: 'bureau', label: { fr: 'Bureau', en: 'Board' }, description: { fr: 'Pilotage, trésorerie et relations partenaires.', en: 'Leadership, treasury and partner relations.' } },
    { key: 'meca', label: { fr: 'Mécanique', en: 'Mechanics' }, description: { fr: 'CAO, usinage, impression 3D et assemblage.', en: 'CAD, machining, 3D printing and assembly.' } },
    { key: 'elec', label: { fr: 'Électronique', en: 'Electronics' }, description: { fr: 'Cartes, alimentation, capteurs et actionneurs.', en: 'Circuit boards, power, sensors and actuators.' } },
    { key: 'info', label: { fr: 'Informatique', en: 'Software' }, description: { fr: 'Stratégie, navigation, vision et embarqué.', en: 'Strategy, navigation, vision and embedded code.' } },
    { key: 'com', label: { fr: 'Communication', en: 'Communication' }, description: { fr: 'Réseaux sociaux, photos, vidéos et événements.', en: 'Social media, photos, videos and events.' } },
  ],
} as const;

export type PoleKey = (typeof site.poles)[number]['key'];
