import { Search, Target, BarChart, Shield, Users, TrendingUp } from 'lucide-react';

export function Methodology() {
  const criteria = [
    {
      icon: Shield,
      title: 'Conformité & Sécurité',
      weight: '25%',
      description: 'Agrément ANJ, protocoles de sécurité, chiffrement des données, conformité RGPD, mesures de protection des joueurs.'
    },
    {
      icon: Target,
      title: 'Ergonomie & UX',
      weight: '20%',
      description: 'Design de l\'interface, intuitivité de navigation, clarté des informations, accessibilité, cohérence visuelle.'
    },
    {
      icon: TrendingUp,
      title: 'Performance Technique',
      weight: '20%',
      description: 'Stabilité de la plateforme, temps de chargement, fluidité, compatibilité multi-supports, optimisation mobile.'
    },
    {
      icon: Users,
      title: 'Service Client',
      weight: '15%',
      description: 'Disponibilité du support, qualité des réponses, délais de traitement, canaux de communication, professionnalisme.'
    },
    {
      icon: BarChart,
      title: 'Offre & Services',
      weight: '15%',
      description: 'Variété des services proposés, qualité des fonctionnalités, innovation, options de personnalisation.'
    },
    {
      icon: Search,
      title: 'Transparence',
      weight: '5%',
      description: 'Clarté des conditions, accessibilité des informations légales, communication des risques, engagement jeu responsable.'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50">
      <div className="max-w-6xl mx-auto px-4 py-12">
        <div className="text-center mb-12 transform -rotate-0.5">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Notre Méthodologie d'Évaluation
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Un processus rigoureux et transparent pour analyser objectivement les plateformes agréées ANJ
          </p>
        </div>

        <div className="bg-white rounded-3xl shadow-2xl p-8 md:p-12 border-2 border-blue-200 transform rotate-0.5 mb-8">
          <div className="transform -rotate-0.5">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">Approche Générale</h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              Notre équipe éditoriale applique une méthodologie structurée basée sur l'analyse multicritères.
              Chaque plateforme est évaluée selon six dimensions principales, pondérées en fonction de leur
              importance pour la sécurité et l'expérience utilisateur.
            </p>
            <p className="text-gray-700 leading-relaxed">
              L'objectif est de fournir une vision complète et objective permettant aux utilisateurs de comparer
              les opérateurs légaux selon des standards clairs et vérifiables.
            </p>
          </div>
        </div>

        <div className="mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-6 text-center transform rotate-0.5">
            Critères d'Évaluation Pondérés
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            {criteria.map((criterion, index) => {
              const Icon = criterion.icon;
              const rotations = ['rotate-1', '-rotate-1', 'rotate-0.5', '-rotate-0.5'];
              return (
                <div
                  key={index}
                  className={`transform ${rotations[index % rotations.length]} hover:scale-105 transition-transform`}
                >
                  <div className="bg-white rounded-2xl p-6 shadow-lg border-2 border-gray-100 h-full">
                    <div className="flex items-start gap-4 mb-4">
                      <div className="bg-gradient-to-br from-blue-500 to-cyan-500 p-3 rounded-xl flex-shrink-0">
                        <Icon className="text-white" size={28} />
                      </div>
                      <div className="flex-1">
                        <div className="flex justify-between items-start mb-2">
                          <h3 className="font-bold text-xl text-gray-900">{criterion.title}</h3>
                          <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm font-bold">
                            {criterion.weight}
                          </span>
                        </div>
                        <p className="text-gray-600 text-sm leading-relaxed">{criterion.description}</p>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="bg-gradient-to-r from-purple-100 to-pink-100 rounded-3xl shadow-xl p-8 md:p-12 border-2 border-purple-300 transform -rotate-0.5 mb-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">Processus de Validation</h2>
          <div className="space-y-6">
            <div className="flex gap-4">
              <div className="bg-gradient-to-br from-blue-500 to-cyan-500 text-white rounded-full w-10 h-10 flex items-center justify-center font-bold flex-shrink-0">
                1
              </div>
              <div>
                <h3 className="font-bold text-lg text-gray-900 mb-2">Vérification Réglementaire</h3>
                <p className="text-gray-700 leading-relaxed">
                  Contrôle de l'agrément ANJ, validation de la conformité légale et vérification des licences en vigueur.
                </p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="bg-gradient-to-br from-emerald-500 to-teal-500 text-white rounded-full w-10 h-10 flex items-center justify-center font-bold flex-shrink-0">
                2
              </div>
              <div>
                <h3 className="font-bold text-lg text-gray-900 mb-2">Analyse Technique</h3>
                <p className="text-gray-700 leading-relaxed">
                  Tests de performance, évaluation de la stabilité, contrôle de la compatibilité multi-supports et analyse de la sécurité.
                </p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="bg-gradient-to-br from-purple-500 to-pink-500 text-white rounded-full w-10 h-10 flex items-center justify-center font-bold flex-shrink-0">
                3
              </div>
              <div>
                <h3 className="font-bold text-lg text-gray-900 mb-2">Évaluation Utilisateur</h3>
                <p className="text-gray-700 leading-relaxed">
                  Test de l'ergonomie, analyse du parcours utilisateur, évaluation de l'accessibilité et de la clarté des informations.
                </p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="bg-gradient-to-br from-orange-500 to-red-500 text-white rounded-full w-10 h-10 flex items-center justify-center font-bold flex-shrink-0">
                4
              </div>
              <div>
                <h3 className="font-bold text-lg text-gray-900 mb-2">Test du Service Client</h3>
                <p className="text-gray-700 leading-relaxed">
                  Évaluation de la réactivité, qualité des réponses, disponibilité des canaux et professionnalisme des équipes.
                </p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="bg-gradient-to-br from-pink-500 to-rose-500 text-white rounded-full w-10 h-10 flex items-center justify-center font-bold flex-shrink-0">
                5
              </div>
              <div>
                <h3 className="font-bold text-lg text-gray-900 mb-2">Notation Finale</h3>
                <p className="text-gray-700 leading-relaxed">
                  Agrégation des scores pondérés, calcul de la note globale et rédaction du rapport d'analyse complet.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-6 mb-8">
          <div className="bg-white rounded-2xl shadow-lg p-6 border-2 border-blue-200 transform rotate-0.5">
            <h3 className="text-xl font-bold text-gray-900 mb-4">Indépendance Éditoriale</h3>
            <p className="text-gray-700 leading-relaxed">
              Nos évaluations sont réalisées en toute indépendance. Aucune influence commerciale n'affecte
              nos analyses. Seuls les critères objectifs de qualité, sécurité et conformité déterminent nos notes.
            </p>
          </div>
          <div className="bg-white rounded-2xl shadow-lg p-6 border-2 border-emerald-200 transform -rotate-0.5">
            <h3 className="text-xl font-bold text-gray-900 mb-4">Mise à Jour Continue</h3>
            <p className="text-gray-700 leading-relaxed">
              Les plateformes évoluent constamment. Notre équipe effectue des révisions régulières pour
              maintenir l'exactitude des informations et ajuster les notes selon les changements observés.
            </p>
          </div>
        </div>

        <div className="bg-amber-50 border-l-4 border-amber-500 p-6 rounded-r-xl transform rotate-0.5">
          <p className="text-sm text-gray-700 leading-relaxed">
            <strong>Note importante :</strong> Cette méthodologie vise à fournir une information objective
            à caractère éditorial. Les notes attribuées reflètent notre analyse selon les critères définis
            mais ne constituent pas une garantie absolue. Nous recommandons aux utilisateurs de consulter
            directement les plateformes pour se forger leur propre opinion.
          </p>
        </div>
      </div>
    </div>
  );
}
