import { BookOpen } from 'lucide-react';

export function Glossary() {
  const terms = [
    {
      term: 'ANJ (Autorité Nationale des Jeux)',
      definition: 'Organisme de régulation français chargé de superviser et contrôler les opérateurs de jeux en ligne. L\'ANJ délivre les agréments et veille au respect de la réglementation pour protéger les joueurs.'
    },
    {
      term: 'Agrément',
      definition: 'Autorisation officielle délivrée par l\'ANJ permettant à un opérateur de proposer légalement des services de jeux en ligne en France. L\'agrément garantit la conformité avec la législation française.'
    },
    {
      term: 'Paris sportifs',
      definition: 'Activité consistant à parier sur les résultats d\'événements sportifs. En France, les paris sportifs en ligne sont régulés par l\'ANJ et peuvent être proposés par des opérateurs agréés.'
    },
    {
      term: 'Poker en ligne',
      definition: 'Jeu de cartes pratiqué sur internet via des plateformes agréées. Le poker en ligne est l\'une des trois catégories de jeux autorisées en France avec les paris sportifs et les paris hippiques.'
    },
    {
      term: 'Loteries en ligne',
      definition: 'Jeux de hasard basés sur le tirage de numéros ou symboles, proposés sur internet. Les loteries en ligne doivent être opérées par des entités autorisées selon la réglementation française.'
    },
    {
      term: 'Jeu responsable',
      definition: 'Ensemble de pratiques et d\'outils visant à prévenir les comportements excessifs et à protéger les joueurs vulnérables. Inclut des dispositifs de limitation et d\'auto-exclusion.'
    },
    {
      term: 'Opérateur agréé',
      definition: 'Entreprise ayant obtenu une licence officielle de l\'ANJ pour proposer des services de jeux en ligne en conformité avec la législation française.'
    },
    {
      term: 'RGPD',
      definition: 'Règlement Général sur la Protection des Données. Réglementation européenne encadrant la collecte et le traitement des données personnelles pour garantir la vie privée des utilisateurs.'
    },
    {
      term: 'UX (User Experience)',
      definition: 'Expérience utilisateur globale lors de l\'utilisation d\'une plateforme. Englobe l\'ergonomie, la fluidité de navigation, l\'accessibilité et la satisfaction générale.'
    },
    {
      term: 'UI (User Interface)',
      definition: 'Interface utilisateur désignant les éléments visuels et interactifs d\'une plateforme : design, boutons, menus, disposition des éléments graphiques.'
    },
    {
      term: 'Service client',
      definition: 'Support technique et assistance proposés par les opérateurs pour répondre aux questions et résoudre les problèmes des utilisateurs.'
    },
    {
      term: 'Chiffrement',
      definition: 'Technique de sécurité transformant les données en code pour protéger les informations sensibles lors de leur transmission ou stockage.'
    },
    {
      term: 'Auto-exclusion',
      definition: 'Mécanisme permettant aux joueurs de bloquer volontairement leur accès aux plateformes de jeu pour une période déterminée, outil essentiel du jeu responsable.'
    },
    {
      term: 'Paris hippiques',
      definition: 'Paris portant spécifiquement sur les courses de chevaux. Activité traditionnelle en France, régulée et proposée par des opérateurs spécialisés comme le PMU.'
    },
    {
      term: 'Compatibilité mobile',
      definition: 'Capacité d\'une plateforme à fonctionner correctement sur smartphones et tablettes, avec une interface adaptée aux écrans tactiles.'
    },
    {
      term: 'Conformité réglementaire',
      definition: 'Respect de l\'ensemble des lois, règlements et normes applicables aux opérateurs de jeux en ligne, incluant les exigences de l\'ANJ.'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-cyan-50 via-blue-50 to-purple-50">
      <div className="max-w-5xl mx-auto px-4 py-12">
        <div className="text-center mb-12 transform rotate-0.5">
          <div className="flex items-center justify-center gap-3 mb-4">
            <BookOpen className="text-blue-600" size={48} />
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900">
              Glossaire
            </h1>
          </div>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Définitions des termes essentiels pour comprendre l'univers des jeux en ligne autorisés en France
          </p>
        </div>

        <div className="space-y-4">
          {terms.map((item, index) => {
            const rotations = ['rotate-0.5', '-rotate-0.5', 'rotate-1', '-rotate-1'];
            const colors = [
              'from-blue-50 to-cyan-50 border-blue-200',
              'from-purple-50 to-pink-50 border-purple-200',
              'from-emerald-50 to-teal-50 border-emerald-200',
              'from-orange-50 to-amber-50 border-orange-200'
            ];

            return (
              <div
                key={index}
                className={`transform ${rotations[index % rotations.length]} hover:scale-102 transition-all`}
              >
                <div className={`bg-gradient-to-br ${colors[index % colors.length]} rounded-xl p-6 shadow-lg border-2`}>
                  <h2 className="text-xl font-bold text-gray-900 mb-3">{item.term}</h2>
                  <p className="text-gray-700 leading-relaxed">{item.definition}</p>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-12 bg-white rounded-2xl shadow-xl p-8 border-2 border-blue-200 transform -rotate-0.5">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">À Propos de ce Glossaire</h2>
          <p className="text-gray-700 leading-relaxed mb-4">
            Ce glossaire regroupe les termes essentiels relatifs aux jeux en ligne autorisés en France.
            Chaque définition a été rédigée pour être accessible et précise, permettant une meilleure
            compréhension du secteur et de sa réglementation.
          </p>
          <p className="text-gray-700 leading-relaxed">
            Les définitions sont régulièrement mises à jour pour refléter les évolutions réglementaires
            et les changements du secteur. Ce contenu est fourni à titre informatif uniquement.
          </p>
        </div>

        <div className="mt-6 bg-amber-50 border-l-4 border-amber-500 p-4 rounded-r-lg transform rotate-0.5">
          <p className="text-sm text-gray-700">
            <strong>Dernière mise à jour :</strong> {new Date().toLocaleDateString('fr-FR', {
              year: 'numeric',
              month: 'long',
              day: 'numeric'
            })}
          </p>
        </div>
      </div>
    </div>
  );
}
