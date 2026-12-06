/**
 * ────────────────────────────────────────────────────────────
 *  CONFIGURATION GÉNÉRALE DU SITE
 *  Tout ce qui est « global » se modifie ici, à un seul endroit.
 * ────────────────────────────────────────────────────────────
 */

export const site = {
  name: 'ARCL',
  fullName: 'Association Robotique Centrale Lille',
  tagline: 'Concevoir, construire et faire gagner des robots à Centrale Lille.',
  description:
    "L'ARCL est l'association de robotique de Centrale Lille : des étudiants ingénieurs qui conçoivent des robots autonomes pour les compétitions nationales.",

  // TODO : remplacer par les vraies coordonnées
  email: 'contact@arcl-centralelille.fr',
  address: ['Centrale Lille Institut', 'Cité Scientifique – CS 20048', '59651 Villeneuve-d’Ascq Cedex'],

  // Réseaux sociaux : supprimer une ligne pour masquer l'icône
  socials: [
    { label: 'Instagram', url: 'https://www.instagram.com/' },
    { label: 'LinkedIn', url: 'https://www.linkedin.com/' },
    { label: 'YouTube', url: 'https://www.youtube.com/' },
  ],

  // Plaquette sponsoring : déposer le PDF dans /public puis indiquer son nom.
  // Laisser vide ('') pour masquer le bouton de téléchargement.
  sponsorDeck: '',

  // Menu principal (l'ordre ici = l'ordre affiché)
  nav: [
    { label: 'Le robot', href: '/robot' },
    { label: 'Actualités', href: '/actualites' },
    { label: 'Équipe', href: '/equipe' },
    { label: 'Galerie', href: '/galerie' },
    { label: 'Contact', href: '/contact' },
  ],
  navCta: { label: 'Devenir partenaire', href: '/sponsors' },

  // Chiffres clés affichés sur l'accueil et la page sponsors
  stats: [
    { value: '25+', label: 'étudiants ingénieurs' },
    { value: '4', label: 'pôles techniques' },
    { value: '1', label: 'robot en conception' },
    { value: '2027', label: 'objectif Coupe de France' },
  ],

  // Pôles de l'association (la clé est utilisée dans team/membres.yaml)
  poles: [
    { key: 'bureau', label: 'Bureau', description: 'Pilotage, trésorerie et relations partenaires.' },
    { key: 'meca', label: 'Mécanique', description: 'CAO, usinage, impression 3D et assemblage.' },
    { key: 'elec', label: 'Électronique', description: 'Cartes, alimentation, capteurs et actionneurs.' },
    { key: 'info', label: 'Informatique', description: 'Stratégie, navigation, vision et embarqué.' },
    { key: 'com', label: 'Communication', description: 'Réseaux sociaux, photos, vidéos et événements.' },
  ],
} as const;

export type PoleKey = (typeof site.poles)[number]['key'];
