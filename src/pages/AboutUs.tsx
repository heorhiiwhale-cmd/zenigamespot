import { Users, Target, Heart, Award, Shield } from 'lucide-react';

export function AboutUs() {
  const team = [
    {
      name: 'Marie Dubois',
      role: 'Rédactrice en Chef',
      description: 'Experte en régulation des jeux en ligne avec 8 ans d\'expérience dans le secteur.'
    },
    {
      name: 'Thomas Laurent',
      role: 'Analyste Senior',
      description: 'Spécialiste de l\'analyse comparative des plateformes et des technologies web.'
    },
    {
      name: 'Sophie Martin',
      role: 'Responsable UX Research',
      description: 'Évalue l\'ergonomie et l\'expérience utilisateur des interfaces de jeu en ligne.'
    },
    {
      name: 'Lucas Bernard',
      role: 'Expert Sécurité',
      description: 'Analyse les protocoles de sécurité et la conformité RGPD des opérateurs.'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-cyan-50 via-blue-50 to-purple-50">
      <div className="max-w-6xl mx-auto px-4 py-12">
        <div className="text-center mb-12 transform -rotate-0.5">
          <div className="flex items-center justify-center gap-3 mb-4">
            <Users className="text-blue-600" size={48} />
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900">
              Qui Sommes-Nous ?
            </h1>
          </div>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Une équipe éditoriale indépendante dédiée à l'analyse des plateformes de jeux en ligne agréées en France
          </p>
        </div>

        <div className="bg-white rounded-3xl shadow-2xl p-8 md:p-12 border-2 border-blue-200 transform rotate-0.5 mb-8">
          <div className="transform -rotate-0.5">
            <div className="flex items-center gap-3 mb-6">
              <Target className="text-blue-600" size={32} />
              <h2 className="text-3xl font-bold text-gray-900">Notre Mission</h2>
            </div>
            <p className="text-gray-700 leading-relaxed mb-4">
              Nous sommes une équipe de professionnels passionnés par l'analyse objective du secteur des jeux
              en ligne en France. Notre mission est de fournir aux utilisateurs une information claire,
              transparente et indépendante sur les opérateurs agréés par l'ANJ.
            </p>
            <p className="text-gray-700 leading-relaxed mb-4">
              Ce site éditorial, hébergé sur zenigamespot.com, fournit des informations objectives sur les
              plateformes autorisées en France. Conscients des enjeux liés aux jeux d'argent, nous mettons
              un point d'honneur à promouvoir une approche responsable et à valoriser les plateformes qui
              respectent les standards les plus élevés en matière de sécurité et de protection des joueurs.
            </p>
            <p className="text-gray-700 leading-relaxed">
              Notre travail éditorial s'appuie sur une méthodologie rigoureuse, des critères objectifs et
              une veille constante des évolutions du secteur et de la réglementation française.
            </p>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mb-12">
          <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-2xl p-6 shadow-lg border-2 border-blue-200 transform -rotate-1">
            <div className="bg-gradient-to-br from-blue-500 to-cyan-500 p-4 rounded-xl mb-4 inline-block">
              <Shield className="text-white" size={32} />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">Indépendance</h3>
            <p className="text-gray-700 leading-relaxed">
              Nous fonctionnons en totale indépendance éditoriale. Nos analyses ne sont influencées par
              aucun opérateur ni partenaire commercial.
            </p>
          </div>

          <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl p-6 shadow-lg border-2 border-purple-200 transform rotate-1">
            <div className="bg-gradient-to-br from-purple-500 to-pink-500 p-4 rounded-xl mb-4 inline-block">
              <Award className="text-white" size={32} />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">Expertise</h3>
            <p className="text-gray-700 leading-relaxed">
              Notre équipe combine des compétences variées : analyse technique, UX design, sécurité
              informatique et connaissance approfondie de la réglementation.
            </p>
          </div>

          <div className="bg-gradient-to-br from-emerald-50 to-teal-50 rounded-2xl p-6 shadow-lg border-2 border-emerald-200 transform -rotate-0.5">
            <div className="bg-gradient-to-br from-emerald-500 to-teal-500 p-4 rounded-xl mb-4 inline-block">
              <Heart className="text-white" size={32} />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">Responsabilité</h3>
            <p className="text-gray-700 leading-relaxed">
              La promotion du jeu responsable est au cœur de notre démarche. Nous valorisons les
              opérateurs engagés dans la protection des joueurs.
            </p>
          </div>
        </div>

        <div className="mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center transform rotate-0.5">
            Notre Équipe Éditoriale
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            {team.map((member, index) => {
              const rotations = ['rotate-0.5', '-rotate-0.5', 'rotate-1', '-rotate-1'];
              return (
                <div
                  key={index}
                  className={`bg-white rounded-2xl p-6 shadow-lg border-2 border-gray-100 transform ${rotations[index % rotations.length]} hover:scale-105 transition-transform`}
                >
                  <div className="flex items-center gap-4 mb-4">
                    <div className="bg-gradient-to-br from-blue-500 to-cyan-500 w-16 h-16 rounded-full flex items-center justify-center text-white text-2xl font-bold">
                      {member.name.charAt(0)}
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-gray-900">{member.name}</h3>
                      <p className="text-blue-600 font-semibold">{member.role}</p>
                    </div>
                  </div>
                  <p className="text-gray-700 leading-relaxed">{member.description}</p>
                </div>
              );
            })}
          </div>
        </div>

        <div className="bg-gradient-to-r from-orange-100 to-amber-100 rounded-3xl shadow-xl p-8 md:p-12 border-2 border-orange-300 transform -rotate-0.5 mb-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">Notre Approche</h2>
          <div className="space-y-4">
            <div className="flex gap-4">
              <div className="bg-gradient-to-br from-orange-500 to-amber-500 text-white rounded-full w-10 h-10 flex items-center justify-center font-bold flex-shrink-0">
                1
              </div>
              <div>
                <h3 className="font-bold text-lg text-gray-900 mb-2">Recherche Approfondie</h3>
                <p className="text-gray-700 leading-relaxed">
                  Chaque plateforme fait l'objet d'une investigation détaillée : tests techniques,
                  analyse de l'interface, vérification des agréments, évaluation du service client.
                </p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="bg-gradient-to-br from-orange-500 to-amber-500 text-white rounded-full w-10 h-10 flex items-center justify-center font-bold flex-shrink-0">
                2
              </div>
              <div>
                <h3 className="font-bold text-lg text-gray-900 mb-2">Évaluation Objective</h3>
                <p className="text-gray-700 leading-relaxed">
                  Nous appliquons une grille de critères standardisée pour garantir l'équité et la
                  comparabilité des analyses entre les différents opérateurs.
                </p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="bg-gradient-to-br from-orange-500 to-amber-500 text-white rounded-full w-10 h-10 flex items-center justify-center font-bold flex-shrink-0">
                3
              </div>
              <div>
                <h3 className="font-bold text-lg text-gray-900 mb-2">Mise à Jour Continue</h3>
                <p className="text-gray-700 leading-relaxed">
                  Le secteur évolue rapidement. Nous révisons régulièrement nos analyses pour refléter
                  les changements réglementaires, techniques et fonctionnels des plateformes.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-red-50 border-l-4 border-red-500 p-6 rounded-r-xl transform rotate-0.5 mb-8">
          <h3 className="font-bold text-lg text-gray-900 mb-3">Engagement Jeu Responsable</h3>
          <p className="text-gray-700 leading-relaxed mb-3">
            Nous sommes profondément engagés dans la promotion du jeu responsable. Chaque page de notre
            site rappelle les risques associés aux jeux d'argent et met en avant les ressources d'aide
            disponibles.
          </p>
          <p className="text-gray-700 leading-relaxed">
            Nous valorisons les opérateurs qui proposent des outils efficaces de limitation et d'auto-exclusion,
            et qui communiquent de manière transparente sur les risques.
          </p>
        </div>

        <div className="bg-white rounded-2xl shadow-lg p-6 border-2 border-blue-200 transform -rotate-0.5">
          <h3 className="text-xl font-bold text-gray-900 mb-4">Transparence Financière</h3>
          <p className="text-gray-700 leading-relaxed mb-4">
            Ce site fonctionne comme une vitrine éditoriale pure. Nous ne proposons aucun service de jeu,
            aucune transaction financière et ne percevons aucune commission sur les activités des opérateurs
            présentés.
          </p>
          <p className="text-gray-700 leading-relaxed">
            Notre modèle repose sur un financement éditorial non commercial, garantissant notre indépendance
            totale dans nos analyses et recommandations.
          </p>
        </div>
      </div>
    </div>
  );
}
