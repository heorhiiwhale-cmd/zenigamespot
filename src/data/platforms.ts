import { Platform } from '../types/platform';

export const platforms: Platform[] = [
  {
    id: 'unibet',
    name: 'Unibet',
    url: 'https://www.unibet.fr/sport',
    rating: 96.4,
    anjApproved: true,
    description: 'Plateforme complète proposant des paris sportifs sur une large gamme de disciplines. Interface intuitive et expérience utilisateur optimisée pour tous les niveaux.',
    features: [
      'Paris sportifs en direct',
      'Large sélection de compétitions',
      'Application mobile performante',
      'Interface ergonomique'
    ],
    services: ['Paris sportifs', 'Poker en ligne']
  },
  {
    id: 'betclic',
    name: 'Betclic',
    url: 'https://www.betclic.fr/',
    rating: 94.7,
    anjApproved: true,
    description: 'Opérateur reconnu offrant une expérience de paris sportifs fluide et sécurisée. Design moderne et navigation simplifiée pour un confort optimal.',
    features: [
      'Ergonomie soignée',
      'Paris en temps réel',
      'Support client réactif',
      'Sécurité renforcée'
    ],
    services: ['Paris sportifs', 'Poker en ligne']
  },
  {
    id: 'pmu',
    name: 'PMU',
    url: 'https://www.pmu.fr/',
    rating: 97.2,
    anjApproved: true,
    description: 'Référence historique française dans les paris hippiques et sportifs. Expertise reconnue et plateforme de confiance depuis des décennies.',
    features: [
      'Expertise paris hippiques',
      'Paris sportifs variés',
      'Plateforme sécurisée',
      'Historique établi'
    ],
    services: ['Paris sportifs', 'Paris hippiques', 'Poker en ligne']
  },
  {
    id: 'parionssport',
    name: 'ParionsSport',
    url: 'https://www.parionssport.fdj.fr/',
    rating: 95.8,
    anjApproved: true,
    description: 'Solution de paris sportifs proposée par la Française des Jeux. Fiabilité et transparence au service des parieurs français.',
    features: [
      'Marque de confiance FDJ',
      'Interface claire',
      'Nombreux sports couverts',
      'Accessibilité optimale'
    ],
    services: ['Paris sportifs', 'Loteries en ligne']
  },
  {
    id: 'netbet',
    name: 'NetBet',
    url: 'https://www.netbet.fr/',
    rating: 93.1,
    anjApproved: true,
    description: 'Opérateur dynamique proposant des paris sportifs avec une interface moderne. Expérience utilisateur pensée pour le mobile et le desktop.',
    features: [
      'Design contemporain',
      'Paris en live',
      'Compatibilité multi-supports',
      'Navigation fluide'
    ],
    services: ['Paris sportifs', 'Poker en ligne']
  },
  {
    id: 'partypoker',
    name: 'PartyPoker',
    url: 'https://www.partypoker.fr/fr/poker',
    rating: 92.5,
    anjApproved: true,
    description: 'Plateforme dédiée au poker en ligne avec une communauté active. Tournois réguliers et tables adaptées à tous les profils de joueurs.',
    features: [
      'Spécialiste poker en ligne',
      'Tournois variés',
      'Communauté engagée',
      'Logiciel performant'
    ],
    services: ['Poker en ligne']
  }
];

export const shufflePlatforms = (platforms: Platform[]): Platform[] => {
  const shuffled = [...platforms];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
};
